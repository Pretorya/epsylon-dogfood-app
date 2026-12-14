// Added by Epsylon's 0.4 dogfood check (#142). Uploads a file to the S3 bucket that replaces
// @vercel/blob, then reads it back through its public URL: `publicStatus` 200 means the
// ACL in MIGRATION.md works, 403 means the object stayed private.
import { put } from "../../lib/epsylon-blob";

export const dynamic = "force-dynamic";

export async function GET() {
  const key = `epsylon-dogfood/${Date.now()}.txt`;
  const url = await put(key, Buffer.from("epsylon 0.4 dogfood\n"), "text/plain");
  const response = await fetch(url, { cache: "no-store" });
  return Response.json({ url, publicStatus: response.status, body: await response.text() });
}
