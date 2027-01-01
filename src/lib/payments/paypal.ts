function getBaseUrl(): string {
  return process.env.PAYPAL_ENV === "production"
    ? "https://api-m.paypal.com"
    : "https://api-m.sandbox.paypal.com";
}

export function isPayPalConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET
  );
}

async function getPayPalAccessToken(): Promise<string> {
  if (!isPayPalConfigured()) {
    throw new Error("PayPal Business credentials are not configured yet.");
  }

  const credentials = Buffer.from(
    `${process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`
  ).toString("base64");

  const res = await fetch(`${getBaseUrl()}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });

  const data = await res.json();
  if (!res.ok || !data?.access_token) {
    console.error("PayPal token error:", data);
    throw new Error("Unable to authenticate with PayPal.");
  }

  return data.access_token as string;
}

export async function createPayPalOrder(params: {
  referenceId: string;
  amount: number;
  currency: "USD" | "CAD";
  returnUrl: string;
  cancelUrl: string;
}): Promise<{ id: string; approveUrl: string | null }> {
  const token = await getPayPalAccessToken();

  const res = await fetch(`${getBaseUrl()}/v2/checkout/orders`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [
        {
          reference_id: params.referenceId,
          amount: {
            currency_code: params.currency,
            value: params.amount.toFixed(2),
          },
        },
      ],
      application_context: {
        brand_name: "TradeLyze",
        user_action: "PAY_NOW",
        return_url: params.returnUrl,
        cancel_url: params.cancelUrl,
      },
    }),
  });

  const data = await res.json();
  if (!res.ok || !data?.id) {
    console.error("PayPal create order failed:", data);
    throw new Error("Failed to initialize PayPal checkout.");
  }

  const approveLink = Array.isArray(data.links)
    ? data.links.find((l: { rel?: string; href?: string }) => l.rel === "approve")?.href || null
    : null;

  return { id: data.id as string, approveUrl: approveLink };
}

export async function capturePayPalOrder(paypalOrderId: string): Promise<{
  status: string;
  captureId: string | null;
  currency: string | null;
  amount: number | null;
}> {
  const token = await getPayPalAccessToken();

  const res = await fetch(
    `${getBaseUrl()}/v2/checkout/orders/${encodeURIComponent(paypalOrderId)}/capture`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  const data = await res.json();
  if (!res.ok) {
    console.error("PayPal capture failed:", data);
    throw new Error("Failed to capture PayPal payment.");
  }

  const capture = data?.purchase_units?.[0]?.payments?.captures?.[0];
  return {
    status: String(data?.status || ""),
    captureId: capture?.id || null,
    currency: capture?.amount?.currency_code || null,
    amount: capture?.amount?.value ? Number(capture.amount.value) : null,
  };
}

export async function verifyPayPalWebhookSignature(params: {
  authAlgo: string;
  certUrl: string;
  transmissionId: string;
  transmissionSig: string;
  transmissionTime: string;
  webhookEvent: unknown;
}): Promise<boolean> {
  const webhookId = process.env.PAYPAL_WEBHOOK_ID;
  if (!webhookId || !isPayPalConfigured()) return false;

  const token = await getPayPalAccessToken();
  const res = await fetch(`${getBaseUrl()}/v1/notifications/verify-webhook-signature`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      auth_algo: params.authAlgo,
      cert_url: params.certUrl,
      transmission_id: params.transmissionId,
      transmission_sig: params.transmissionSig,
      transmission_time: params.transmissionTime,
      webhook_id: webhookId,
      webhook_event: params.webhookEvent,
    }),
  });

  if (!res.ok) return false;
  const data = await res.json();
  return data?.verification_status === "SUCCESS";
}
