import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Link from "next/link"
import "./globals.css"

export const metadata = {
  title: "Markets Lab",
  description: "Crypto, Gold and Forex dashboard",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-950 text-white">
        <header className="border-b border-white/10 p-4 flex gap-6">
          <Link href="/">Home</Link>
          <Link href="/crypto">Crypto</Link>
          <Link href="/gold">Gold</Link>
          <Link href="/fx">Forex</Link>
        </header>

        <main className="p-6">{children}</main>
      </body>
    </html>
  )
}