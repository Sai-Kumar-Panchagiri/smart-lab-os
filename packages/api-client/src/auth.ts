import type { AuthChangeEvent, Session, SupabaseClient, User } from "@supabase/supabase-js";
import type { Database } from "./types.js";

export type SupabaseAuthCapableClient = Pick<SupabaseClient<Database>, "auth">;

export interface AuthState {
  readonly session: Session | null;
  readonly user: User | null;
}

export interface AuthService {
  getSession(): Promise<Session | null>;
  getUser(): Promise<User | null>;
  signInWithPassword(email: string, password: string): Promise<AuthState>;
  signUpWithEmail(email: string, password: string): Promise<AuthState>;
  signOut(): Promise<void>;
  onAuthStateChange(
    listener: (event: AuthChangeEvent, session: Session | null) => void
  ): () => void;
}

export function createAuthService(client: SupabaseAuthCapableClient): AuthService {
  return {
    async getSession() {
      const { data, error } = await client.auth.getSession();
      if (error) throw error;
      return data.session;
    },

    async getUser() {
      const { data, error } = await client.auth.getUser();
      if (error) {
        if (error.name === "AuthSessionMissingError") return null;
        throw error;
      }
      return data.user;
    },

    async signInWithPassword(email: string, password: string) {
      const { data, error } = await client.auth.signInWithPassword({ email, password });
      if (error) throw error;
      return { session: data.session, user: data.user };
    },

    async signUpWithEmail(email: string, password: string) {
      const { data, error } = await client.auth.signUp({ email, password });
      if (error) throw error;
      return { session: data.session, user: data.user };
    },

    async signOut() {
      const { error } = await client.auth.signOut();
      if (error) throw error;
    },

    onAuthStateChange(listener) {
      const {
        data: { subscription }
      } = client.auth.onAuthStateChange(listener);
      return () => subscription.unsubscribe();
    }
  };
}
