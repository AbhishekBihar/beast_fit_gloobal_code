import { createHmac, timingSafeEqual } from "node:crypto";

export interface RazorpayCredentials {
  keyId: string;
  keySecret: string;
}

export interface CreateRazorpayOrderInput {
  amount: number;
  currency: "INR";
  receipt: string;
  notes?: Record<string, string>;
}

export interface RazorpayOrderResponse {
  id: string;
  entity: string;
  amount: number;
  amount_paid: number;
  amount_due: number;
  currency: string;
  receipt: string | null;
  status: string;
  attempts: number;
  created_at: number;
}

interface RazorpayApiErrorPayload {
  error?: {
    description?: string;
    code?: string;
  };
}

export function getRazorpayCredentials(): RazorpayCredentials {
  const keyId = (
    process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ??
    process.env.RAZORPAY_KEY_ID ??
    ""
  ).trim();
  const keySecret = (process.env.RAZORPAY_KEY_SECRET ?? "").trim();

  if (!keyId || !keySecret) {
    throw new Error("Razorpay API credentials are not configured");
  }

  return { keyId, keySecret };
}

export function getRazorpayWebhookSecret(): string {
  const webhookSecret = (process.env.RAZORPAY_WEBHOOK_SECRET ?? "").trim();

  if (!webhookSecret) {
    throw new Error("Razorpay webhook secret is not configured");
  }

  return webhookSecret;
}

export function verifyHmacSha256Signature(
  payload: string,
  signature: string,
  secret: string
): boolean {
  const normalizedSignature = signature.trim().toLowerCase();

  if (!normalizedSignature || !/^[0-9a-f]+$/.test(normalizedSignature)) {
    return false;
  }

  const expectedHex = createHmac("sha256", secret).update(payload).digest("hex");
  const expectedBuffer = Buffer.from(expectedHex, "hex");
  const receivedBuffer = Buffer.from(normalizedSignature, "hex");

  if (
    expectedBuffer.length === 0 ||
    expectedBuffer.length !== receivedBuffer.length
  ) {
    return false;
  }

  return timingSafeEqual(expectedBuffer, receivedBuffer);
}

export async function createRazorpayOrder(
  input: CreateRazorpayOrderInput
): Promise<RazorpayOrderResponse> {
  const { keyId, keySecret } = getRazorpayCredentials();
  const authToken = Buffer.from(`${keyId}:${keySecret}`).toString("base64");

  const response = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: `Basic ${authToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
    cache: "no-store",
  });

  if (!response.ok) {
    let message = `Razorpay order creation failed with status ${response.status}`;
    try {
      const errorData = (await response.json()) as RazorpayApiErrorPayload;
      if (errorData.error?.description) {
        message = errorData.error.description;
      }
    } catch {
    }
    throw new Error(message);
  }

  return (await response.json()) as RazorpayOrderResponse;
}
