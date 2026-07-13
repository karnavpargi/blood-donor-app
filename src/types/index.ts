export type UserRole = 'donor' | 'requester' | 'hospital';
export type Urgency = 'critical' | 'urgent' | 'normal';
export type RequestStatus = 'open' | 'pledged' | 'in_progress' | 'completed' | 'expired';
export type PledgeStatus = 'pledged' | 'selected' | 'rejected' | 'completed';

export interface User {
  id: string;
  phone: string;
  name: string;
  blood_type: string | null;
  city: string;
  area: string;
  role: UserRole;
  is_verified: boolean;
  photo_url: string | null;
  last_donation_date: string | null;
  next_eligible_date: string | null;
  lives_saved_count: number;
  donation_streak: number;
  is_available: boolean;
  created_at: string;
}

export interface BloodRequest {
  id: string;
  user_id: string;
  blood_type_needed: string;
  city: string;
  area: string;
  urgency: Urgency;
  time_window: string;
  status: RequestStatus;
  hospital_name: string | null;
  contact_preference: 'call' | 'chat' | 'both';
  created_at: string;
  requester?: User;
}

export interface Pledge {
  id: string;
  request_id: string;
  donor_id: string;
  status: PledgeStatus;
  pledged_at: string;
  selected_at: string | null;
  completed_at: string | null;
  requester_confirmed: boolean;
  donor_confirmed: boolean;
  donor?: User;
  request?: BloodRequest;
}

export interface Chat {
  id: string;
  request_id: string;
  created_at: string;
}

export interface Message {
  id: string;
  chat_id: string;
  sender_id: string;
  content: string;
  created_at: string;
}