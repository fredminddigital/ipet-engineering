"use client"

import type React from "react"

import { useState } from "react"
import HeroSection from "@/components/hero-section"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the form data to your backend
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        subject: "",
        message: "",
      })
    }, 3000)
  }

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "info@ipetsengineering.com",
      link: "mailto:info@ipetsengineering.com",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+234 (0) 1 234 5678",
      link: "tel:+2341234567",
    },
    {
      icon: MapPin,
      title: "Address",
      value: "Lagos, Nigeria",
      link: "#",
    },
    {
      icon: Clock,
      title: "Business Hours",
      value: "Mon - Fri: 9:00 AM - 5:00 PM",
      link: "#",
    },
  ]

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="Contact Us"
        subtitle="Get in touch with our team to discuss your project needs"
        backgroundImage="/industrial-engineering-facility-oil-gas.jpg"
      />

      {/* Contact Information */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <a
                  key={index}
                  href={info.link}
                  className="p-6 bg-muted-light rounded-lg border border-border hover:border-primary transition-colors text-center"
                >
                  <Icon className="text-primary mx-auto mb-4" size={32} />
                  <h3 className="text-lg font-bold mb-2">{info.title}</h3>
                  <p className="text-foreground/70">{info.value}</p>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 md:py-24 bg-muted-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Send us a Message</h2>
            <p className="text-lg text-foreground/70">
              Fill out the form below and we'll get back to you as soon as possible
            </p>
          </div>

          <div className="bg-background p-8 md:p-12 rounded-lg border border-border">
            {submitted ? (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
                <p className="text-foreground/70">We've received your message and will be in touch shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                      placeholder="+234 (0) 1 234 5678"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                      placeholder="Your company"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="">Select a subject</option>
                    <option value="project-inquiry">Project Inquiry</option>
                    <option value="engineering-services">Engineering Services</option>
                    <option value="project-management">Project Management</option>
                    <option value="construction">Construction & Installation</option>
                    <option value="maintenance">Maintenance Services</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <div className="flex items-center gap-4">
                  <Button type="submit" size="lg" className="bg-primary hover:bg-primary-dark text-white">
                    Send Message
                  </Button>
                  <p className="text-sm text-foreground/60">* Required fields</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Find Us</h2>
          <div className="w-full h-96 bg-muted-light rounded-lg border border-border flex items-center justify-center">
            <p className="text-foreground/60">Map integration coming soon</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-muted-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Frequently Asked Questions</h2>

          <div className="space-y-6">
            {[
              {
                question: "What services does Ipets Engineering provide?",
                answer:
                  "We provide comprehensive engineering services including design, project management, construction, installation, commissioning, procurement, and maintenance services across oil & gas, construction, and industrial sectors.",
              },
              {
                question: "How long does a typical project take?",
                answer:
                  "Project duration varies depending on scope and complexity. We work with clients to develop realistic timelines and maintain regular communication throughout the project lifecycle.",
              },
              {
                question: "Do you provide maintenance services?",
                answer:
                  "Yes, we offer comprehensive operation and maintenance services to keep your facilities running efficiently. We provide both preventive and corrective maintenance.",
              },
              {
                question: "What industries do you serve?",
                answer:
                  "We serve oil & gas, power generation, manufacturing, infrastructure, water & utilities, and environmental sectors with specialized expertise in each.",
              },
            ].map((faq, index) => (
              <div key={index} className="bg-background p-6 rounded-lg border border-border">
                <h3 className="text-lg font-bold mb-3 text-primary">{faq.question}</h3>
                <p className="text-foreground/80">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
