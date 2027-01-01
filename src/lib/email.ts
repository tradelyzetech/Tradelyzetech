import { Resend } from "resend";
import { BRAND_CONFIG } from "@/config/brand";
import { formatMoney } from "@/config/currency";
import type { Order, OrderItem } from "@/db/schema";

function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
}

function getFromEmail(): string {
  return process.env.RESEND_FROM_EMAIL || `${BRAND_CONFIG.name} <onboarding@resend.dev>`;
}

function getAdminEmail(): string {
  return process.env.ADMIN_NOTIFICATION_EMAIL || BRAND_CONFIG.contact.email;
}

export async function sendOrderConfirmationEmails(
  order: Order,
  items: OrderItem[]
): Promise<void> {
  const resend = getResendClient();
  if (!resend) {
    console.warn("RESEND_API_KEY not configured; skipping order emails.");
    return;
  }

  const currency = order.currency;
  const rowsHtml = items
    .map(
      (item) => `
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid #e3dce1;">
          <strong>${item.productName}</strong><br/>
          <span style="color:#5c535a;font-size:12px;">Qty: ${item.quantity}${item.selectedKarat ? ` · ${item.selectedKarat}` : ""}${item.selectedSize ? ` · Size ${item.selectedSize}` : ""}</span>
        </td>
        <td style="padding:10px 0;border-bottom:1px solid #e3dce1;text-align:right;">
          ${formatMoney(Number(item.lineTotal), currency, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </td>
      </tr>`
    )
    .join("");

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;color:#110d10;background:#ffffff;border:1px solid #e3dce1;">
      <div style="background:#230f1d;color:#ffffff;padding:28px 32px;">
        <h1 style="margin:0;font-family:Georgia,serif;font-weight:400;font-size:28px;">${BRAND_CONFIG.name}</h1>
        <p style="margin:8px 0 0;font-size:12px;letter-spacing:0.16em;text-transform:uppercase;opacity:0.8;">Order Confirmed · ${order.orderNumber}</p>
      </div>
      <div style="padding:32px;">
        <p style="margin:0 0 16px;">Dear ${order.customerName},</p>
        <p style="margin:0 0 24px;color:#5c535a;font-size:14px;line-height:1.6;">
          Thank you for choosing ${BRAND_CONFIG.name}. Your payment has been confirmed and our atelier is preparing your certified lab-grown diamond piece.
        </p>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${rowsHtml}
          <tr>
            <td style="padding:16px 0 0;font-weight:600;">Total Paid (${currency})</td>
            <td style="padding:16px 0 0;text-align:right;font-weight:600;color:#230f1d;">
              ${formatMoney(Number(order.totalAmount), currency, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </td>
          </tr>
        </table>
      </div>
    </div>
  `;

  await resend.emails.send({
    from: getFromEmail(),
    to: [order.customerEmail],
    bcc: [getAdminEmail()],
    subject: `${BRAND_CONFIG.name} Order Confirmed — ${order.orderNumber}`,
    html,
  });
}

export async function sendOrderStatusUpdateEmail(order: Order): Promise<void> {
  const resend = getResendClient();
  if (!resend) return;

  const trackingPart = order.trackingNumber
    ? `<p style="margin:12px 0;"><strong>Tracking Number:</strong> ${order.trackingNumber}${order.courierPartner ? ` (${order.courierPartner})` : ""}</p>`
    : "";

  await resend.emails.send({
    from: getFromEmail(),
    to: [order.customerEmail],
    subject: `${BRAND_CONFIG.name} Order Update — ${order.orderNumber} (${order.status.toUpperCase()})`,
    html: `
      <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e3dce1;color:#110d10;">
        <div style="background:#230f1d;color:#ffffff;padding:24px 32px;">
          <h2 style="margin:0;font-family:Georgia,serif;font-weight:400;">${BRAND_CONFIG.name}</h2>
        </div>
        <div style="padding:32px;">
          <p>Hello ${order.customerName},</p>
          <p style="color:#5c535a;">Your order <strong>${order.orderNumber}</strong> status is now: <strong style="color:#230f1d;text-transform:uppercase;">${order.status}</strong>.</p>
          ${trackingPart}
          <p style="margin-top:24px;font-size:12px;color:#5c535a;">Track anytime at ${BRAND_CONFIG.siteUrl}/track-order</p>
        </div>
      </div>
    `,
  });
}

export async function sendInquiryAlertEmail(params: {
  type: "custom-order" | "contact";
  name: string;
  email: string;
  summary: string;
}): Promise<void> {
  const resend = getResendClient();
  if (!resend) return;

  await resend.emails.send({
    from: getFromEmail(),
    to: [getAdminEmail()],
    replyTo: params.email,
    subject: `[${BRAND_CONFIG.name}] New ${params.type === "custom-order" ? "Custom Order Inquiry" : "Contact Message"} from ${params.name}`,
    html: `<p><strong>Name:</strong> ${params.name}</p><p><strong>Email:</strong> ${params.email}</p><p>${params.summary}</p>`,
  });
}
