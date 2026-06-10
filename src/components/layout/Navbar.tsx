"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";
import { MagneticNavLink } from "@/components/layout/MagneticNavLink";
import { NavDropdown } from "@/components/layout/NavDropdown";
import { industries } from "@/lib/data/industries";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Work" },
  { href: "/blog", label: "Insights" },
];

const industryItems = industries.map((industry) => ({
  href: `/industries/${industry.slug}`,
  label: industry.title,
}));

const aboutItems = [
  { href: "/about-us", label: "About Us" },
  { href: "/about-company", label: "About the Company" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray">
      <nav className="container-editorial flex items-center justify-between h-16 md:h-20" aria-label="Main navigation">
        <Logo priority className="h-8 md:h-9" />

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.slice(0, 1).map((link) => (
            <MagneticNavLink key={link.href} href={link.href}>
              {link.label}
            </MagneticNavLink>
          ))}

          <NavDropdown
            label="Industries"
            items={industryItems}
            viewAll={{ href: "/industries", label: "View all industries" }}
            columns={2}
            mobileOpen={mobileOpen}
            onMobileClose={closeMobile}
          />

          {navLinks.slice(1).map((link) => (
            <MagneticNavLink key={link.href} href={link.href}>
              {link.label}
            </MagneticNavLink>
          ))}

          <NavDropdown
            label="About"
            items={aboutItems}
            mobileOpen={mobileOpen}
            onMobileClose={closeMobile}
          />
        </div>

        <div className="hidden lg:block">
          <Button href="/contact" size="sm">
            Get in Touch
          </Button>
        </div>

        <button
          className="lg:hidden p-2 -mr-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          <div className="w-6 h-5 relative flex flex-col justify-between">
            <span className={cn("block h-px w-full bg-charcoal transition-all duration-300", mobileOpen && "rotate-45 translate-y-2")} />
            <span className={cn("block h-px w-full bg-charcoal transition-all duration-300", mobileOpen && "opacity-0")} />
            <span className={cn("block h-px w-full bg-charcoal transition-all duration-300", mobileOpen && "-rotate-45 -translate-y-2")} />
          </div>
        </button>
      </nav>

      <div
        className={cn(
          "lg:hidden overflow-hidden transition-all duration-300 ease-editorial border-t border-gray",
          mobileOpen ? "max-h-[80vh] overflow-y-auto" : "max-h-0"
        )}
      >
        <div className="container-editorial py-6 flex flex-col gap-2">
          <Link
            href="/services"
            className="text-body-md font-medium text-charcoal py-2"
            onClick={closeMobile}
          >
            Services
          </Link>

          <NavDropdown
            label="Industries"
            items={industryItems}
            viewAll={{ href: "/industries", label: "View all industries" }}
            mobileOpen={mobileOpen}
            onMobileClose={closeMobile}
          />

          {navLinks.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-body-md font-medium text-charcoal py-2"
              onClick={closeMobile}
            >
              {link.label}
            </Link>
          ))}

          <NavDropdown
            label="About"
            items={aboutItems}
            mobileOpen={mobileOpen}
            onMobileClose={closeMobile}
          />

          <div onClick={closeMobile}>
            <Button href="/contact" className="mt-4 w-full">
              Get in Touch
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
