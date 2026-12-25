import { PrismaClient } from "@prisma/client";

export const dynamic = "force-dynamic";

export async function GET() {
  const prisma = new PrismaClient();
  try {
    const rows = await prisma.example.count();
    return Response.json({ rows, revision: 1 }, { status: rows === 42 ? 200 : 503 });
  } finally {
    await prisma.$disconnect();
  }
}
