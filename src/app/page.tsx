import Link from "next/link";

const features = [
  {
    title: "🌐 API Routes",
    desc: "Call /api/hello, /api/time, /api/echo — serverless functions responding with JSON.",
    href: "/demos/api-demo",
  },
  {
    title: "🖱️ Client Interactivity",
    desc: "A React counter using useState — no page reload, instant updates.",
    href: "/demos/counter",
  },
  {
    title: "📝 Form + Backend",
    desc: "Submit a form, POST to an API route, see the server echo back your data.",
    href: "/demos/form-demo",
  },
  {
    title: "🖥️ Server Component",
    desc: "Data fetched on the server, HTML sent ready — the Next.js default pattern.",
    href: "/demos/server-demo",
  },
];

export default function Home() {
  return (
    <div className="p-8 max-w-2xl mx-auto space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">⚡ Next.js Demo App</h1>
        <p className="text-zinc-600">
          A working example running on <strong>Vercel</strong> — free hosting,
          global CDN, serverless backend. Try each demo below, then we&apos;ll
          build the book club app on this foundation.
        </p>
        <p className="text-sm text-zinc-400">
          Built with Next.js 16 + TypeScript + Tailwind CSS
        </p>
      </div>

      <div className="grid gap-4">
        {features.map((f) => (
          <Link
            key={f.href}
            href={f.href}
            className="block border rounded-lg p-5 hover:border-black transition-colors space-y-1"
          >
            <h2 className="font-semibold text-lg">{f.title}</h2>
            <p className="text-sm text-zinc-500">{f.desc}</p>
          </Link>
        ))}
      </div>

      <div className="border-t pt-6 text-sm text-zinc-500 space-y-2">
        <h3 className="font-medium text-black">🔜 Coming next: Book Club App</h3>
        <ul className="list-disc list-inside space-y-1">
          <li>Book wishlist — anyone can add books</li>
          <li>Voting polls to pick the next read</li>
          <li>Meeting date polls</li>
          <li>Email notifications via AgentMail</li>
          <li>Subscribe / unsubscribe</li>
        </ul>
      </div>
    </div>
  );
}
