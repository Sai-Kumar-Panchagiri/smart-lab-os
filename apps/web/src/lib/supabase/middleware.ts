import { createServerClient, type CookieOptions } from "@supabase/ssr";
import type { Database } from "@smart-lab-os/api-client";
import { NextResponse, type NextRequest } from "next/server";
import { getWebSupabaseConfigStatus, getWebSupabaseEnv } from "./env";

export async function updateWebSession(request: NextRequest): Promise<NextResponse> {
  let response = NextResponse.next({ request });

  const status = getWebSupabaseConfigStatus();
  if (!status.configured) {
    return response;
  }

  const { url, publishableKey } = getWebSupabaseEnv();

  const supabase = createServerClient<Database>(url, publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
      }
    }
  });

  await supabase.auth.getUser();
  return response;
}
