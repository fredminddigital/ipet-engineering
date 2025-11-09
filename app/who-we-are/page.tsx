import Image from "next/image"
import HeroSection from "@/components/hero-section"
import { CheckCircle } from "lucide-react"

export default function WhoWeArePage() {
  const values = [
    {
      title: "Excellence",
      description: "Commitment to delivering the highest quality engineering solutions",
    },
    {
      title: "Safety",
      description: "Zero-tolerance approach to safety in all operations",
    },
    {
      title: "Integrity",
      description: "Honest and ethical business practices in all dealings",
    },
    {
      title: "Innovation",
      description: "Continuous improvement and adoption of new technologies",
    },
    {
      title: "Reliability",
      description: "Dependable delivery of projects on time and within budget",
    },
    {
      title: "Sustainability",
      description: "Environmental responsibility in all our operations",
    },
  ]

  const team = [
    {
      role: "Executive Leadership",
      description: "Experienced management team with 20+ years in the industry",
    },
    {
      role: "Engineering Team",
      description: "Highly qualified engineers with expertise across all disciplines",
    },
    {
      role: "Project Managers",
      description: "Certified professionals managing complex projects",
    },
    {
      role: "Technical Support",
      description: "Skilled technicians ensuring quality execution",
    },
  ]

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="Who We Are"
        subtitle="Leading engineering solutions provider with decades of industry expertise"
        backgroundImage="/industrial-engineering-facility-oil-gas.jpg"
      />

      {/* About Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-lg text-foreground/80 mb-4 leading-relaxed">
                Ipets Engineering Limited was founded with a vision to provide world-class engineering solutions to the
                oil & gas, construction, and industrial sectors. Over the years, we have grown to become a trusted
                partner for major projects across Nigeria and beyond.
              </p>
              <p className="text-lg text-foreground/80 mb-4 leading-relaxed">
                Our team of experienced professionals brings together expertise in engineering design, project
                management, construction, and commissioning. We are committed to delivering projects that exceed client
                expectations while maintaining the highest standards of safety and quality.
              </p>
              <p className="text-lg text-foreground/80 leading-relaxed">
                With a track record of successful project delivery and satisfied clients, we continue to innovate and
                expand our capabilities to meet the evolving needs of the industry.
              </p>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src="/industrial-engineering-facility-oil-gas.jpg"
                alt="Ipets Engineering Team"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 md:py-24 bg-muted-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-background p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 text-primary">Our Mission</h3>
              <p className="text-foreground/80 leading-relaxed">
                To deliver innovative, reliable, and sustainable engineering solutions that create value for our
                clients, employees, and communities. We strive to be the preferred partner for complex engineering
                projects by combining technical excellence with operational efficiency.
              </p>
            </div>
            <div className="bg-background p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 text-primary">Our Vision</h3>
              <p className="text-foreground/80 leading-relaxed">
                To be recognized globally as a leader in engineering excellence, known for our commitment to quality,
                safety, and innovation. We aim to contribute to the sustainable development of the industries we serve
                while maintaining the highest ethical standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              These principles guide everything we do and define our commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="p-6 bg-muted-light rounded-lg border border-border hover:border-primary transition-colors"
              >
                <div className="flex items-start gap-4">
                  <CheckCircle className="text-primary flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="text-lg font-bold mb-2">{value.title}</h3>
                    <p className="text-foreground/70">{value.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-muted-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Team</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Experienced professionals dedicated to delivering excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-background p-8 rounded-lg border border-border">
                <h3 className="text-xl font-bold mb-3 text-primary">{member.role}</h3>
                <p className="text-foreground/80">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Certifications & Standards</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              We maintain the highest industry standards and certifications
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {["ISO 9001:2015 QMS", "ISO 14001:2015 EMS", "OHSAS 18001:2007", "API Certified"].map((cert, index) => (
              <div key={index} className="p-6 bg-muted-light rounded-lg text-center border border-border">
                <p className="font-semibold text-foreground">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
