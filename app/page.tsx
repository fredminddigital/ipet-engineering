import HeroSection from "@/components/hero-section"
import ProjectCard from "@/components/project-card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

// Sample project data - replace with real data from database
const featuredProjects = [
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
]

const services = [
  {
    title: "Engineering Services",
    description: "Front-end and detailed engineering design for complex projects",
  },
  {
    title: "Project Management",
    description: "End-to-end project management and coordination",
  },
  {
    title: "Construction & Installation",
    description: "Professional construction and installation services",
  },
  {
    title: "Commissioning Services",
    description: "Complete commissioning and completion services",
  },
  {
    title: "Procurement Services",
    description: "Strategic procurement and supply chain management",
  },
  {
    title: "Maintenance Services",
    description: "Operation and maintenance support",
  },
]

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="Welcome to Ipets Engineering"
        subtitle="Excellence in Engineering Solutions for Oil & Gas and Industrial Projects"
        backgroundImage="/industrial-engineering-facility-oil-gas.jpg"
        ctaText="Explore Our Projects"
        ctaHref="/projects"
      />

      {/* About Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              {
                title: "About Ipets Engineering",
                description:
                  "Ipets Engineering Limited is a leading provider of comprehensive engineering solutions with expertise in oil & gas, construction, and industrial sectors.",
              },
              {
                title: "Our Services",
                description:
                  "We deliver end-to-end services from engineering design through project completion, with a focus on quality, safety, and client satisfaction.",
              },
              {
                title: "Our Projects",
                description:
                  "Over the past decade, we have successfully delivered major projects for government and private sector clients across multiple industries.",
              },
            ].map((item, index) => (
              <div key={index} className="p-6 bg-muted-light rounded-lg">
                <h3 className="text-xl font-bold mb-3 text-primary">{item.title}</h3>
                <p className="text-foreground/80">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link href="/who-we-are">
              <Button variant="outline" size="lg">
                Learn More About Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-muted-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Comprehensive engineering and project solutions tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-6 bg-background rounded-lg border border-border hover:border-primary transition-colors"
              >
                <h3 className="text-lg font-bold mb-2 text-primary">{service.title}</h3>
                <p className="text-foreground/70">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/services">
              <Button size="lg" className="bg-primary hover:bg-primary-dark">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Showcasing our expertise across diverse engineering projects
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>

          <div className="text-center">
            <Link href="/projects">
              <Button size="lg" variant="outline">
                View All Projects
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-lg text-gray-100 mb-8">
            Contact us today to discuss your engineering needs and how we can help bring your vision to life.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>
    </>
  )
}
