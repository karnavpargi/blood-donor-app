import { Session, User } from '@supabase/supabase-js';
import { supabase } from '../supabase/client';

/**
 * Service to handle authentication operations using Supabase.
 */
export class AuthService {
  /**
   * Signs in a user using their email address via OTP.
   * @param email The user's email address.
   * @throws Error if the sign-in process fails.
   */
  static async signInWithEmail(email: string): Promise<void> {
    const { error } = await supabase.auth.signInWithOtp({
      email,
    });

    if (error) {
      throw new Error(error.message);
    }
  }

  /**
   * Verifies the OTP sent to the user's email.
   * @param email The user's email address.
   * @param token The OTP token received via email.
   * @returns A promise that resolves to the session and user data if successful.
   * @throws Error if the verification process fails.
   */
  static async verifyOTP(email: string, token: string): Promise<{ session: Session | null; user: User | null }> {
    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token,
      type: 'email',
    });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }

  /**
   * Signs out the currently authenticated user.
   * @throws Error if the sign-out process fails.
   */
  static async signOut(): Promise<void> {
    const { error } = await supabase.auth.signOut();

    if (error) {
      throw new Error(error.message);
    }
  }

  /**
   * Retrieves the current session.
   * @returns A promise that resolves to the session data.
   * @throws Error if retrieving the session fails.
   */
  static async getSession(): Promise<{ session: Session | null }> {
    const { data, error } = await supabase.auth.getSession();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }

  /**
   * Subscribes to authentication state changes.
   * @param callback The callback function to handle auth state changes.
   * @returns The subscription object to allow unsubscribing.
   */
  static onAuthStateChange(callback: (event: any, session: Session | null) => void) {
    return supabase.auth.onAuthStateChange(callback);
  }
}

