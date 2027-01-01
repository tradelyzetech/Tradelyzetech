import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

/**
 * Next.js 16 proxy boundary.
 * Scoped strictly to authenticated/admin paths so public catalog pages
 * (`/`, `/shop`, `/shop/[slug]`) stay fully cacheable via ISR/CDN.
 */
export async function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/account/:path*",
    "/wishlist/:path*",
    "/api/admin/:path*",
    "/auth/:path*",
  ],
};
