"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

interface ProjectCardProps {
  id: string
  title: string
  category: string
  image: string
  description: string
}

export default function ProjectCard({ id, title, category, image, description }: ProjectCardProps) {
  return (
    <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }} className="group">
      <Link href={`/projects/${id}`}>
        <div className="relative overflow-hidden rounded-lg bg-muted-light h-64 md:h-72">
          <Image
            src={image || "/placeholder.svg"}
            alt={title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />

          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
            <span className="text-sm font-semibold text-accent mb-2">{category}</span>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-sm text-gray-200 line-clamp-2 mb-4">{description}</p>
            <div className="flex items-center gap-2 text-accent group-hover:gap-3 transition-all">
              <span className="text-sm font-semibold">View Project</span>
              <ArrowRight size={16} />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
