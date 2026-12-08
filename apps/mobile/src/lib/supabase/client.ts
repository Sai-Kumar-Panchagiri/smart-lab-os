import AsyncStorage from "@react-native-async-storage/async-storage";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createPublicSupabaseClient, type Database } from "@smart-lab-os/api-client";
import { getMobileSupabaseEnv } from "./env";

let mobileClient: SupabaseClient<Database> | null = null;

export function getMobileSupabaseClient(): SupabaseClient<Database> {
  if (mobileClient) return mobileClient;
  const env = getMobileSupabaseEnv();
  mobileClient = createPublicSupabaseClient(env, {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false
    }
  });
  return mobileClient;
}
