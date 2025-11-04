import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "sonner" // ✅ Add this import
import "./globals.css"

export const metadata: Metadata = {
  title: "Hospital Management System",
  description: "Complete Hospital Management System",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        {/* ✅ Toast notification container */}
        <Toaster richColors position="top-right" />
        {children}
        <Analytics />
      </body>
    </html>
  )
}

