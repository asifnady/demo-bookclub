import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Demo App — Next.js on Vercel",
  description: "A hands-on demo showing Next.js features for the book club app",
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/demos/api-demo", label: "API Routes" },
  { href: "/demos/counter", label: "Client State" },
  { href: "/demos/form-demo", label: "Form Submit" },
  { href: "/demos/server-demo", label: "Server Data" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <nav className="border-b bg-white sticky top-0 z-10">
          <div className="max-w-4xl mx-auto flex gap-6 px-6 h-12 items-center text-sm">
            <Link href="/" className="font-bold tracking-tight">
              ⚡ Demo
            </Link>
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-zinc-500 hover:text-black transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
