"use client"
import Image from "next/image"
import HeroSection from "@/components/hero-section"
import { CheckCircle, Quote, X, ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"

export default function WhoWeArePage() {
const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const values = [
    { title: "Excellence", description: "Commitment to delivering the highest quality engineering solutions" },
    { title: "Safety", description: "Zero-tolerance approach to safety in all operations" },
    { title: "Integrity", description: "Honest and ethical business practices in all dealings" },
    { title: "Innovation", description: "Continuous improvement and adoption of new technologies" },
    { title: "Reliability", description: "Dependable delivery of projects on time and within budget" },
    { title: "Sustainability", description: "Environmental responsibility in all our operations" },
  ]

  // Leadership Team with real data
  const leadership = [
    {
      name: "Engr. Peter Amaliri",
      title: "Chief Executive Officer (CEO)",
      qualifications: "B.Chem, MSc, MNSE, COREN R67765",
      bio: "Peter is the visionary founder and CEO of IPETS Engineering. With a Bachelor’s in Chemical Engineering and a Master’s in Project Management, he brings over two decades of hands-on experience in oil & gas, modular fabrication, and energy processing facilities. A registered professional engineer and member of the Nigerian Society of Engineers, Peter leads the company with passion, technical excellence, and an unwavering commitment to client success.",
      image: "/img-1.JPG",
    },
    {
      name: "Amaliri Ijeoma Odochi",
      title: "Executive Director – Project Operations & Contracts",
      qualifications: "EMIMT, BTech Mathematics & Computer Science, PMP",
      bio: "Ijeoma co-founded IPETS and oversees all project delivery, contract negotiation, and administration. With more than 15 years in project management and cost control across Brass LNG, Addax Petroleum, and Topline Ltd, she applies PMI best practices to ensure projects are delivered on time and within budget. She is an active member of PMI and a seasoned leader in complex energy projects.",
      image: "/img-2.JPG",
    },
    {
      name: "Stephen L. Jackson",
      title: "Executive Director – International Operations & Strategy",
      qualifications: "BS Mechanical Engineering (Texas A&M), Registered Engineer (West Africa, EAC, South Africa)",
      bio: "Stephen brings 25+ years of global engineering and energy leadership from the USA, West Africa, East Africa, Southern Africa, and Southeast Asia. He has successfully delivered multi-billion-dollar EPICOM projects, commissioned gas plants serving over 200 million people, and built strategic partnerships that uplift local communities. Passionate about operational excellence and emerging markets.",
      image: "/img-3.png",
    },
  ]
  const certificates = [
    "/cert-1.png",
    "/cert-2.png",
    "/cert-3.png",
    "/cert-4.png",
    "/cert-5.png",
    "/cert-6.png",
    // Add more as needed
  ]
  const openModal = () => {
    setCurrentIndex(0)
    setIsModalOpen(true)
  }

  const closeModal = () => setIsModalOpen(false)

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % certificates.length)
  }

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + certificates.length) % certificates.length)
  }

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="Who We Are"
        subtitle="Leading engineering solutions provider with decades of industry expertise"
        backgroundImage="/industrial-engineering-facility-oil-gas.jpg"
      />

      {/* CEO Message */}
    {/* CEO Message */}
<section className="py-16 md:py-24 bg-primary text-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
      {/* CEO Photo */}
      <div className="lg:col-span-1 text-center lg:text-left">
        <div className="relative aspect-square w-80 mx-auto lg:mx-0 rounded-full overflow-hidden border-8 border-white/20 shadow-2xl">
          <Image
            src="/img-1.JPG"
            alt="Engr. Peter Amaliri – CEO"
            fill
            className="object-cover"
          />
        </div>
        <p className="mt-6 text-xl font-semibold">Engr. Peter Amaliri</p>
        <p className="opacity-90">Chief Executive Officer</p>
      </div>

      {/* Message Content */}
      <div className="lg:col-span-2">
        <Quote className="w-14 h-14 opacity-40 mb-6" />
        <h2 className="text-3xl md:text-4xl font-bold mb-8">Message from the CEO</h2>

        <div className="space-y-5 text-lg leading-relaxed opacity-95">
          <p>
            IPETS Engineering creates modern solutions that generate value for the oil and gas industry globally.
          </p>
          <p>
            We are a fast-rising engineering and project management firm with wide-ranging experience in multi-disciplinary engineering, technical, and business projects.
          </p>
          <p>
            Our in-house capacity creates maximum customer value through fit-for-purpose design solutions, reduced CAPEX, reliable project execution, and industry-leading product performance.
          </p>
          <p>
            We have built a reputation for outstanding client service, integrity, and reliability. We are proud to give our clients the advantage of our leading-edge efficient and smart services.
          </p>
          <p className="font-semibold text-xl mt-8">
            Together, we are built to deliver excellence — from concept to commissioning and beyond.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Our Story */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-lg text-foreground/80 mb-4 leading-relaxed">
                Ipets Engineering Limited was founded with a vision to provide world-class engineering solutions to the oil & gas, construction, and industrial sectors across Africa and beyond.
              </p>
              <p className="text-lg text-foreground/80 mb-4 leading-relaxed">
                From modular fabrication and gas processing plants to full EPICOM project delivery, we combine deep technical expertise with a hands-on, client-first approach. Owned and led by senior management with decades of global experience, IPETS is built on integrity, innovation, and an unrelenting focus on safety and quality.
              </p>
              <p className="text-lg text-foreground/80 leading-relaxed">
                Today, we are proud partners to major operators and continue to expand our capabilities in energy processing, modular solutions, field services, and sustainable engineering practices.
              </p>
            </div>
            <div className="relative h-96 rounded-xl overflow-hidden shadow-2xl">
              <Image
                src="/industrial-engineering-facility-oil-gas.jpg"
                alt="IPETS Engineering Facility"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="bg-background p-10 rounded-2xl shadow-lg border border-border">
              <h3 className="text-2xl font-bold mb-5 text-primary">Our Mission</h3>
              <p className="text-foreground/80 leading-relaxed">
              To  offer safe and integrated  engineering and technical services in 
project management, maintenance,  turnaround, electrical, mechanical 
civil, instrumentation, controls and facility upgrade to our  esteemed 
customers in the oil & gas,  petrochemical, power and construction 
sectors. 
              </p>
            </div>
            <div className="bg-background p-10 rounded-2xl shadow-lg border border-border">
              <h3 className="text-2xl font-bold mb-5 text-primary">Our Vision</h3>
              <p className="text-foreground/80 leading-relaxed">
              To be the premier choice engineering and project services 
provider offering excellent customer satisfaction and 
competitive services safely.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
              These principles guide every decision and action at IPETS Engineering
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <div
                key={i}
                className="group p-8 bg-card rounded-xl border border-border hover:border-primary hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start gap-5">
                  <CheckCircle className="text-primary flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" size={28} />
                  <div>
                    <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                    <p className="text-foreground/70 leading-relaxed">{value.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Meet Our Leadership</h2>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
              Experienced, passionate, and committed to driving excellence in every project
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {leadership.map((person) => (
              <div
                key={person.name}
                className="group bg-background rounded-2xl overflow-hidden border border-border shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative h-96 overflow-hidden">
                  <Image
                    src={person.image}
                    alt={person.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-transparent to-black/70" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-2xl font-bold">{person.name}</h3>
                    <p className="text-lg opacity-90">{person.title}</p>
                  </div>
                </div>

                <div className="p-8">
                  <p className="text-sm font-medium text-primary mb-3">{person.qualifications}</p>
                  <p className="text-foreground/80 leading-relaxed">{person.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

  {/* Certifications Section – Single CTA */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-background to-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Certifications & Standards</h2>
          <p className="text-lg text-foreground/70 mb-10 max-w-3xl mx-auto">
            We are proud to maintain the highest international standards in quality, safety, and environmental management.
          </p>

          <button
            onClick={openModal}
            className="inline-flex items-center gap-3 bg-primary hover:bg-primary/90 text-white font-semibold text-lg px-10 py-5 rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            <span>View All Certificates</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </section>

         {/* Certificate Carousel Modal – FULLY FIXED */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4">
          <div className="relative w-full max-w-5xl">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 md:-right-12 text-white hover:text-gray-300 z-20 transition"
            >
              <X size={42} strokeWidth={2} />
            </button>

            {/* Certificate Image */}
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-3xl">
              <Image
                src={certificates[currentIndex]}
                alt={`Certificate ${currentIndex + 1}`}
                width={1200}
                height={1600}
                className="w-full h-auto max-h-[85vh] object-contain"
              />
            </div>

            {/* PREV Button */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                goPrev()
              }}
              className="absolute left-4 md:left-[-80px] top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-black rounded-full p-4 shadow-2xl transition z-10"
            >
              <ChevronLeft size={36} />
            </button>

            {/* NEXT Button */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                goNext()
              }}
              className="absolute right-4 md:right-[-80px] top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-black rounded-full p-4 shadow-2xl transition z-10"
            >
              <ChevronRight size={36} />
            </button>

            {/* Counter – FIXED: added missing closing brace */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/70 text-white px-5 py-2 rounded-full text-lg font-medium z-10">
              {currentIndex + 1} / {certificates.length}
            </div>
          </div>

          {/* Click outside the white box to close */}
          <div
            className="absolute inset-0 -z-10"
            onClick={closeModal}
          />
        </div>
      )}
    </>
  )
}
