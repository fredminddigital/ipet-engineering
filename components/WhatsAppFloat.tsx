"use client"

import Link from "next/link"
import { MessageCircle } from "lucide-react"

export default function WhatsAppFloat() {
  return (
    <Link
      href="https://wa.me/2348035302591?text=Hello%20IPET%20Engineering,%20I%20would%20like%20to%20make%20an%20inquiry."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl transition-transform hover:scale-110"
    >
      <MessageCircle className="w-8 h-8" />
    </Link>
  )
}
