import type { NextRequest } from "next/server";
import { updateWebSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  return updateWebSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"
  ]
};
