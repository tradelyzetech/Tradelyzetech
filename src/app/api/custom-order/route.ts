import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { customOrders } from "@/db/schema";
import { sendInquiryAlertEmail } from "@/lib/email";

const customOrderSchema = z.object({
  customerName: z.string().min(2).max(120),
  customerEmail: z.string().email().max(180),
  customerPhone: z.string().max(30).optional(),
  country: z.enum(["US", "CA"]).default("US"),
  jewelryType: z.string().min(2).max(80),
  budgetRange: z.string().max(80).optional(),
  preferredMetal: z.string().max(60).optional(),
  diamondShape: z.string().max(60).optional(),
  notes: z.string().max(3000).optional(),
  referenceImageUrls: z.array(z.string().url()).max(5).default([]),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = customOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check your bespoke inquiry details." },
        { status: 400 }
      );
    }

    const db = getDb();
    const [created] = await db
      .insert(customOrders)
      .values({
        customerName: parsed.data.customerName.trim(),
        customerEmail: parsed.data.customerEmail.trim().toLowerCase(),
        customerPhone: parsed.data.customerPhone?.trim() || null,
        country: parsed.data.country,
        jewelryType: parsed.data.jewelryType,
        budgetRange: parsed.data.budgetRange || null,
        preferredMetal: parsed.data.preferredMetal || null,
        diamondShape: parsed.data.diamondShape || null,
        notes: parsed.data.notes || null,
        referenceImageUrls: parsed.data.referenceImageUrls,
        status: "new",
      })
      .returning({ id: customOrders.id });

    sendInquiryAlertEmail({
      type: "custom-order",
      name: parsed.data.customerName,
      email: parsed.data.customerEmail,
      summary: `Type: ${parsed.data.jewelryType} · Country: ${parsed.data.country} · Budget: ${parsed.data.budgetRange || "TBD"}<br/>${parsed.data.notes || ""}`,
    }).catch((err) => console.error("Custom order email failed:", err));

    return NextResponse.json({ ok: true, id: created.id });
  } catch (err) {
    console.error("Custom order API error:", err);
    return NextResponse.json(
      { error: "Unable to submit custom inquiry right now." },
      { status: 500 }
    );
  }
}
