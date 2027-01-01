import { createClient, type User } from "@supabase/supabase-js";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { adminUsers, type AdminUser } from "@/db/schema";
import { createSupabaseServerClient } from "./server";

export function createSupabaseAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey =
    process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !secretKey) {
    throw new Error("Missing Supabase URL or server secret key.");
  }

  return createClient(url, secretKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export type AuthUserResult =
  | { ok: true; user: User }
  | { ok: false; response: NextResponse };

export type AuthAdminResult =
  | { ok: true; user: User; admin: AdminUser }
  | { ok: false; response: NextResponse };

export async function getAuthenticatedUser(request?: Request): Promise<User | null> {
  // Support Bearer token header for API clients as well as SSR cookies
  const authHeader = request?.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.slice(7).trim();
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key =
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (token && url && key) {
      const tokenClient = createClient(url, key, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
      const { data, error } = await tokenClient.auth.getUser(token);
      if (!error && data.user) return data.user;
    }
    return null;
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) return null;
    return data.user;
  } catch {
    return null;
  }
}

export async function requireUser(request?: Request): Promise<AuthUserResult> {
  const user = await getAuthenticatedUser(request);
  if (!user) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      ),
    };
  }
  return { ok: true, user };
}

/**
 * Verifies BOTH a valid Supabase Auth session AND membership in `public.admin_users`.
 * Never trusts client-provided headers, roles, or editable user_metadata.
 */
export async function requireAdmin(request?: Request): Promise<AuthAdminResult> {
  const auth = await requireUser(request);
  if (!auth.ok) return auth;

  const email = auth.user.email?.trim().toLowerCase();
  if (!email) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Forbidden: admin email missing." },
        { status: 403 }
      ),
    };
  }

  try {
    const db = getDb();
    const [admin] = await db
      .select()
      .from(adminUsers)
      .where(eq(adminUsers.email, email))
      .limit(1);

    if (!admin) {
      return {
        ok: false,
        response: NextResponse.json(
          { error: "Forbidden: admin access required." },
          { status: 403 }
        ),
      };
    }

    return { ok: true, user: auth.user, admin };
  } catch (err) {
    console.error("requireAdmin DB verification failed:", err);
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Unable to verify admin access." },
        { status: 500 }
      ),
    };
  }
}
