"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface HeroSectionProps {
  title: string
  subtitle: string
  backgroundImage?: string
  ctaText?: string
  ctaHref?: string
}

export default function HeroSection({ title, subtitle, backgroundImage, ctaText, ctaHref }: HeroSectionProps) {
  return (
    <div
      className="relative h-96 md:h-[500px] flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center text-white px-4"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">{title}</h1>
        <p className="text-lg md:text-xl text-gray-100 mb-8 text-balance">{subtitle}</p>
        {ctaText && ctaHref && (
          <Link href={ctaHref}>
            <Button size="lg" className="bg-accent hover:bg-primary text-black hover:text-white">
              {ctaText}
            </Button>
          </Link>
        )}
      </motion.div>
    </div>
  )
}
