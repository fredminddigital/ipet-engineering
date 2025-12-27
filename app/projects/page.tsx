"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import HeroSection from "@/components/hero-section"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { ProjectStatus } from "./data"
import { projects } from "./data"

const statusFilters: Array<"All" | ProjectStatus> = ["All", "Completed", "In progress"]

const statusStyles: Record<ProjectStatus, string> = {
  Completed: "bg-emerald-50 text-emerald-800 border-emerald-200",
  "In progress": "bg-amber-50 text-amber-800 border-amber-200",
}

export default function ProjectsPage() {
  const [statusFilter, setStatusFilter] = useState<(typeof statusFilters)[number]>("All")

  const filteredProjects = useMemo(
    () => (statusFilter === "All" ? projects : projects.filter((project) => project.status === statusFilter)),
    [statusFilter],
  )

  const stats = useMemo(
    () => [
      { label: "Total Projects", value: projects.length },
      { label: "Completed", value: projects.filter((project) => project.status === "Completed").length },
      { label: "In Progress", value: projects.filter((project) => project.status === "In progress").length },
    ],
    [],
  )

  return (
    <>
      <HeroSection
        title="Major Projects Reference"
        subtitle="IPETS Engineering team portfolio across commissioning, supply, instrumentation, and EPC support."
        backgroundImage="/industrial-engineering-facility-oil-gas.jpg"
      />

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="p-6 bg-muted-light border border-border rounded-lg shadow-sm">
                <p className="text-sm text-foreground/60">{stat.label}</p>
                <p className="text-3xl font-bold mt-2">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold">Project Reference List</h2>
                <p className="text-foreground/70">
                  Replacing sample data with the current IPETS Engineering major project references.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {statusFilters.map((filter) => (
                  <Button
                    key={filter}
                    size="sm"
                    variant={statusFilter === filter ? "default" : "outline"}
                    onClick={() => setStatusFilter(filter)}
                  >
                    {filter}
                  </Button>
                ))}
              </div>
            </div>

            <div className="bg-muted-light border border-border rounded-lg shadow-sm">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">#</TableHead>
                    <TableHead>Project Name</TableHead>
                    <TableHead>Client / End-user</TableHead>
                    <TableHead>Oversea Partner</TableHead>
                    <TableHead className="whitespace-normal">Service / Application</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProjects.map((project) => (
                    <TableRow key={project.id}>
                      <TableCell className="font-semibold text-foreground">{project.id}</TableCell>
                      <TableCell className="align-top">
                        <div className="flex flex-col gap-1">
                          <Link
                            href={`/projects/${project.id}`}
                            className="font-semibold text-primary hover:text-primary-dark hover:underline"
                          >
                            {project.title}
                          </Link>
                        </div>
                      </TableCell>
                      <TableCell className="align-top text-foreground/80">{project.client}</TableCell>
                      <TableCell className="align-top text-foreground/80">{project.overseaPartner || "—"}</TableCell>
                      <TableCell className="align-top whitespace-normal text-foreground/80">{project.service}</TableCell>
                      <TableCell className="align-top">
                        <Badge className={statusStyles[project.status]}>{project.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <p className="text-foreground/70">
                Looking for more details? Select any project above or reach out to discuss similar work.
              </p>
              <Button asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
