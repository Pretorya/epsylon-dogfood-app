// Added by Epsylon's dogfood check (#58). Reads the value when the request is served.
export const dynamic = "force-dynamic";

export function GET() {
  return new Response(`${process.env.EPSYLON_CHECK ?? "missing"}\n`);
}
