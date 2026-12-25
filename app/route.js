import { PrismaClient } from "@prisma/client";

export const dynamic = "force-dynamic";

export async function GET() {
  const prisma = new PrismaClient();
  try {
    const rows = await prisma.example.count({ where: { revision: 2 } });
    return Response.json({ rows, revision: 2 }, { status: rows === 42 ? 200 : 503 });
  } finally {
    await prisma.$disconnect();
  }
}
