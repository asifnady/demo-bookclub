export async function GET() {
  return Response.json({
    message: "Hello World from Next.js API! 🤚",
    info: "This is a serverless function running on Vercel's edge.",
    tips: [
      "Edit this file at src/app/api/hello/route.ts",
      "API routes live under src/app/api/*",
      "Each route.ts file exports GET, POST, PUT, DELETE handlers",
    ],
  });
}
