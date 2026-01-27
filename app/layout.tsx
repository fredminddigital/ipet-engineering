import type React from "react"
import type { Metadata } from "next"
import { Figtree as FigTree } from "next/font/google"
import "./globals.css"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import WhatsAppFloat from "@/components/WhatsAppFloat"


const figTree = FigTree({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Ipets Engineering Limited",
  description: "Professional engineering services for oil & gas, construction, and industrial projects",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${figTree.className} bg-background text-foreground`}>
        <Navigation />
        <main>{children}</main>
         {children}
  <WhatsAppFloat />
        <Footer />
      </body>
    </html>
  )
}
