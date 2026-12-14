import type { PlanInterval } from "../auth/session";

/** Subscription plans. Prices are display values; the payment provider holds the real price IDs. */
export type Plan = {
  interval: PlanInterval;
  name: string;
  price: string;
  amount: number;
  per: string;
  billed: string;
  bestValue: boolean;
  /** Shown before payment: how renewal works. */
  renewal: string;
};

export const PLANS: Record<PlanInterval, Plan> = {
  monthly: {
    interval: "monthly",
    name: "Premium monthly",
    price: "£0.99",
    amount: 0.99,
    per: "a month",
    billed: "Billed every month",
    bestValue: false,
    renewal: "Renews automatically every month at £0.99 until you cancel.",
  },
  annual: {
    interval: "annual",
    name: "Premium annual",
    price: "£9.99",
    amount: 9.99,
    per: "a year",
    billed: "Billed once a year, about 83p a month",
    bestValue: true,
    renewal: "Renews automatically every year at £9.99 until you cancel.",
  },
};

export function getPlan(value: unknown): Plan | null {
  return value === "monthly" || value === "annual" ? PLANS[value] : null;
}

/** What premium adds over a free account. */
export const PREMIUM_FEATURES = [
  "Explanations written for children",
  "Historical and biblical context",
  "Everyday life application",
  "Every layer on every published verse",
];

export const FREE_FEATURES = ["Original WEB Scripture", "Simple explanation for every published verse"];

export const CANCELLATION_TERMS =
  "Cancel at any time from your account. You keep premium access until the end of the period you have paid for, and you won't be charged again.";
