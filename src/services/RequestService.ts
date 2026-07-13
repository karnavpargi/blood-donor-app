import { supabase } from '../supabase/client';
import { BloodRequest, RequestStatus } from '../types';

export interface FetchRequestsFilters {
  blood_type_needed?: string;
  city?: string;
  area?: string;
  urgency?: string;
  status?: RequestStatus;
}

export const RequestService = {
  async fetchRequests(filters: FetchRequestsFilters): Promise<BloodRequest[]> {
    let query = supabase.from('blood_requests').select('*, requester:user_id(id, name, phone, blood_type, city, area, role, photo_url)');

    if (filters.status) {
      query = query.eq('status', filters.status);
    } else {
      query = query.eq('status', 'open');
    }

    if (filters.blood_type_needed) {
      query = query.eq('blood_type_needed', filters.blood_type_needed);
    }
    if (filters.city) {
      query = query.eq('city', filters.city);
    }
    if (filters.area) {
      query = query.eq('area', filters.area);
    }
    if (filters.urgency) {
      query = query.eq('urgency', filters.urgency);
    }

    const { data, error } = await query;
    if (error) {
      throw error;
    }
    return (data as any[]) as BloodRequest[];
  },

  async createRequest(requestData: Omit<BloodRequest, 'id' | 'created_at' | 'requester'>): Promise<BloodRequest> {
    const { data, error } = await supabase
      .from('blood_requests')
      .insert(requestData)
      .select()
      .single();

    if (error) {
      throw error;
    }
    return data as BloodRequest;
  },

  async updateRequestStatus(id: string, status: RequestStatus): Promise<void> {
    const { error } = await supabase
      .from('blood_requests')
      .update({ status })
      .eq('id', id);

    if (error) {
      throw error;
    }
  },
};
