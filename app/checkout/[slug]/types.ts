export type Region = "india" | "international";
export type IndiaMethod = "upi" | "card" | "netbanking" | "wallet";
export type IntlMethod = "intl-card" | "paypal" | "apple-google-pay" | "wire";

// Approximate display rate; fetch live FX rates from your backend in production
export const INR_TO_USD_RATE = 0.012;

export interface PricingBreakdown {
  baseInr: number;
  discountInr: number;
  gstInr: number;
  totalInr: number;
  baseUsd: number;
  discountUsd: number;
  totalUsd: number;
}

export function parsePriceToNumber(price: string): number {
  return Number(price.replace(/[^0-9.-]+/g, "")) || 0;
}

export function calculatePricing(
  basePriceInr: number,
  discountPercent: number,
  region: Region
): PricingBreakdown {
  const discountInr = Math.round((basePriceInr * discountPercent) / 100);
  const subtotalInr = basePriceInr - discountInr;
  const gstInr = region === "india" ? Math.round(subtotalInr * 0.18) : 0;
  const totalInr = subtotalInr + gstInr;

  const baseUsd = Number((basePriceInr * INR_TO_USD_RATE).toFixed(2));
  const discountUsd = Number((discountInr * INR_TO_USD_RATE).toFixed(2));
  const totalUsd = Number((subtotalInr * INR_TO_USD_RATE).toFixed(2));

  return {
    baseInr: basePriceInr,
    discountInr,
    gstInr,
    totalInr,
    baseUsd,
    discountUsd,
    totalUsd,
  };
}

export function evaluatePromoCode(rawCode: string): {
  discountPercent: number;
  message: { type: "success" | "error"; text: string };
} {
  const code = rawCode.trim().toUpperCase();

  if (code === "FIT10") {
    return {
      discountPercent: 10,
      message: { type: "success", text: "10% discount applied!" },
    };
  }

  if (code === "WELCOME20") {
    return {
      discountPercent: 20,
      message: { type: "success", text: "20% welcome discount applied!" },
    };
  }

  return {
    discountPercent: 0,
    message: {
      type: "error",
      text: "Invalid code. Try FIT10 for 10% off.",
    },
  };
}