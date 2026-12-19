// Hosting va monitoring uchun sog'liq tekshiruvi (Docker HEALTHCHECK, uptime).
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json(
    { status: "ok" },
    { headers: { "Cache-Control": "no-store" } },
  );
}
