"use client"

import { useState } from "react"
import HeroSection from "@/components/hero-section"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react"

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  // Optional: still keep local state for better UX (clearing fields, success message)
  const handleSuccess = () => {
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "Info@ipets-engineering.com",
      link: "mailto:info@ipets-enginering.com ",
    },
    {
      icon: MapPin,
      title: "Address",
      value: " ⁠5 owodunni street off Toyin street ikeja Lagos",
      link: "https://www.google.com/maps/place/5+Owodunni+St,+Allen,+Lagos+101233,+Lagos/@6.5998613,3.347761,17z/data=!3m1!4b1!4m6!3m5!1s0x103b92306d8241f1:0x455724af4644b11f!8m2!3d6.599856!4d3.3503359!16s%2Fg%2F11fx0_jljg?entry=ttu&g_ep=EgoyMDI2MDEyMS4wIKXMDSoASAFQAw%3D%3D",
    },
    {
      icon: MapPin,
      title: "Address",
      value: "Plot 9/10 Oniru Chieftaincy  Estate Victoria Island Lagos",
      link: "https://www.google.com/maps/place/Four+Points+by+Sheraton+Lagos/@6.433655,3.4407243,17z/data=!4m10!3m9!1s0x103bf519368e6f1b:0x3a1eed0bbc0fd9c8!5m3!1s2026-02-03!4m1!1i2!8m2!3d6.4336497!4d3.4432992!16s%2Fm%2F0gmcp1k?entry=ttu&g_ep=EgoyMDI2MDEyMS4wIKXMDSoASAFQAw%3D%3D",
    },
    {
      icon: Clock,
      title: "Business Hours",
      value: "Monday – Friday: 8:00 AM – 5:00 PM",
      link: "#",
    },
  ]

  return (
    <>
      <HeroSection
        title="Contact Us"
        subtitle="We're here to help bring your engineering vision to life"
        backgroundImage="/industrial-engineering-facility-oil-gas.jpg"
      />

      {/* Contact Info Cards */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Get in Touch</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Reach out to us for inquiries, project discussions, or partnership opportunities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, i) => {
              const Icon = info.icon
              return (
                <a
                  key={i}
                  href={info.link}
                  target={info.link.startsWith("http") ? "_blank" : undefined}
                  rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group block p-8 bg-card rounded-2xl border border-border hover:border-primary hover:shadow-xl transition-all text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-5 group-hover:bg-primary transition-colors">
                    <Icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{info.title}</h3>
                  <p className="text-foreground/80 leading-relaxed break-words">{info.value}</p>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Form – LIVE WITH YOUR FORMSPREE ENDPOINT */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Send Us a Message</h2>
            <p className="text-lg text-foreground/70">
              Fill out the form below and our team will respond within 24 hours
            </p>
          </div>

          <div className="bg-background rounded-3xl shadow-xl border border-border overflow-hidden">
            {submitted ? (
              <div className="p-16 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                  <Send className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-3xl font-bold mb-3">Message Sent Successfully!</h3>
                <p className="text-foreground/70 text-lg">
                  Thank you for contacting us. We will get back to you very soon.
                </p>
              </div>
            ) : (
              <form
                action="https://formspree.io/f/meoylklg"
                method="POST"
                className="p-8 md:p-12 lg:p-16 space-y-8"
                onSubmit={handleSuccess} // shows success message
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full px-5 py-4 rounded-xl border border-border focus:border-primary focus:outline-none transition"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full px-5 py-4 rounded-xl border border-border focus:border-primary focus:outline-none transition"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      className="w-full px-5 py-4 rounded-xl border border-border focus:border-primary focus:outline-none transition"
                      placeholder="+234 803 530 2591"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Company</label>
                    <input
                      type="text"
                      name="company"
                      className="w-full px-5 py-4 rounded-xl border border-border focus:border-primary focus:outline-none transition"
                      placeholder="Your Company Ltd"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Subject *</label>
                  <select
                    name="subject"
                    required
                    className="w-full px-5 py-4 rounded-xl border border-border focus:border-primary focus:outline-none transition"
                  >
                    <option value="">Choose a subject</option>
                    <option value="Project Inquiry">Project Inquiry</option>
                    <option value="Engineering Services">Engineering Services</option>
                    <option value="Modular Fabrication">Modular Fabrication</option>
                    <option value="Maintenance">Maintenance & Operations</option>
                    <option value="Partnership">Partnership Opportunity</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Message *</label>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    className="w-full px-5 py-4 rounded-xl border border-border focus:border-primary focus:outline-none transition resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <div className="text-center">
                  <Button
                    type="submit"
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-white font-bold px-12 py-7 text-lg rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all"
                  >
                    Send Message
                    <Send className="ml-3 w-5 h-5" />
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Location</h2>
          <div className="w-full h-96 md:h-[600px] rounded-2xl overflow-hidden shadow-2xl border border-border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.693573947149!2d3.535276614766964!3d6.432527995342346!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bf4c4f3e3b4b7%3A0x8f8e8f8e8f8e8f8e!2sOsapa%20London!5e0!3m2!1sen!2sng!4v1680000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="IPETS Engineering Location"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </div>
      </section>
    </>
  )
}
