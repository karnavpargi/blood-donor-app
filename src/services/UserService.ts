import { supabase } from '../supabase/client';
import { User } from '../types';

/**
 * Service to handle user profile operations using Supabase.
 */
export const UserService = {
  /**
   * Updates the profile of the currently authenticated user.
   * @param data The profile data to update.
   * @throws Error if the user is not authenticated or the update fails.
   */
  async updateProfile(data: Partial<Omit<User, 'id' | 'created_at' | 'is_verified' | 'lives_saved_count' | 'donation_streak'>>): Promise<void> {
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      throw new Error('User not authenticated');
    }

    const { error } = await supabase
      .from('users')
      .update(data)
      .eq('id', user.id);

    if (error) {
      throw error;
    }
  },

  /**
   * Fetches the profile of the currently authenticated user.
   * @returns A promise that resolves to the user profile.
   * @throws Error if the user is not authenticated or the fetch fails.
   */
  async fetchProfile(): Promise<User> {
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      throw new Error('User not authenticated');
    }

    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single();

    if (error) {
      throw error;
    }

    return data as User;
  },

  /**
   * Updates the availability status of the currently authenticated user.
   * @param status The new availability status.
   * @throws Error if the user is not authenticated or the update fails.
   */
  async updateAvailability(status: boolean): Promise<void> {
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      throw new Error('User not authenticated');
    }

    const { error } = await supabase
      .from('users')
      .update({ is_available: status })
      .eq('id', user.id);

    if (error) {
      throw error;
    }
  },
};
