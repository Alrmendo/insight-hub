import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/hooks/use-auth"
import { Toaster } from "@/components/ui/toaster"
import { ChatWidget } from "@/components/chat/chat-widget"

const inter = Inter({ 
  subsets: ['latin', 'vietnamese'], 
  display: 'swap',
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: "Insight Hub - Sales Document Management",
  description: "Internal Knowledge & Document Management system for Sales teams",
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" className={inter.variable}>
      <body className={inter.className}>
        <AuthProvider>
          {children}
          <Toaster />
          <ChatWidget />
        </AuthProvider>
      </body>
    </html>
  )
}
