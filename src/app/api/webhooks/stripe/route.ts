import { NextRequest, NextResponse } from "next/server";
import { constructWebhookEvent, syncSubscription } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import Stripe from "stripe";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");
  if (!sig) return NextResponse.json({ error: "No signature" }, { status: 400 });

  let event: Stripe.Event;
  try { event = constructWebhookEvent(body, sig); }
  catch { return NextResponse.json({ error: "Invalid signature" }, { status: 400 }); }

  switch (event.type) {
    case "checkout.session.completed": {
      const sess = event.data.object as Stripe.Checkout.Session;
      if (sess.subscription) {
        const { stripe } = await import("@/lib/stripe");
        const sub = await stripe.subscriptions.retrieve(sess.subscription as string);
        await syncSubscription(sub);
      }
      break;
    }
    case "customer.subscription.updated":
    case "customer.subscription.created":
      await syncSubscription(event.data.object as Stripe.Subscription);
      break;
    case "customer.subscription.deleted": {
      const sub = event.data.object as Stripe.Subscription;
      const userId = sub.metadata.userId;
      if (userId) {
        await prisma.subscription.update({
          where: { userId },
          data: { status: "CANCELED", plan: "FREE", stripeSubscriptionId: null, projectsLimit: 3, apiCallsLimit: 1000 },
        });
      }
      break;
    }
  }
  return NextResponse.json({ received: true });
}
