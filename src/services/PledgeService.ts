import { supabase } from '../supabase/client';
import { Pledge, PledgeStatus } from '../types';
import { AuthService } from '../services/AuthService';

export const PledgeService = {
  /**
   * Creates a new pledge for a blood request.
   * @param requestId The ID of the blood request.
   * @returns A promise that resolves to the created pledge.
   * @throws Error if the pledge creation fails.
   */
  async createPledge(requestId: string): Promise<Pledge> {
const { session } = await AuthService.getSession();
    if (!session?.user) {
      throw new Error('User must be authenticated to create a pledge.');
    }

    const userId = session.user.id;
    const now = new Date().toISOString();

    const { data, error } = await supabase
      .from('pledges')
      .insert({
        request_id: requestId,
        donor_id: userId,
        status: 'pledged',
        pledged_at: now,
        requester_confirmed: false,
        donor_confirmed: false,
      })
      .select()
      .single();

    if (error) {
      throw error;
    }
    return data as Pledge;
  },

  /**
   * Fetches all pledges associated with the currently authenticated user.
   * @returns A promise that resolves to an array of pledges.
   * @throws Error if fetching pledges fails.
   */
  async fetchMyPledges(): Promise<Pledge[]> {
    const { session } = await AuthService.getSession();
    if (!session?.user) {
      throw new Error('User must be authenticated to fetch pledges.');
    }

    const userId = session.user.id;

    // 1. Fetch pledges where the user is the donor
    const { data: donorPledges, error: donorError } = await supabase
      .from('pledges')
      .select('*, donor:donor_id(id, name, photo_url, blood_type, city, area, role), request:request_id(id, user_id, blood_type_needed, city, area, urgency, time_window, status, hospital_name)')
      .eq('donor_id', userId);

    if (donorError) {
      throw donorError;
    }

    // 2. Fetch requests owned by the user
    const { data: userRequests, error: requestError } = await supabase
      .from('blood_requests')
      .select('id')
      .eq('user_id', userId);

    if (requestError) {
      throw requestError;
    }

    const requestIds = userRequests?.map((r) => r.id) || [];

    // 3. Fetch pledges for those requests
    let requesterPledges: Pledge[] = [];
    if (requestIds.length > 0) {
      const { data: p, error: pError } = await supabase
        .from('pledges')
.select('*, donor:donor_id(id, name, photo_url, blood_type, city, area, role), request:request_id(id, user_id, blood_type_needed, city, area, urgency, time_window, status, hospital_name)')
        .in('request_id', requestIds);

      if (pError) {
        throw pError;
      }
      requesterPledges = (p as any[]) as Pledge[];
    }

    // Combine and remove duplicates (in case a user is both donor and requester for some reason)
    const allPledges = [...(donorPledges as any[]), ...requesterPledges];
    const uniquePledgesMap = new Map<string, Pledge>();
    allPledges.forEach((p) => uniquePledgesMap.set(p.id, p as Pledge));

    return Array.from(uniquePledgesMap.values());
  },

  /**
   * Selects a donor for a specific blood request.
   * @param requestId The ID of the blood request.
   * @param donorId The ID of the donor to select.
   * @returns A promise that resolves to the updated pledge.
   * @throws Error if selecting the donor fails.
   */
  async selectDonor(requestId: string, donorId: string): Promise<Pledge> {
    const now = new Date().toISOString();

    // 1. Update the pledge status to 'selected'
    const { data: pledgeData, error: pledgeError } = await supabase
      .from('pledges')
      .update({
        status: 'selected',
        selected_at: now,
      })
      .eq('request_id', requestId)
      .eq('donor_id', donorId)
      .select()
      .single();

    if (pledgeError) {
      throw pledgeError;
    }

    // 2. Update the request status to 'pledged'
    const { error: requestError } = await supabase
      .from('blood_requests')
      .update({ status: 'pledged' })
      .eq('id', requestId);

    if (requestError) {
      throw requestError;
    }

    return pledgeData as Pledge;
  },

  /**
   * Confirms a pledge by either the requester or the donor.
   * If both have confirmed, the pledge is marked as 'completed'.
   * @param pledgeId The ID of the pledge to confirm.
   * @param role The role confirming the pledge ('requester' or 'donor').
   * @returns A promise that resolves to the updated pledge.
   * @throws Error if confirming the pledge fails.
   */
  async confirmPledge(pledgeId: string, role: 'requester' | 'donor'): Promise<Pledge> {
    // 1. Fetch the current pledge state
    const { data: pledge, error: fetchError } = await supabase
      .from('pledges')
      .select('*')
      .eq('id', pledgeId)
      .single();

    if (fetchError || !pledge) {
      throw fetchError || new Error('Pledge not found.');
    }

    // 2. Prepare the update object
    const updateData: any = {};
    if (role === 'donor') {
      updateData.donor_confirmed = true;
    } else if (role === 'requester') {
      updateData.requester_confirmed = true;
    } else {
      throw new Error('Invalid role provided for confirmation.');
    }

    // 3. Check if both are confirmed to set status to 'completed'
    const isDonorConfirmed = role === 'donor' || pledge.donor_confirmed;
    const isRequesterConfirmed = role === 'requester' || pledge.requester_confirmed;

    if (isDonorConfirmed && isRequesterConfirmed) {
      updateData.status = 'completed';
      updateData.completed_at = new Date().toISOString();
    }

    // 4. Perform the update
    const { data, error: updateError } = await supabase
      .from('pledges')
      .update(updateData)
      .eq('id', pledgeId)
      .select()
      .single();

    if (updateError) {
      throw updateError;
    }

    // 5. If completed, update the donor's eligibility
    if (data.status === 'completed') {
      const donorId = data.donor_id;
      const nextEligibleDate = new Date();
      nextEligibleDate.setMonth(nextEligibleDate.getMonth() + 3);

      const { error: userUpdateError } = await supabase
        .from('users')
        .update({
          last_donation_date: new Date().toISOString(),
          next_eligible_date: nextEligibleDate.toISOString(),
        })
        .eq('id', donorId);

      if (userUpdateError) {
        console.error("Failed to update donor eligibility after pledge completion:", userUpdateError);
        // We don't throw here to avoid failing the pledge completion if the user update fails,
        // but in a real production app, we might want more robust retry logic or a transaction.
      }
    }

    return data as Pledge;
  },
};
