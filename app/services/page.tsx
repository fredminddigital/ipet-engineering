import HeroSection from "@/components/hero-section"
import { Zap, Briefcase, Wrench, CheckCircle, Truck, Cog } from "lucide-react"
import Link from "next/link"

export default function ServicesPage() {
  const services = [
    {
      icon: Zap,
      title: "Engineering Services",
      description:
        "Comprehensive engineering design from Front-End Engineering Design (FEED) to Detailed Engineering Design (DED). Our team provides technical solutions for complex projects.",
      features: [
        "FEED and DED services",
        "3D modeling and simulation",
        "Technical specifications",
        "As-built documentation",
      ],
    },
    {
      icon: Briefcase,
      title: "Project Management",
      description:
        "End-to-end project management ensuring timely delivery, budget control, and quality assurance. We manage all aspects of your project lifecycle.",
      features: [
        "Project planning and scheduling",
        "Budget management",
        "Risk management",
        "Stakeholder communication",
      ],
    },
    {
      icon: Wrench,
      title: "Construction & Installation",
      description:
        "Professional construction and installation services with experienced teams and modern equipment. We ensure quality execution and safety compliance.",
      features: ["Civil works", "Structural installation", "Mechanical installation", "Quality assurance"],
    },
    {
      icon: CheckCircle,
      title: "Commissioning Services",
      description:
        "Complete commissioning and completion services to ensure all systems operate as designed. We provide comprehensive testing and handover support.",
      features: ["System testing", "Performance verification", "Operator training", "Documentation handover"],
    },
    {
      icon: Truck,
      title: "Procurement Services",
      description:
        "Strategic procurement and supply chain management to ensure timely delivery of quality materials and equipment at competitive prices.",
      features: ["Vendor selection", "Quality assurance", "Logistics management", "Cost optimization"],
    },
    {
      icon: Cog,
      title: "Maintenance Services",
      description:
        "Operation and maintenance support to keep your facilities running efficiently. We provide preventive and corrective maintenance services.",
      features: ["Preventive maintenance", "Corrective maintenance", "Equipment monitoring", "Spare parts management"],
    },
  ]

  const industries = [
    {
      name: "Oil & Gas",
      description: "Upstream, midstream, and downstream operations",
    },
    {
      name: "Power Generation",
      description: "Thermal and renewable energy facilities",
    },
    {
      name: "Manufacturing",
      description: "Industrial production and processing",
    },
    {
      name: "Infrastructure",
      description: "Civil and structural projects",
    },
    {
      name: "Water & Utilities",
      description: "Water treatment and distribution systems",
    },
    {
      name: "Environmental",
      description: "Environmental remediation and compliance",
    },
  ]

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="Our Services"
        subtitle="Comprehensive engineering solutions tailored to your project needs"
        backgroundImage="/industrial-processing-facility-construction.jpg"
      />

      {/* Services Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What We Offer</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              A complete range of engineering services to support your project from conception to completion
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              const serviceId = service.title.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "")
              return (
                <Link
                  key={index}
                  href={`/services/${serviceId}`}
                  className="p-8 bg-muted-light rounded-lg border border-border hover:border-primary transition-colors hover:shadow-lg"
                >
                  <Icon className="text-primary mb-4" size={32} />
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-foreground/80 mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-foreground/70">
                        <span className="text-primary mt-1">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-16 md:py-24 bg-muted-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Industries We Serve</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Expertise across multiple sectors with proven track records
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <div key={index} className="p-6 bg-background rounded-lg border border-border">
                <h3 className="text-lg font-bold mb-2 text-primary">{industry.name}</h3>
                <p className="text-foreground/70">{industry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Process</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              A structured approach to project delivery ensuring quality and success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Assessment",
                description: "Understand project requirements and scope",
              },
              {
                step: "02",
                title: "Planning",
                description: "Develop comprehensive project plan",
              },
              {
                step: "03",
                title: "Execution",
                description: "Implement with quality and safety focus",
              },
              {
                step: "04",
                title: "Completion",
                description: "Deliver and hand over to client",
              },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="p-6 bg-muted-light rounded-lg border border-border text-center">
                  <div className="text-3xl font-bold text-primary mb-3">{item.step}</div>
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-foreground/70">{item.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-primary transform -translate-y-1/2" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-muted-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Ipets Engineering?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Experienced Team",
                description: "Decades of combined experience in engineering and project management",
              },
              {
                title: "Quality Assurance",
                description: "Rigorous quality control processes at every stage",
              },
              {
                title: "Safety First",
                description: "Unwavering commitment to health and safety standards",
              },
              {
                title: "On-Time Delivery",
                description: "Proven track record of meeting project deadlines",
              },
              {
                title: "Cost Efficiency",
                description: "Optimized solutions that deliver value for money",
              },
              {
                title: "Client Support",
                description: "Dedicated support throughout project lifecycle",
              },
            ].map((item, index) => (
              <div key={index} className="p-6 bg-background rounded-lg border border-border">
                <h3 className="text-lg font-bold mb-2 text-primary">{item.title}</h3>
                <p className="text-foreground/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
