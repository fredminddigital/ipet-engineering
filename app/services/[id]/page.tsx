import HeroSection from "@/components/hero-section"
import Link from "next/link"
import { ArrowLeft, CheckCircle, Zap, Briefcase, Wrench, CheckCircleIcon, Truck, Cog } from "lucide-react"

const servicesData = {
  "engineering-services": {
    title: "Engineering Services",
    icon: Zap,
    description:
      "Comprehensive engineering design from Front-End Engineering Design (FEED) to Detailed Engineering Design (DED). Our team provides technical solutions for complex projects.",
    fullDescription:
      "Ipets Engineering provides world-class engineering services covering the entire spectrum of project development. From initial concept through detailed design, we deliver innovative solutions tailored to your specific requirements.",
    features: [
      "FEED and DED services",
      "3D modeling and simulation",
      "Technical specifications",
      "As-built documentation",
      "CAD design and drafting",
      "Feasibility studies",
      "Technical reports and analysis",
    ],
    benefits: [
      "Expert team with decades of experience",
      "State-of-the-art design tools and software",
      "Quality assurance at every stage",
      "Timely delivery of designs",
      "Cost-effective solutions",
    ],
    process: [
      "Project requirements analysis",
      "Preliminary design development",
      "Detailed engineering design",
      "Design review and optimization",
      "Documentation and handover",
    ],
  },
  "project-management": {
    title: "Project Management",
    icon: Briefcase,
    description:
      "End-to-end project management ensuring timely delivery, budget control, and quality assurance. We manage all aspects of your project lifecycle.",
    fullDescription:
      "Our project management services ensure your projects are delivered on time, within budget, and to the highest quality standards. We provide comprehensive oversight from planning through completion.",
    features: [
      "Project planning and scheduling",
      "Budget management",
      "Risk management",
      "Stakeholder communication",
      "Progress monitoring and reporting",
      "Change management",
      "Quality control",
    ],
    benefits: [
      "Reduced project risks",
      "Better budget control",
      "Improved stakeholder satisfaction",
      "Faster project completion",
      "Enhanced quality outcomes",
    ],
    process: [
      "Project initiation and planning",
      "Resource allocation",
      "Schedule development",
      "Budget planning",
      "Execution and monitoring",
      "Closure and handover",
    ],
  },
  "construction-installation": {
    title: "Construction & Installation",
    icon: Wrench,
    description:
      "Professional construction and installation services with experienced teams and modern equipment. We ensure quality execution and safety compliance.",
    fullDescription:
      "We deliver high-quality construction and installation services with a strong focus on safety, quality, and efficiency. Our experienced teams use modern equipment and proven methodologies.",
    features: [
      "Civil works",
      "Structural installation",
      "Mechanical installation",
      "Quality assurance",
      "Safety management",
      "Equipment procurement",
      "Site supervision",
    ],
    benefits: [
      "Experienced construction teams",
      "Modern equipment and tools",
      "Safety-first approach",
      "Quality workmanship",
      "On-time project delivery",
    ],
    process: [
      "Site preparation",
      "Material procurement",
      "Construction execution",
      "Quality inspections",
      "Safety compliance checks",
      "Project handover",
    ],
  },
  "commissioning-services": {
    title: "Commissioning Services",
    icon: CheckCircleIcon,
    description:
      "Complete commissioning and completion services to ensure all systems operate as designed. We provide comprehensive testing and handover support.",
    fullDescription:
      "Our commissioning services ensure that all systems and equipment are properly tested, verified, and ready for operation. We provide comprehensive support throughout the commissioning process.",
    features: [
      "System testing",
      "Performance verification",
      "Operator training",
      "Documentation handover",
      "Pre-commissioning checks",
      "Performance optimization",
      "Troubleshooting support",
    ],
    benefits: [
      "Ensures system reliability",
      "Reduces operational issues",
      "Trained operators",
      "Complete documentation",
      "Smooth project handover",
    ],
    process: [
      "Pre-commissioning planning",
      "System checks and tests",
      "Performance verification",
      "Operator training",
      "Documentation preparation",
      "Final handover",
    ],
  },
  "procurement-services": {
    title: "Procurement Services",
    icon: Truck,
    description:
      "Strategic procurement and supply chain management to ensure timely delivery of quality materials and equipment at competitive prices.",
    fullDescription:
      "We provide comprehensive procurement services including vendor selection, quality assurance, and logistics management to ensure timely delivery of materials and equipment.",
    features: [
      "Vendor selection",
      "Quality assurance",
      "Logistics management",
      "Cost optimization",
      "Contract negotiation",
      "Supplier management",
      "Inventory control",
    ],
    benefits: [
      "Competitive pricing",
      "Quality materials",
      "Timely delivery",
      "Reduced procurement costs",
      "Reliable suppliers",
    ],
    process: [
      "Requirements definition",
      "Vendor evaluation",
      "Quotation analysis",
      "Contract negotiation",
      "Order placement",
      "Delivery coordination",
      "Quality inspection",
    ],
  },
  "maintenance-services": {
    title: "Maintenance Services",
    icon: Cog,
    description:
      "Operation and maintenance support to keep your facilities running efficiently. We provide preventive and corrective maintenance services.",
    fullDescription:
      "Our maintenance services keep your facilities operating at peak efficiency. We provide both preventive maintenance to avoid problems and corrective maintenance to address issues quickly.",
    features: [
      "Preventive maintenance",
      "Corrective maintenance",
      "Equipment monitoring",
      "Spare parts management",
      "24/7 emergency support",
      "Maintenance planning",
      "Performance optimization",
    ],
    benefits: [
      "Reduced downtime",
      "Extended equipment life",
      "Lower maintenance costs",
      "Improved reliability",
      "Emergency support available",
    ],
    process: [
      "Maintenance planning",
      "Regular inspections",
      "Preventive maintenance",
      "Issue identification",
      "Corrective actions",
      "Performance monitoring",
      "Continuous improvement",
    ],
  },
}

type ServiceKey = keyof typeof servicesData

export default function ServiceDetailPage({ params }: { params: { id: string } }) {
  const service = servicesData[params.id as ServiceKey]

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

  const Icon = service.icon

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title={service.title}
        subtitle="Detailed service information and capabilities"
        backgroundImage="/industrial-processing-facility-construction.jpg"
      />

      {/* Breadcrumb */}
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

      {/* Service Overview */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-start gap-4 mb-6">
                <Icon className="text-primary flex-shrink-0" size={40} />
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold mb-4">{service.title}</h1>
                  <p className="text-lg text-foreground/80">{service.fullDescription}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24 bg-muted-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.features.map((feature, index) => (
              <div key={index} className="flex items-start gap-4 p-6 bg-background rounded-lg border border-border">
                <CheckCircle className="text-primary flex-shrink-0 mt-1" size={24} />
                <span className="text-foreground">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12">Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.benefits.map((benefit, index) => (
              <div key={index} className="p-6 bg-muted-light rounded-lg border border-border">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <p className="text-foreground">{benefit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 md:py-24 bg-muted-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12">Our Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.process.map((step, index) => (
              <div key={index} className="relative">
                <div className="p-6 bg-background rounded-lg border border-border">
                  <div className="text-3xl font-bold text-primary mb-3">{String(index + 1).padStart(2, "0")}</div>
                  <p className="text-foreground font-medium">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Contact us today to discuss how our {service.title.toLowerCase()} can benefit your project.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  )
}
