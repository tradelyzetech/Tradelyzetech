import { NextResponse } from "next/server";
import {
  checkoutQuoteInputSchema,
  computeServerCheckoutQuote,
} from "@/lib/checkout/quote";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = checkoutQuoteInputSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid cart data.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const quote = await computeServerCheckoutQuote(parsed.data);
    return NextResponse.json({
      country: quote.country,
      currency: quote.currency,
      subtotal: quote.subtotal,
      discount: quote.discount,
      shipping: quote.shipping,
      tax: quote.tax,
      total: quote.total,
      promoCodeUsed: quote.promoCodeUsed,
      promoMessage: quote.promoMessage,
      lines: quote.lines,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unable to calculate checkout quote.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
