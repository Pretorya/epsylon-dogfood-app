import { PrismaClient } from "@prisma/client";

export const dynamic = "force-dynamic";

export async function GET() {
  const prisma = new PrismaClient();
  try {
    const rows = await prisma.example.count({ where: { revision: 2 } });
    const [tick] = await prisma.$queryRaw`SELECT count(*)::int AS ticks, max(at) AS latest FROM "Tick"`;
    return Response.json({ rows, revision: 2, ...tick }, { status: rows === 42 ? 200 : 503 });
  } finally {
    await prisma.$disconnect();
  }
}
