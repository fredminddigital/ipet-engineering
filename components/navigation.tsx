"use client"


import Link from "next/link"
import { useState } from "react"
import { Menu, X, ChevronDown } from "lucide-react"
import Image from "next/image"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const mobileItemClasses =
    "w-full text-left px-4 py-2 text-sm font-medium text-foreground hover:bg-muted-light rounded transition-colors flex items-center justify-between"

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Who We Are", href: "/who-we-are" },
    { label: "Our Services", href: "/services" },
    // {
    //   label: "Our Services",
    //   href: "/services",
    //   submenu: [
    //     { label: "Engineering Services", href: "/services/engineering-services" },
    //     { label: "Project Management", href: "/services/project-management" },
    //     { label: "Construction & Installation", href: "/services/construction-installation" },
    //     { label: "Commissioning Services", href: "/services/commissioning-services" },
    //     { label: "Procurement Services", href: "/services/procurement-services" },
    //     { label: "Maintenance Services", href: "/services/maintenance-services" },
    //   ],
    // },
    {
      label: "Projects",
      href: "/projects",
      submenu: [
        { label: "All Projects", href: "/projects" },
        { label: "Oil & Gas", href: "/projects?category=oil-gas" },
        { label: "Power Generation", href: "/projects?category=power" },
        { label: "Infrastructure", href: "/projects?category=infrastructure" },
      ],
    },
    { label: "Contact Us", href: "/contact" },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary flex items-center justify-center bg-white flex-shrink-0">
              <Image
                src="/ipets-logo.jpeg"
                alt="Ipets Engineering Limited Logo"
                width={48}
                height={48}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-bold text-lg hidden sm:inline text-foreground">Ipets Engineering</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <div key={item.href} className="relative group">
                <Link
                  href={item.href}
                  className="text-sm font-medium text-foreground hover:text-primary transition-colors flex items-center gap-1"
                >
                  {item.label}
                  {item.submenu && <ChevronDown size={16} />}
                </Link>

                {item.submenu && (
                  <div className="absolute left-0 mt-0 w-48 bg-background border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    {item.submenu.map((subitem) => (
                      <Link
                        key={subitem.href}
                        href={subitem.href}
                        className="block px-4 py-2 text-sm text-foreground hover:bg-muted-light hover:text-primary transition-colors first:rounded-t-lg last:rounded-b-lg"
                      >
                        {subitem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {navItems.map((item) => (
              <div key={item.href}>
                {!item.submenu ? (
                  <Link
                    href={item.href}
                    className={mobileItemClasses}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <>
                    <div className="flex items-stretch gap-2">
                      <Link
                        href={item.href}
                        className={`${mobileItemClasses} flex-1`}
                        onClick={() => setIsOpen(false)}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(openDropdown === item.href ? null : item.href)}
                        className="px-3 py-2 text-foreground hover:bg-muted-light rounded transition-colors"
                        aria-expanded={openDropdown === item.href}
                        aria-label={`Toggle ${item.label} menu`}
                      >
                        <ChevronDown
                          size={16}
                          className={`transform transition-transform ${openDropdown === item.href ? "rotate-180" : ""}`}
                        />
                      </button>
                    </div>

                    {openDropdown === item.href && (
                      <div className="bg-muted-light rounded">
                        {item.submenu.map((subitem) => (
                          <Link
                            key={subitem.href}
                            href={subitem.href}
                            className="block px-8 py-2 text-sm text-foreground hover:text-primary transition-colors"
                            onClick={() => setIsOpen(false)}
                          >
                            {subitem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
