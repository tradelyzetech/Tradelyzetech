import crypto from "crypto";

const CASHFREE_API_VERSION = "2023-08-01";

function getBaseUrl(): string {
  return process.env.CASHFREE_ENV === "production"
    ? "https://api.cashfree.com/pg"
    : "https://sandbox.cashfree.com/pg";
}

export function isCashfreeConfigured(): boolean {
  return Boolean(process.env.CASHFREE_APP_ID && process.env.CASHFREE_SECRET_KEY);
}

export interface CreateCashfreeOrderParams {
  orderId: string;
  amount: number;
  currency: "USD" | "CAD";
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  returnUrl: string;
  notifyUrl: string;
}

export interface CashfreeOrderResponse {
  cf_order_id?: string | number;
  order_id: string;
  payment_session_id: string;
  order_status: string;
}

export async function createCashfreeOrder(
  params: CreateCashfreeOrderParams
): Promise<CashfreeOrderResponse> {
  if (!isCashfreeConfigured()) {
    throw new Error(
      "Cashfree International credentials are not configured yet."
    );
  }

  const res = await fetch(`${getBaseUrl()}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-client-id": process.env.CASHFREE_APP_ID!,
      "x-client-secret": process.env.CASHFREE_SECRET_KEY!,
      "x-api-version": CASHFREE_API_VERSION,
    },
    body: JSON.stringify({
      order_id: params.orderId,
      order_amount: Number(params.amount.toFixed(2)),
      order_currency: params.currency,
      customer_details: {
        customer_id: params.customerId,
        customer_name: params.customerName,
        customer_email: params.customerEmail,
        customer_phone: params.customerPhone.replace(/[^\d+]/g, "").slice(0, 15) || "0000000000",
      },
      order_meta: {
        return_url: params.returnUrl,
        notify_url: params.notifyUrl,
      },
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    console.error("Cashfree create order failed:", data);
    throw new Error(data?.message || "Failed to initialize Cashfree payment.");
  }

  return data as CashfreeOrderResponse;
}

export async function getCashfreeOrderStatus(orderId: string): Promise<{
  order_status: string;
  order_amount?: number;
  order_currency?: string;
}> {
  if (!isCashfreeConfigured()) {
    throw new Error("Cashfree credentials not configured.");
  }

  const res = await fetch(`${getBaseUrl()}/orders/${encodeURIComponent(orderId)}`, {
    headers: {
      "x-client-id": process.env.CASHFREE_APP_ID!,
      "x-client-secret": process.env.CASHFREE_SECRET_KEY!,
      "x-api-version": CASHFREE_API_VERSION,
    },
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.message || "Failed to verify Cashfree order.");
  }
  return data;
}

export function verifyCashfreeWebhookSignature(
  rawBody: string,
  timestamp: string,
  receivedSignature: string
): boolean {
  const secret =
    process.env.CASHFREE_WEBHOOK_SECRET || process.env.CASHFREE_SECRET_KEY;
  if (!secret || !timestamp || !receivedSignature) return false;

  const computed = crypto
    .createHmac("sha256", secret)
    .update(timestamp + rawBody)
    .digest("base64");

  const a = Buffer.from(computed);
  const b = Buffer.from(receivedSignature);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
