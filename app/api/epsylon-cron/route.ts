// Added by Epsylon's 0.3 dogfood check (#119). Called by the Coolify scheduled task.
import { pool } from "../../../lib/epsylon-db";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (request.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response("unauthorized\n", { status: 401 });
  }
  await pool.query("CREATE TABLE IF NOT EXISTS epsylon_cron_runs (ran_at timestamptz DEFAULT now())");
  await pool.query("INSERT INTO epsylon_cron_runs DEFAULT VALUES");
  return new Response("ok\n");
}
