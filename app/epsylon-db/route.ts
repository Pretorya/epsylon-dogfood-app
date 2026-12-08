// Added by Epsylon's 0.3 dogfood check (#119). Row counts, -1 when a table is missing.
import { count } from "../../lib/epsylon-db";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({
    items: await count("epsylon_items"),
    cronRuns: await count("epsylon_cron_runs"),
  });
}
