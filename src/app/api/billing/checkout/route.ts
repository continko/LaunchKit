import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { createCheckoutSession } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const schema = z.object({ priceId: z.string().min(1) });

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { priceId } = schema.parse(body);
  const userId = (session.user as any).id;

  const user = await prisma.user.findUnique({ where: { id: userId }, select: { stripeCustomerId: true, email: true } });

  const checkout = await createCheckoutSession({
    userId, userEmail: user?.email ?? session.user.email!,
    priceId, stripeCustomerId: user?.stripeCustomerId,
  });

  return NextResponse.json({ url: checkout.url });
}
