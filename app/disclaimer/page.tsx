import HeroSection from "@/components/hero-section"

export default function DisclaimerPage() {
  return (
    <>
      <HeroSection
        title="Disclaimer"
        subtitle="Important legal information"
        backgroundImage="/industrial-engineering-facility-oil-gas.jpg"
      />

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold mb-4">Disclaimer</h2>
            <p className="text-foreground/80 mb-6">
              The information provided on this website is for general informational purposes only. While we strive to
              keep the information accurate and up-to-date, we make no representations or warranties of any kind,
              express or implied, about the completeness, accuracy, reliability, or availability of the information.
            </p>

            <h3 className="text-xl font-bold mb-3 mt-8">Limitation of Liability</h3>
            <p className="text-foreground/80 mb-6">
              In no event shall Ipets Engineering Limited be liable for any indirect, incidental, special,
              consequential, or punitive damages resulting from your use of or inability to use the website or services.
            </p>

            <h3 className="text-xl font-bold mb-3 mt-8">External Links</h3>
            <p className="text-foreground/80 mb-6">
              This website may contain links to external websites. We are not responsible for the content, accuracy, or
              practices of these external sites. Your use of external websites is at your own risk and subject to their
              terms and conditions.
            </p>

            <h3 className="text-xl font-bold mb-3 mt-8">Changes to Disclaimer</h3>
            <p className="text-foreground/80">
              We reserve the right to modify this disclaimer at any time. Your continued use of the website following
              any changes constitutes your acceptance of the new disclaimer.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
