"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import ProjectCard from "@/components/project-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { ProjectStatus } from "../data"
import { projects } from "../data"

const statusStyles: Record<ProjectStatus, string> = {
  Completed: "bg-emerald-50 text-emerald-800 border-emerald-200",
  "In progress": "bg-amber-50 text-amber-800 border-amber-200",
}

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = projects.find((item) => item.id === params.id)
  const relatedProjects = projects.filter((item) => item.id !== params.id).slice(0, 3)

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
          <Link href="/projects">
            <Button>Back to Projects</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="bg-muted-light border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/projects"
            className="flex items-center gap-2 text-primary hover:text-primary-dark transition-colors"
          >
            <ArrowLeft size={18} />
            <span>Back to Projects</span>
          </Link>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="space-y-3">
          <Badge className={statusStyles[project.status]}>{project.status}</Badge>
          <h1 className="text-4xl font-bold">{project.title}</h1>
          <p className="text-lg text-foreground/70">{project.service}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 bg-muted-light border border-border rounded-lg">
              <h2 className="text-xl font-bold mb-3">Service / Application</h2>
              <p className="text-foreground/80 leading-relaxed">{project.service}</p>
            </div>

            {project.gallery && project.gallery.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-lg font-semibold">Project Gallery</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.gallery.map((src, idx) => (
                    <div key={src} className="relative h-56 rounded-lg overflow-hidden border border-border">
                      <Image
                        src={src || "/placeholder.jpg"}
                        alt={`${project.title} image ${idx + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="p-6 bg-background border border-border rounded-lg">
              <h3 className="text-lg font-semibold mb-3">Delivery Overview</h3>
              <ul className="space-y-3 text-foreground/80">
                <li>
                  Client / End-user: <span className="font-semibold text-foreground">{project.client}</span>
                </li>
                <li>
                  Oversea partner: <span className="font-semibold">{project.overseaPartner || "Not specified"}</span>
                </li>
                <li>
                  Current status: <span className="font-semibold">{project.status}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-muted-light border border-border rounded-lg p-6 space-y-4">
              <h3 className="text-lg font-bold">Project Summary</h3>
              <dl className="space-y-3 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-foreground/60">Client / End-user</dt>
                  <dd className="font-semibold text-right">{project.client}</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-foreground/60">Oversea Partner</dt>
                  <dd className="font-semibold text-right">{project.overseaPartner || "—"}</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-foreground/60">Status</dt>
                  <dd>
                    <Badge className={statusStyles[project.status]}>{project.status}</Badge>
                  </dd>
                </div>
              </dl>
              <Button asChild className="w-full">
                <Link href="/contact">Discuss a similar project</Link>
              </Button>
            </div>
          </div>
        </div>

        {relatedProjects.length > 0 && (
          <section className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold">More Projects</h2>
                <p className="text-foreground/70">Explore other references from our portfolio.</p>
              </div>
              <Button asChild variant="outline">
                <Link href="/projects">View All</Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProjects.map((item) => (
                <ProjectCard
                  key={item.id}
                  id={item.id}
                  title={item.title}
                  category={item.status}
                  description={item.service}
                  image={item.image}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
