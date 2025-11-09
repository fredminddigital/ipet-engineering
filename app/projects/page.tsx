"use client"

import { useState } from "react"
import HeroSection from "@/components/hero-section"
import ProjectCard from "@/components/project-card"
import { Button } from "@/components/ui/button"

// Sample project data - replace with real data from database
const allProjects = [
  {
    id: "1",
    title: "Oil & Gas Pipeline Installation",
    category: "Infrastructure",
    image: "/oil-gas-pipeline-industrial-construction.jpg",
    description: "Large-scale pipeline installation project for upstream operations",
  },
  {
    id: "2",
    title: "Processing Facility Construction",
    category: "Construction",
    image: "/industrial-processing-facility-construction.jpg",
    description: "Complete construction and commissioning of processing facility",
  },
  {
    id: "3",
    title: "Equipment Installation & Testing",
    category: "Installation",
    image: "/industrial-equipment-installation-testing.jpg",
    description: "Specialized equipment installation with comprehensive testing protocols",
  },
  {
    id: "4",
    title: "Offshore Platform Development",
    category: "Infrastructure",
    image: "/oil-gas-pipeline-industrial-construction.jpg",
    description: "Comprehensive offshore platform engineering and installation",
  },
  {
    id: "5",
    title: "Refinery Upgrade Project",
    category: "Construction",
    image: "/industrial-processing-facility-construction.jpg",
    description: "Major refinery modernization and equipment upgrade",
  },
  {
    id: "6",
    title: "Storage Tank Installation",
    category: "Installation",
    image: "/industrial-equipment-installation-testing.jpg",
    description: "Large-capacity storage tank installation and testing",
  },
  {
    id: "7",
    title: "Power Generation Facility",
    category: "Infrastructure",
    image: "/industrial-engineering-facility-oil-gas.jpg",
    description: "Complete power generation facility design and construction",
  },
  {
    id: "8",
    title: "Maintenance & Retrofit Services",
    category: "Maintenance",
    image: "/oil-gas-pipeline-industrial-construction.jpg",
    description: "Comprehensive maintenance and retrofit of existing infrastructure",
  },
  {
    id: "9",
    title: "Environmental Remediation",
    category: "Environmental",
    image: "/industrial-processing-facility-construction.jpg",
    description: "Environmental assessment and remediation project",
  },
]

const categories = ["All", "Infrastructure", "Construction", "Installation", "Maintenance", "Environmental"]

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredProjects =
    selectedCategory === "All" ? allProjects : allProjects.filter((project) => project.category === selectedCategory)

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="Our Projects"
        subtitle="Showcasing our expertise across diverse engineering and construction projects"
        backgroundImage="/industrial-engineering-facility-oil-gas.jpg"
      />

      {/* Projects Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Filter by Category</h2>
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <Button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  variant={selectedCategory === category ? "default" : "outline"}
                  className={selectedCategory === category ? "bg-primary text-white" : ""}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg text-foreground/70">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-muted-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Have a Project in Mind?</h2>
          <p className="text-lg text-foreground/70 mb-8">
            Contact our team to discuss your engineering requirements and project scope.
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary-dark text-white">
            Contact Us
          </Button>
        </div>
      </section>
    </>
  )
}
