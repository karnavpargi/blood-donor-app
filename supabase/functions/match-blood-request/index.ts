import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const EXPO_PUSH_TOKEN_URL = "https://exp.host/--/api/v2/push/send";

const type = typeof Response !== "undefined" ? Response : null;

interface BloodRequest {
  id: string;
  user_id: string;
  blood_type_needed: string;
  city: string;
  area: string;
  urgency: string;
  status: string;
}

serve(async (req) => {
  try {
    const payload = await req.json();

    // Supabase webhooks send the new record in the 'record' field
    const newRequest = payload.record as BloodRequest;

    if (!newRequest || newRequest.status !== 'open') {
      return new Response(JSON.stringify({ message: "No valid request to process" }), { status: 200 });
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    // 1. Find matching donors
    // Logic: Match blood type, city, area, and availability/cooldown
    const { data: matchingDonors, error: matchingError } = await supabase
      .from("users")
      .select("id, expo_push_token, name, blood_type")
      .eq("blood_type", newRequest.blood_type_needed)
      .eq("city", newRequest.city)
      .eq("area", newRequest.area)
      .eq("is_available", true)
      .or(`next_eligible_date.is.null,next_eligible_date.lte.${new Date().toISOString()}`);

    if (matchingError) throw matchingError;

    if (!matchingDonors || matchingDonors.length === 0) {
      console.log(`No matching donors found for request ${newRequest.id}`);
      return new Response(JSON.stringify({ message: "No matching donors found" }), { status: 200 });
    }

    // 2. Prepare push notifications
    const pushTokens = matchingDonors
      .map((d) => d.expo_push_token)
      .filter((token) => !!token);

    if (pushTokens.length === 0) {
      return new Response(JSON.stringify({ message: "No valid push tokens found" }), { status: 200 });
    }

    const urgencyPrefix = newRequest.urgency === 'critical' ? '🚨 CRITICAL: ' : 
                         newRequest.urgency === 'urgent' ? '⚠️ URGENT: ' : '';
    
    const message = `${urgencyPrefix}Blood needed in ${newRequest.area}, ${newRequest.city} (${newRequest.blood_type_needed})`;

    // 3. Send notifications via Expo
    const notifications = pushTokens.map((token) => ({
      to: token,
      sound: "default",
      title: "Blood Request Nearby!",
      body: message,
      data: { requestId: newRequest.id },
    }));

    const expoResponse = await fetch(EXPO_PUSH_TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ notifications }),
    });

    const expoResult = await expoResponse.json();

    return new Response(JSON.stringify({ 
      message: `Notifications sent to ${pushTokens.length} donors`,
      expo_response: expoResult 
    }), { status: 200 });

  } catch (error) {
    console.error("Error in match-blood-request function:", error.message);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
});
