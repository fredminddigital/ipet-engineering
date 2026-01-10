import HeroSection from "@/components/hero-section"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import ProjectCard from "@/components/project-card"
import type { ProjectStatus } from "../../projects/data"
import { projects } from "../../projects/data"

const statusStyles: Record<ProjectStatus, string> = {
  Completed: "bg-emerald-50 text-emerald-800 border-emerald-200",
  "In progress": "bg-amber-50 text-amber-800 border-amber-200",
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const service = projects.find((project) => project.id === id)

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Service Not Found</h1>
          <Link href="/services" className="text-primary hover:underline">
            Back to Services
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <HeroSection
        title={service.title}
        subtitle="Full details drawn from the provided service/application list"
        backgroundImage="/industrial-processing-facility-construction.jpg"
      />

      <section className="bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/services" className="text-primary hover:underline flex items-center gap-1">
              <ArrowLeft size={16} />
              Services
            </Link>
            <span className="text-foreground/50">/</span>
            <span className="text-foreground">{service.title}</span>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="space-y-3">
                <Badge className={statusStyles[service.status]}>{service.status}</Badge>
                <h1 className="text-3xl md:text-4xl font-bold">{service.title}</h1>
                <p className="text-lg text-foreground/80">{service.service}</p>
              </div>

              <div className="p-6 bg-muted-light border border-border rounded-lg space-y-3">
                <h2 className="text-xl font-bold">Service / Application</h2>
                <p className="text-foreground/80 leading-relaxed">{service.service}</p>
              </div>

              {service.gallery && service.gallery.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold">Project Gallery</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {service.gallery.map((src, idx) => (
                      <div key={src} className="relative h-56 rounded-lg overflow-hidden border border-border">
                        <Image
                          src={src || "/placeholder.jpg"}
                          alt={`${service.title} image ${idx + 1}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-6 bg-background border border-border rounded-lg">
                <h3 className="text-lg font-semibold mb-3">Engagement Summary</h3>
                <ul className="space-y-3 text-foreground/80">
                  <li>
                    Client / End-user: <span className="font-semibold text-foreground">{service.client}</span>
                  </li>
                  <li>
                    Oversea partner: <span className="font-semibold">{service.overseaPartner || "Not specified"}</span>
                  </li>
                  <li>
                    Status: <Badge className={statusStyles[service.status]}>{service.status}</Badge>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-muted-light border border-border rounded-lg p-6 space-y-4">
                <h3 className="text-lg font-bold">Project Snapshot</h3>
                <dl className="space-y-3 text-sm">
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-foreground/60">Client / End-user</dt>
                    <dd className="font-semibold text-right">{service.client}</dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-foreground/60">Oversea Partner</dt>
                    <dd className="font-semibold text-right">{service.overseaPartner || "—"}</dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-foreground/60">Status</dt>
                    <dd>
                      <Badge className={statusStyles[service.status]}>{service.status}</Badge>
                    </dd>
                  </div>
                </dl>
                <Button asChild className="w-full">
                  <Link href="/contact">Discuss a similar service</Link>
                </Button>
              </div>
            </div>
          </div>

          {projects.length > 1 && (
            <div className="mt-12 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold">More from the list</h2>
                  <p className="text-foreground/70">Explore other services you provided.</p>
                </div>
                <Button asChild variant="outline">
                  <Link href="/services">Back to all services</Link>
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects
                  .filter((project) => project.id !== service.id)
                  .slice(0, 3)
                  .map((item) => (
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
            </div>
          )}
        </div>
      </section>
    </>
  )
}
