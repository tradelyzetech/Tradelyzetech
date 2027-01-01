import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { contactMessages } from "@/db/schema";
import { sendInquiryAlertEmail } from "@/lib/email";

const contactSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(180),
  phone: z.string().max(30).optional(),
  subject: z.string().max(140).optional(),
  message: z.string().min(5).max(3000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const db = getDb();
    await db.insert(contactMessages).values({
      name: parsed.data.name.trim(),
      email: parsed.data.email.trim().toLowerCase(),
      phone: parsed.data.phone?.trim() || null,
      subject: parsed.data.subject?.trim() || null,
      message: parsed.data.message.trim(),
      isRead: false,
    });

    sendInquiryAlertEmail({
      type: "contact",
      name: parsed.data.name,
      email: parsed.data.email,
      summary: `<strong>Subject:</strong> ${parsed.data.subject || "General"}<br/>${parsed.data.message}`,
    }).catch((err) => console.error("Contact email alert failed:", err));

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Unable to send message right now." },
      { status: 500 }
    );
  }
}
