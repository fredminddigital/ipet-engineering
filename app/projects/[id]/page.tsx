"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, MapPin, Calendar, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import ProjectCard from "@/components/project-card"

// Sample project data - replace with real data from database
const projectsData: Record<string, any> = {
  "1": {
    id: "1",
    title: "Oil & Gas Pipeline Installation",
    category: "Infrastructure",
    image: "/oil-gas-pipeline-industrial-construction.jpg",
    description: "Large-scale pipeline installation project for upstream operations",
    fullDescription:
      "This comprehensive pipeline installation project involved the design, procurement, and installation of over 150 kilometers of high-pressure pipeline infrastructure. Our team managed all aspects of the project from initial survey and design through to final commissioning and testing.",
    location: "Niger Delta Region, Nigeria",
    duration: "24 months",
    team: "45+ engineers and technicians",
    client: "Major Oil & Gas Operator",
    scope: [
      "Pipeline route survey and design",
      "Procurement of materials and equipment",
      "Installation and welding",
      "Pressure testing and commissioning",
      "Environmental compliance and monitoring",
    ],
    highlights: [
      "Zero safety incidents throughout project duration",
      "Completed 2 months ahead of schedule",
      "100% environmental compliance",
      "Advanced welding and inspection techniques",
    ],
    images: [
      "/oil-gas-pipeline-industrial-construction.jpg",
      "/industrial-processing-facility-construction.jpg",
      "/industrial-equipment-installation-testing.jpg",
    ],
  },
  "2": {
    id: "2",
    title: "Processing Facility Construction",
    category: "Construction",
    image: "/industrial-processing-facility-construction.jpg",
    description: "Complete construction and commissioning of processing facility",
    fullDescription:
      "A state-of-the-art processing facility designed to handle 50,000 barrels per day. The project encompassed civil works, structural steel installation, mechanical equipment installation, and complete electrical and instrumentation systems.",
    location: "Port Harcourt, Nigeria",
    duration: "36 months",
    team: "80+ personnel",
    client: "International Energy Company",
    scope: [
      "Civil and structural works",
      "Mechanical equipment installation",
      "Electrical systems installation",
      "Instrumentation and control systems",
      "Testing and commissioning",
    ],
    highlights: [
      "Advanced automation systems",
      "Energy-efficient design",
      "Modular construction approach",
      "Comprehensive training program for operators",
    ],
    images: [
      "/industrial-processing-facility-construction.jpg",
      "/industrial-equipment-installation-testing.jpg",
      "/oil-gas-pipeline-industrial-construction.jpg",
    ],
  },
  "3": {
    id: "3",
    title: "Equipment Installation & Testing",
    category: "Installation",
    image: "/industrial-equipment-installation-testing.jpg",
    description: "Specialized equipment installation with comprehensive testing protocols",
    fullDescription:
      "This project involved the installation and testing of specialized industrial equipment including compressors, pumps, and heat exchangers. Our team ensured all equipment met stringent performance specifications and safety standards.",
    location: "Lagos, Nigeria",
    duration: "12 months",
    team: "30+ technicians",
    client: "Manufacturing Company",
    scope: [
      "Equipment procurement and logistics",
      "Installation and alignment",
      "Performance testing",
      "Operator training",
      "Maintenance protocol development",
    ],
    highlights: [
      "Precision installation within tight tolerances",
      "Comprehensive performance testing",
      "Minimal downtime during installation",
      "Full documentation and handover",
    ],
    images: [
      "/industrial-equipment-installation-testing.jpg",
      "/oil-gas-pipeline-industrial-construction.jpg",
      "/industrial-processing-facility-construction.jpg",
    ],
  },
}

// Related projects for the sidebar
const relatedProjects = [
  {
    id: "4",
    title: "Offshore Platform Development",
    category: "Infrastructure",
    image: "/oil-gas-pipeline-industrial-construction.jpg",
    description: "Comprehensive offshore platform engineering",
  },
  {
    id: "5",
    title: "Refinery Upgrade Project",
    category: "Construction",
    image: "/industrial-processing-facility-construction.jpg",
    description: "Major refinery modernization",
  },
  {
    id: "6",
    title: "Storage Tank Installation",
    category: "Installation",
    image: "/industrial-equipment-installation-testing.jpg",
    description: "Large-capacity storage tank installation",
  },
]

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = projectsData[params.id]
  const [selectedImage, setSelectedImage] = useState(project?.images[0])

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
      {/* Breadcrumb */}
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

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Project Header */}
            <div className="mb-8">
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
                {project.category}
              </span>
              <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
              <p className="text-lg text-foreground/70">{project.description}</p>
            </div>

            {/* Main Image */}
            <div className="mb-8 rounded-lg overflow-hidden">
              <Image
                src={selectedImage || "/placeholder.svg"}
                alt={project.title}
                width={800}
                height={500}
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Image Gallery */}
            <div className="mb-8">
              <h3 className="text-lg font-bold mb-4">Project Gallery</h3>
              <div className="grid grid-cols-3 gap-4">
                {project.images.map((image: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(image)}
                    className={`relative h-24 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === image ? "border-primary" : "border-border"
                    }`}
                  >
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`Project image ${index + 1}`}
                      fill
                      className="object-cover hover:scale-110 transition-transform"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Project Details */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Project Overview</h2>
              <p className="text-foreground/80 mb-6 leading-relaxed">{project.fullDescription}</p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-start gap-3">
                  <MapPin className="text-primary mt-1 flex-shrink-0" size={20} />
                  <div>
                    <p className="text-sm text-foreground/60">Location</p>
                    <p className="font-semibold">{project.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="text-primary mt-1 flex-shrink-0" size={20} />
                  <div>
                    <p className="text-sm text-foreground/60">Duration</p>
                    <p className="font-semibold">{project.duration}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="text-primary mt-1 flex-shrink-0" size={20} />
                  <div>
                    <p className="text-sm text-foreground/60">Team Size</p>
                    <p className="font-semibold">{project.team}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-primary mt-1 flex-shrink-0 w-5 h-5 flex items-center justify-center">
                    <span className="text-sm font-bold">C</span>
                  </div>
                  <div>
                    <p className="text-sm text-foreground/60">Client</p>
                    <p className="font-semibold">{project.client}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Project Scope */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Project Scope</h2>
              <ul className="space-y-3">
                {project.scope.map((item: string, index: number) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Highlights */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Project Highlights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.highlights.map((highlight: string, index: number) => (
                  <div key={index} className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                    <p className="text-foreground/80">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="bg-primary text-white p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-2">Interested in Similar Services?</h3>
              <p className="text-gray-100 mb-6">
                Contact our team to discuss how we can help with your engineering project.
              </p>
              <Link href="/contact">
                <Button className="bg-white text-primary hover:bg-gray-100">Get in Touch</Button>
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Quick Info Box */}
            <div className="bg-muted-light p-6 rounded-lg mb-8 sticky top-20">
              <h3 className="text-lg font-bold mb-4">Quick Info</h3>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-foreground/60 mb-1">Category</p>
                  <p className="font-semibold">{project.category}</p>
                </div>
                <div>
                  <p className="text-foreground/60 mb-1">Location</p>
                  <p className="font-semibold">{project.location}</p>
                </div>
                <div>
                  <p className="text-foreground/60 mb-1">Duration</p>
                  <p className="font-semibold">{project.duration}</p>
                </div>
                <div>
                  <p className="text-foreground/60 mb-1">Team Size</p>
                  <p className="font-semibold">{project.team}</p>
                </div>
              </div>
            </div>

            {/* Related Projects */}
            <div>
              <h3 className="text-lg font-bold mb-4">Related Projects</h3>
              <div className="space-y-4">
                {relatedProjects.map((relatedProject) => (
                  <Link key={relatedProject.id} href={`/projects/${relatedProject.id}`}>
                    <div className="group cursor-pointer">
                      <div className="relative h-32 rounded-lg overflow-hidden mb-2">
                        <Image
                          src={relatedProject.image || "/placeholder.svg"}
                          alt={relatedProject.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform"
                        />
                      </div>
                      <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
                        {relatedProject.title}
                      </h4>
                      <p className="text-xs text-foreground/60">{relatedProject.category}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* More Projects Section */}
      <section className="py-16 md:py-24 bg-muted-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">More Projects</h2>
            <p className="text-lg text-foreground/70">Explore our other successful projects</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProjects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
