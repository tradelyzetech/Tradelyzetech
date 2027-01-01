import { asc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { adminUsers } from "@/db/schema";
import { requireAdmin } from "@/lib/supabase/admin";

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const db = getDb();
  const rows = await db
    .select()
    .from(adminUsers)
    .orderBy(asc(adminUsers.createdAt));
  return NextResponse.json({ admins: rows, currentAdminId: auth.admin.id });
}

export async function POST(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  if (auth.admin.role !== "owner") {
    return NextResponse.json(
      { error: "Only the owner can add new admins." },
      { status: 403 }
    );
  }

  const body = await request.json();
  const parsed = z.object({ email: z.string().email() }).safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
  }

  try {
    const db = getDb();
    const [created] = await db
      .insert(adminUsers)
      .values({ email: parsed.data.email.trim().toLowerCase(), role: "admin" })
      .returning();
    return NextResponse.json({ admin: created }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Admin already exists." }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  if (auth.admin.role !== "owner") {
    return NextResponse.json(
      { error: "Only the owner can remove admins." },
      { status: 403 }
    );
  }

  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  if (id === auth.admin.id) {
    return NextResponse.json(
      { error: "You cannot remove your own owner account." },
      { status: 400 }
    );
  }

  const db = getDb();
  await db.delete(adminUsers).where(eq(adminUsers.id, id));
  return NextResponse.json({ ok: true });
}
