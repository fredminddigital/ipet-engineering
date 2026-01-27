import Link from "next/link"
import Image from "next/image"
import { Mail, Linkedin, Facebook, Instagram } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-background mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary flex items-center justify-center bg-white flex-shrink-0">
                <Image
                  src="/ipets-logo.jpeg"
                  alt="Ipets Engineering Limited Logo"
                  width={56}
                  height={56}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-bold text-lg">Ipets Engineering</span>
            </Link>
            <p className="text-sm text-gray-300 mb-4">
             e offering excellent customer satisfaction and 
competitive services. IPETS is known  for  safe and quality delivery in the 
areas of engineering, project management, procurement, installation and 
commissioning with strong partnership and support of major original 
equipment manufacturer (OEM). Our valued customers are the oil & gas,  
petrochemical, power and construction sectors
            </p>
            <a
              href="mailto:info@ipets-enginering.com"
              className="text-accent hover:text-primary transition-colors text-sm"
            >
              info@ipetsengineering.com
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/who-we-are" className="hover:text-accent transition-colors">
                  Who We Are
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-accent transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-accent transition-colors">
                  Projects
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services" className="hover:text-accent transition-colors">
                  Engineering Services
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-accent transition-colors">
                  Project Management
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-accent transition-colors">
                  Construction
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-accent transition-colors">
                  Maintenance
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com/company/ipetsengineeringlimited"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://facebook.com/ipetsengineeringltd"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com/ipetsengineeringlimited"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a href="mailto:info@ipets-enginering.com" className="hover:text-accent transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {currentYear} Ipets Engineering Limited. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-accent transition-colors">
              Privacy Policy
            </Link>
            <Link href="/disclaimer" className="hover:text-accent transition-colors">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
