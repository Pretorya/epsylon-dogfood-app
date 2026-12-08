// Added by Epsylon's 0.3 dogfood check (#119).
import { Pool } from "pg";

export const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function count(table: string): Promise<number> {
  const exists = await pool.query("SELECT to_regclass($1) AS name", [table]);
  if (exists.rows[0]?.name === null) {
    return -1;
  }
  const result = await pool.query(`SELECT count(*)::int AS n FROM ${table}`);
  return result.rows[0]?.n ?? 0;
}
