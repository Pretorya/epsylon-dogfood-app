import { PrismaClient } from "@prisma/client";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== "Bearer " + secret)
    return new Response(null, { status: 401 });
  const prisma = new PrismaClient();
  try {
    await prisma.$executeRaw`INSERT INTO "Tick" DEFAULT VALUES`;
    return new Response("ok\n");
  } finally {
    await prisma.$disconnect();
  }
}
