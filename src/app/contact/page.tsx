import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Schedule a consultation with SocialSect. Tell us about your project and we will respond within one business day.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title="Let's discuss your growth objectives"
        description="Share your project details and we will provide an honest assessment of how we can help. No pitch deck. No pressure."
      />

      <section className="bg-surface border-b border-gray">
        <div className="container-editorial section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
            <div className="space-y-10">
              <Reveal>
                <div>
                  <h3 className="label-caps mb-4">What to Expect</h3>
                  <ul className="space-y-4">
                    {[
                      "Response within one business day",
                      "30-minute discovery call at your convenience",
                      "Honest assessment of fit and opportunity",
                      "Detailed proposal if we are aligned",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3 text-body-sm text-gray-dark">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div>
                  <h3 className="label-caps mb-4">Direct Contact</h3>
                  <p className="text-body-sm text-gray-dark mb-2">
                    <a href="mailto:hello@socialsect.com" className="hover:text-primary transition-colors">
                      hello@socialsect.com
                    </a>
                  </p>
                  <p className="text-body-sm text-gray-dark">
                    <a href="tel:+15551234567" className="hover:text-primary transition-colors">
                      +1 (555) 123-4567
                    </a>
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div>
                  <h3 className="label-caps mb-4">Office</h3>
                  <p className="text-body-sm text-gray-dark leading-relaxed">
                    SocialSect<br />
                    350 Fifth Avenue, Suite 4200<br />
                    New York, NY 10118
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
