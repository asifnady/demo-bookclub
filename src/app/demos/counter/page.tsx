"use client";

import { useState } from "react";

export default function CounterDemo() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-8 max-w-md mx-auto text-center space-y-6">
      <h1 className="text-2xl font-bold">🔢 Client-Side Counter</h1>
      <p className="text-zinc-600">
        This is a React component that runs entirely in the browser using
        useState. No page reload needed.
      </p>

      <div className="text-6xl font-mono font-bold my-8">{count}</div>

      <div className="flex gap-3 justify-center">
        <button
          onClick={() => setCount((c) => c - 1)}
          className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600"
        >
          -1
        </button>
        <button
          onClick={() => setCount(0)}
          className="bg-zinc-500 text-white px-6 py-2 rounded hover:bg-zinc-600"
        >
          Reset
        </button>
        <button
          onClick={() => setCount((c) => c + 1)}
          className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
        >
          +1
        </button>
      </div>

      <details className="text-left text-sm text-zinc-500 border rounded p-3">
        <summary className="cursor-pointer font-medium">How it works</summary>
        <p className="mt-2">
          The <code>&quot;use client&quot;</code> directive at the top tells
          Next.js this is a Client Component. React state (useState) only works
          in client components. Everything else by default is a Server Component
          — faster, no JavaScript sent to the browser.
        </p>
      </details>
    </div>
  );
}
