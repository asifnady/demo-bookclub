// Server Component — fetches data at build/request time, no client JS

interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
}

// Force dynamic so we see fresh data
export const dynamic = "force-dynamic";

async function getSampleBooks(): Promise<Book[]> {
  // Simulating a DB call — in the real app this would be Supabase/Prisma
  return [
    { id: 1, title: "The Pragmatic Programmer", author: "Andy Hunt & Dave Thomas", year: 1999 },
    { id: 2, title: "Atomic Habits", author: "James Clear", year: 2018 },
    { id: 3, title: "The Alchemist", author: "Paulo Coelho", year: 1988 },
    { id: 4, title: "Deep Work", author: "Cal Newport", year: 2016 },
    { id: 5, title: "Sapiens", author: "Yuval Noah Harari", year: 2011 },
  ];
}

export default async function ServerDemo() {
  const books = await getSampleBooks();
  const serverTime = new Date().toLocaleString("en-PK", { timeZone: "Asia/Karachi" });

  return (
    <div className="p-8 max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">🖥️ Server Component</h1>
      <p className="text-zinc-600">
        This page is a <strong>Server Component</strong> — it fetches data on
        the server and sends ready HTML to the browser. Zero client JavaScript
        for the data fetching part. Good for SEO and speed.
      </p>

      <div className="bg-amber-50 border border-amber-200 rounded p-3 text-sm">
        ⏱ Rendered at: <strong>{serverTime}</strong> (Pakistan time)
      </div>

      <h2 className="text-xl font-semibold">📚 Sample Books</h2>
      <p className="text-sm text-zinc-500">
        This data was fetched on the server. In the real app, this would come
        from your database.
      </p>

      <div className="divide-y border rounded">
        {books.map((book) => (
          <div key={book.id} className="p-4 flex justify-between items-center">
            <div>
              <p className="font-medium">{book.title}</p>
              <p className="text-sm text-zinc-500">{book.author}</p>
            </div>
            <span className="text-sm text-zinc-400">{book.year}</span>
          </div>
        ))}
      </div>

      <details className="text-sm text-zinc-500 border rounded p-3">
        <summary className="cursor-pointer font-medium">💡 Key insight</summary>
        <p className="mt-2">
          Server Components are the default in Next.js App Router. They run on
          the server only — no JS sent to the client, no hydration cost, no
          bundle size impact. Use &quot;use client&quot; only when you need
          interactivity (click handlers, state, effects).
        </p>
      </details>
    </div>
  );
}
