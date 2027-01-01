import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { newsletterSubscribers } from "@/db/schema";

const newsletterSchema = z.object({
  email: z.string().email().max(180),
  country: z.enum(["US", "CA"]).default("US"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const db = getDb();
    await db
      .insert(newsletterSubscribers)
      .values({
        email: parsed.data.email.trim().toLowerCase(),
        country: parsed.data.country,
        isActive: true,
      })
      .onConflictDoNothing({ target: newsletterSubscribers.email });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Newsletter API error:", err);
    return NextResponse.json(
      { error: "Unable to subscribe right now." },
      { status: 500 }
    );
  }
}
