// Added by Epsylon's dogfood check (#72). Rendered once by next build: the value is the
// one Compose passed as a build argument, not the runtime environment.
export const dynamic = "force-static";

export function GET() {
  return new Response(`${process.env.NEXT_PUBLIC_EPSYLON_BUILD ?? "missing"}\n`);
}
