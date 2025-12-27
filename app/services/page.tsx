import HeroSection from "@/components/hero-section"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { ProjectStatus } from "../projects/data"
import { projects } from "../projects/data"

const statusStyles: Record<ProjectStatus, string> = {
  Completed: "bg-emerald-50 text-emerald-800 border-emerald-200",
  "In progress": "bg-amber-50 text-amber-800 border-amber-200",
}

export default function ServicesPage() {
  return (
    <>
      <HeroSection
        title="Service / Application Reference"
        subtitle="Every current service engagement drawn directly from the provided project list."
        backgroundImage="/industrial-processing-facility-construction.jpg"
      />

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold">All Services from Submitted List</h2>
            <p className="text-lg text-foreground/70">
              No placeholders—only the services/applications you provided.
            </p>
          </div>

          <div className="bg-muted-light border border-border rounded-lg shadow-sm">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">#</TableHead>
                  <TableHead>Project / Service</TableHead>
                  <TableHead>Client / End-user</TableHead>
                  <TableHead>Oversea Partner</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {projects.map((project) => (
                  <TableRow key={project.id}>
                    <TableCell className="font-semibold text-foreground">{project.id}</TableCell>
                    <TableCell className="whitespace-normal">
                      <div className="font-semibold text-foreground">{project.title}</div>
                      <div className="text-foreground/70 text-sm">{project.service}</div>
                    </TableCell>
                    <TableCell className="text-foreground/80">{project.client}</TableCell>
                    <TableCell className="text-foreground/80">{project.overseaPartner || "—"}</TableCell>
                    <TableCell>
                      <Badge className={statusStyles[project.status]}>{project.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <Button asChild size="sm" variant="outline">
                        <Link href={`/services/${project.id}`}>View</Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <p className="text-foreground/70">
              Need more information or a similar engagement? We can provide full scope and delivery plans on request.
            </p>
            <Button asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
