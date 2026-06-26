export const dynamic = "force-dynamic";

export async function GET() {
  const now = new Date();
  return Response.json({
    serverTime: now.toISOString(),
    localTime: now.toLocaleString("en-PK", { timeZone: "Asia/Karachi" }),
    timezone: "Asia/Karachi",
    unixMs: now.getTime(),
    note: "This page is dynamic — it shows fresh data every request.",
  });
}
