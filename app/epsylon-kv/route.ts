// Added by Epsylon's 0.4 dogfood check (#144). Counts visits in the generated Valkey service.
import { createClient } from "redis";

export const dynamic = "force-dynamic";

export async function GET() {
  const kv = await createClient({ url: process.env.REDIS_URL }).connect();
  try {
    const visits = await kv.incr("epsylon:visits");
    return Response.json({ visits });
  } finally {
    await kv.quit();
  }
}
