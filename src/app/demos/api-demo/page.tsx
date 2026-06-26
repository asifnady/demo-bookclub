"use client";

import { useState } from "react";

export default function ApiDemo() {
  const [helloResult, setHelloResult] = useState("");
  const [timeResult, setTimeResult] = useState("");
  const [echoInput, setEchoInput] = useState('{ "name": "Tipu", "test": true }');
  const [echoResult, setEchoResult] = useState("");

  async function callHello() {
    const res = await fetch("/api/hello");
    const data = await res.json();
    setHelloResult(JSON.stringify(data, null, 2));
  }

  async function callTime() {
    const res = await fetch("/api/time");
    const data = await res.json();
    setTimeResult(JSON.stringify(data, null, 2));
  }

  async function callEcho() {
    try {
      const body = JSON.parse(echoInput);
      const res = await fetch("/api/echo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      setEchoResult(JSON.stringify(data, null, 2));
    } catch {
      setEchoResult('❌ Invalid JSON. Use something like: { "name": "Tipu" }');
    }
  }

  return (
    <div className="p-8 max-w-2xl mx-auto space-y-8">
      <h1 className="text-2xl font-bold">🚀 API Route Demos</h1>
      <p className="text-zinc-600">
        These pages call backend API routes — no database needed. Every fetch
        hits a serverless function on Vercel.
      </p>

      {/* Hello */}
      <section className="border rounded-lg p-4 space-y-2">
        <h2 className="font-semibold">1. GET /api/hello</h2>
        <p className="text-sm text-zinc-500">Simple JSON response from the server.</p>
        <button
          onClick={callHello}
          className="bg-black text-white px-4 py-1.5 rounded text-sm hover:bg-zinc-800"
        >
          Fetch Hello
        </button>
        {helloResult && <pre className="bg-zinc-100 p-3 rounded text-sm overflow-auto">{helloResult}</pre>}
      </section>

      {/* Time */}
      <section className="border rounded-lg p-4 space-y-2">
        <h2 className="font-semibold">2. GET /api/time</h2>
        <p className="text-sm text-zinc-500">
          Dynamic response — shows server time in Pakistan.
        </p>
        <button
          onClick={callTime}
          className="bg-black text-white px-4 py-1.5 rounded text-sm hover:bg-zinc-800"
        >
          Fetch Server Time
        </button>
        {timeResult && <pre className="bg-zinc-100 p-3 rounded text-sm overflow-auto">{timeResult}</pre>}
      </section>

      {/* Echo */}
      <section className="border rounded-lg p-4 space-y-2">
        <h2 className="font-semibold">3. POST /api/echo</h2>
        <p className="text-sm text-zinc-500">
          Send JSON to the server and it echoes back what you sent.
        </p>
        <textarea
          value={echoInput}
          onChange={(e) => setEchoInput(e.target.value)}
          className="w-full border rounded p-2 text-sm font-mono h-20"
        />
        <button
          onClick={callEcho}
          className="bg-black text-white px-4 py-1.5 rounded text-sm hover:bg-zinc-800"
        >
          Send to Server
        </button>
        {echoResult && <pre className="bg-zinc-100 p-3 rounded text-sm overflow-auto">{echoResult}</pre>}
      </section>
    </div>
  );
}
