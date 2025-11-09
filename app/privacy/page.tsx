import HeroSection from "@/components/hero-section"

export default function PrivacyPage() {
  return (
    <>
      <HeroSection
        title="Privacy Policy"
        subtitle="How we protect your information"
        backgroundImage="/industrial-engineering-facility-oil-gas.jpg"
      />

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold mb-4">Privacy Policy</h2>
            <p className="text-foreground/80 mb-6">
              Ipets Engineering Limited is committed to protecting your privacy. This Privacy Policy explains how we
              collect, use, and protect your personal information.
            </p>

            <h3 className="text-xl font-bold mb-3 mt-8">Information We Collect</h3>
            <p className="text-foreground/80 mb-6">
              We collect information you provide directly to us, such as when you contact us through our website or
              request our services. This may include your name, email address, phone number, and company information.
            </p>

            <h3 className="text-xl font-bold mb-3 mt-8">How We Use Your Information</h3>
            <p className="text-foreground/80 mb-6">
              We use the information we collect to respond to your inquiries, provide our services, and improve our
              website and services. We do not share your information with third parties without your consent.
            </p>

            <h3 className="text-xl font-bold mb-3 mt-8">Data Security</h3>
            <p className="text-foreground/80 mb-6">
              We implement appropriate technical and organizational measures to protect your personal information
              against unauthorized access, alteration, disclosure, or destruction.
            </p>

            <h3 className="text-xl font-bold mb-3 mt-8">Contact Us</h3>
            <p className="text-foreground/80">
              If you have any questions about this Privacy Policy, please contact us at info@ipetsengineering.com.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
