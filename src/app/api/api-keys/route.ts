import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { generateApiKey } from "@/lib/utils";

const createSchema = z.object({
  name: z.string().min(1).max(100),
  scopes: z.array(z.enum(["read", "write", "admin"])).default(["read"]),
  projectId: z.string().optional(),
  rateLimit: z.number().min(1).max(1000).default(100),
});

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as any).id;
  const keys = await prisma.apiKey.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, include: { project: { select: { name: true } } } });
  const masked = keys.map(k => ({ ...k, key: k.key.slice(0, 12) + "••••••••" + k.key.slice(-4) }));
  return NextResponse.json(masked);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as any).id;
  const body = await req.json();
  const data = createSchema.parse(body);
  const rawKey = generateApiKey();
  const apiKey = await prisma.apiKey.create({
    data: { userId, name: data.name, key: rawKey, scopes: data.scopes, projectId: data.projectId, rateLimit: data.rateLimit },
  });
  return NextResponse.json({ ...apiKey, key: rawKey }, { status: 201 });
}
