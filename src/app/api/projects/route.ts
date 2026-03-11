import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { slugify } from "@/lib/utils";

const createSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().optional(),
  domain: z.string().url().optional().or(z.literal("")),
});

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as any).id;
  const projects = await prisma.project.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, include: { _count: { select: { apiKeys: true } } } });
  return NextResponse.json(projects);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as any).id;

  const sub = await prisma.subscription.findUnique({ where: { userId } });
  const count = await prisma.project.count({ where: { userId, status: "ACTIVE" } });
  if (sub?.plan === "FREE" && count >= (sub.projectsLimit ?? 3)) {
    return NextResponse.json({ error: "Project limit reached. Upgrade to PRO." }, { status: 403 });
  }

  const body = await req.json();
  const data = createSchema.parse(body);
  const baseSlug = slugify(data.name);
  const slug = `${baseSlug}-${Math.random().toString(36).slice(2, 6)}`;

  const project = await prisma.project.create({
    data: { userId, name: data.name, description: data.description, domain: data.domain || null, slug },
  });
  return NextResponse.json(project, { status: 201 });
}
