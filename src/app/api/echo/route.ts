export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Send JSON in the request body." }, { status: 400 });
  }

  const headers = Object.fromEntries(request.headers.entries());

  return Response.json({
    youSent: body,
    method: "POST",
    headers: {
      contentType: headers["content-type"],
      userAgent: headers["user-agent"],
    },
    timestamp: new Date().toISOString(),
  });
}
