import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2023-10-16",
  typescript: true,
});

export const STRIPE_PRICES = {
  PRO_MONTHLY: process.env.STRIPE_PRO_MONTHLY_PRICE_ID!,
  PRO_YEARLY: process.env.STRIPE_PRO_YEARLY_PRICE_ID!,
};

export async function createCheckoutSession(params: {
  userId: string;
  userEmail: string;
  priceId: string;
  stripeCustomerId?: string | null;
}) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;
  return stripe.checkout.sessions.create({
    customer: params.stripeCustomerId ?? undefined,
    customer_email: params.stripeCustomerId ? undefined : params.userEmail,
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [{ price: params.priceId, quantity: 1 }],
    success_url: `${appUrl}/dashboard?upgraded=true`,
    cancel_url: `${appUrl}/pricing`,
    allow_promotion_codes: true,
    metadata: { userId: params.userId },
    subscription_data: { metadata: { userId: params.userId } },
  });
}

export async function createPortalSession(stripeCustomerId: string) {
  return stripe.billingPortal.sessions.create({
    customer: stripeCustomerId,
    return_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/settings/billing`,
  });
}

export function constructWebhookEvent(payload: string | Buffer, sig: string) {
  return stripe.webhooks.constructEvent(payload, sig, process.env.STRIPE_WEBHOOK_SECRET!);
}

export async function syncSubscription(sub: Stripe.Subscription) {
  const { prisma } = await import("@/lib/prisma");
  const userId = sub.metadata.userId;
  if (!userId) return;
  const priceId = sub.items.data[0]?.price.id;
  const isPro = priceId === STRIPE_PRICES.PRO_MONTHLY || priceId === STRIPE_PRICES.PRO_YEARLY;
  const statusMap: Record<string, string> = {
    active: "ACTIVE", canceled: "CANCELED", past_due: "PAST_DUE",
    trialing: "TRIALING", incomplete: "INACTIVE", unpaid: "PAST_DUE", paused: "INACTIVE",
  };
  await prisma.subscription.upsert({
    where: { userId },
    create: {
      userId, stripeSubscriptionId: sub.id, stripePriceId: priceId,
      stripeCurrentPeriodEnd: new Date(sub.current_period_end * 1000),
      plan: isPro ? "PRO" : "FREE", status: (statusMap[sub.status] ?? "INACTIVE") as any,
      projectsLimit: isPro ? -1 : 3, apiCallsLimit: isPro ? 100000 : 1000,
    },
    update: {
      stripeSubscriptionId: sub.id, stripePriceId: priceId,
      stripeCurrentPeriodEnd: new Date(sub.current_period_end * 1000),
      plan: isPro ? "PRO" : "FREE", status: (statusMap[sub.status] ?? "INACTIVE") as any,
      projectsLimit: isPro ? -1 : 3, apiCallsLimit: isPro ? 100000 : 1000,
    },
  });
}
