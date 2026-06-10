"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { services } from "@/lib/data/services";
import { industries } from "@/lib/data/industries";
import type { ContactFormId } from "@/lib/contact-forms";
import { cn } from "@/lib/utils";

const budgetOptions = [
  "Under $10,000",
  "$10,000 – $25,000",
  "$25,000 – $50,000",
  "$50,000 – $100,000",
  "$100,000+",
];

interface ContactFormProps {
  variant?: "full" | "footer";
  source?: ContactFormId;
}

export function ContactForm({ variant = "full", source }: ContactFormProps) {
  const formSource: ContactFormId = source ?? (variant === "footer" ? "footer" : "contact-page");
  const isFooter = variant === "footer";

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    payload.source = formSource;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(typeof data.error === "string" ? data.error : "Something went wrong. Please try again.");
        return;
      }

      setSubmitted(true);
    } catch {
      setError("Unable to send your message. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    if (isFooter) {
      return (
        <div className="rounded border border-white/20 bg-white/5 p-6">
          <p className="text-body-sm text-white">
            Thank you — we&apos;ll get back to you within one business day.
          </p>
        </div>
      );
    }

    return (
      <div className="editorial-border bg-white p-10 md:p-16 text-center">
        <h3 className="headline-display text-display-sm mb-4">Thank you for reaching out.</h3>
        <p className="prose-editorial text-body-lg max-w-prose mx-auto">
          We have received your inquiry and will respond within one business day. In the meantime, explore our work to see what we have built for businesses like yours.
        </p>
        <Button href="/portfolio" className="mt-8">
          View Our Work
        </Button>
      </div>
    );
  }

  const inputClass = isFooter
    ? "w-full px-4 py-3 border border-white/20 rounded bg-white/5 text-white text-body-sm placeholder:text-gray focus:border-primary focus:outline-none transition-colors duration-200"
    : "w-full px-4 py-3 border border-gray rounded bg-white text-charcoal text-body-md focus:border-primary focus:outline-none transition-colors duration-200";

  const labelClass = isFooter
    ? "block text-body-sm font-medium text-gray mb-2"
    : "block text-body-sm font-medium text-charcoal mb-2";

  const selectClass = cn(
    inputClass,
    isFooter && "[color-scheme:dark]"
  );

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        isFooter ? "space-y-4" : "editorial-border bg-white p-8 md:p-12"
      )}
    >
      {isFooter ? (
        <div className="space-y-4">
          <div>
            <label htmlFor={`${formSource}-name`} className={labelClass}>
              Name <span className="text-primary">*</span>
            </label>
            <input
              type="text"
              id={`${formSource}-name`}
              name="name"
              required
              disabled={submitting}
              className={inputClass}
              placeholder="Your full name"
            />
          </div>

          <div>
            <label htmlFor={`${formSource}-email`} className={labelClass}>
              Email <span className="text-primary">*</span>
            </label>
            <input
              type="email"
              id={`${formSource}-email`}
              name="email"
              required
              disabled={submitting}
              className={inputClass}
              placeholder="you@company.com"
            />
          </div>

          <div>
            <label htmlFor={`${formSource}-message`} className={labelClass}>
              Message <span className="text-primary">*</span>
            </label>
            <textarea
              id={`${formSource}-message`}
              name="message"
              required
              rows={3}
              disabled={submitting}
              className={cn(inputClass, "resize-y")}
              placeholder="How can we help?"
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor={`${formSource}-name`} className={labelClass}>
              Name <span className="text-primary">*</span>
            </label>
            <input
              type="text"
              id={`${formSource}-name`}
              name="name"
              required
              disabled={submitting}
              className={inputClass}
              placeholder="Your full name"
            />
          </div>

          <div>
            <label htmlFor={`${formSource}-company`} className={labelClass}>
              Company <span className="text-primary">*</span>
            </label>
            <input
              type="text"
              id={`${formSource}-company`}
              name="company"
              required
              disabled={submitting}
              className={inputClass}
              placeholder="Company name"
            />
          </div>

          <div>
            <label htmlFor={`${formSource}-email`} className={labelClass}>
              Email <span className="text-primary">*</span>
            </label>
            <input
              type="email"
              id={`${formSource}-email`}
              name="email"
              required
              disabled={submitting}
              className={inputClass}
              placeholder="you@company.com"
            />
          </div>

          <div>
            <label htmlFor={`${formSource}-website`} className={labelClass}>
              Website
            </label>
            <input
              type="url"
              id={`${formSource}-website`}
              name="website"
              disabled={submitting}
              className={inputClass}
              placeholder="https://"
            />
          </div>

          <div>
            <label htmlFor={`${formSource}-industry`} className={labelClass}>
              Industry <span className="text-primary">*</span>
            </label>
            <select
              id={`${formSource}-industry`}
              name="industry"
              required
              disabled={submitting}
              className={selectClass}
              defaultValue=""
            >
              <option value="" disabled>Select your industry</option>
              {industries.map((ind) => (
                <option key={ind.slug} value={ind.title}>{ind.title}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`${formSource}-service`} className={labelClass}>
              Service Required <span className="text-primary">*</span>
            </label>
            <select
              id={`${formSource}-service`}
              name="service"
              required
              disabled={submitting}
              className={selectClass}
              defaultValue=""
            >
              <option value="" disabled>Select a service</option>
              {services.map((svc) => (
                <option key={svc.slug} value={svc.title}>{svc.title}</option>
              ))}
              <option value="Multiple Services">Multiple Services</option>
              <option value="Not Sure Yet">Not Sure Yet</option>
            </select>
          </div>

          <div>
            <label htmlFor={`${formSource}-budget`} className={labelClass}>
              Budget <span className="text-primary">*</span>
            </label>
            <select
              id={`${formSource}-budget`}
              name="budget"
              required
              disabled={submitting}
              className={selectClass}
              defaultValue=""
            >
              <option value="" disabled>Select budget range</option>
              {budgetOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor={`${formSource}-message`} className={labelClass}>
              Message <span className="text-primary">*</span>
            </label>
            <textarea
              id={`${formSource}-message`}
              name="message"
              required
              rows={5}
              disabled={submitting}
              className={cn(inputClass, "resize-y")}
              placeholder="Tell us about your project, goals, and timeline."
            />
          </div>
        </div>
      )}

      {error && (
        <p className={cn("text-body-sm", isFooter ? "text-red-300" : "text-red-600", !isFooter && "mt-6")}>
          {error}
        </p>
      )}

      <div className={cn(isFooter ? "pt-2" : "mt-8")}>
        <Button type="submit" size={isFooter ? "md" : "lg"} variant={isFooter ? "primary" : "primary"} disabled={submitting}>
          {submitting ? "Sending..." : isFooter ? "Send Message" : "Submit Inquiry"}
        </Button>
        {!isFooter && (
          <p className="mt-4 text-body-sm text-gray-dark">
            We respond to all inquiries within one business day.
          </p>
        )}
      </div>
    </form>
  );
}
