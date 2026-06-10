import Link from "next/link";
import { services } from "@/lib/data/services";
import { industries } from "@/lib/data/industries";
import { Logo } from "@/components/layout/Logo";
import { ContactForm } from "@/components/forms/ContactForm";

const footerLinks = {
  company: [
    { href: "/about-us", label: "About Us" },
    { href: "/about-company", label: "About the Company" },
    { href: "/portfolio", label: "Work" },
    { href: "/blog", label: "Insights" },
    { href: "/contact", label: "Contact" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="container-editorial section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="lg:col-span-1">
            <Logo className="h-10" />
            <p className="mt-4 text-body-sm text-gray leading-relaxed max-w-xs">
              Digital growth partner for businesses that build, grow, and scale through strategic digital systems.
            </p>
          </div>

          <div>
            <h3 className="label-caps text-gray mb-6">Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-body-sm text-gray hover:text-white transition-colors duration-200"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label-caps text-gray mb-6">Industries</h3>
            <ul className="space-y-3">
              {industries.slice(0, 8).map((industry) => (
                <li key={industry.slug}>
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="text-body-sm text-gray hover:text-white transition-colors duration-200"
                  >
                    {industry.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/industries"
                  className="text-body-sm text-primary hover:text-white transition-colors duration-200"
                >
                  View all industries →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="label-caps text-gray mb-6">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-sm text-gray hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-12 border-t border-white/10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div>
            <h3 className="label-caps text-gray mb-4">Get in Touch</h3>
            <p className="text-body-sm text-gray leading-relaxed max-w-md">
              Have a project in mind? Send us a message and we&apos;ll respond within one business day.
            </p>
            <p className="mt-6 text-body-sm text-gray">
              <a href="mailto:hello@gosocialsect.com" className="hover:text-white transition-colors">
                hello@gosocialsect.com
              </a>
            </p>
          </div>
          <ContactForm variant="footer" source="footer" />
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-body-sm text-gray">
            © {new Date().getFullYear()} SocialSect. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/contact" className="text-body-sm text-gray hover:text-white transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link href="/contact" className="text-body-sm text-gray hover:text-white transition-colors duration-200">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
