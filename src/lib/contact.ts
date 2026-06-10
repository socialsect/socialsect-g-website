import type { ContactFormId } from "@/lib/contact-forms";

export interface ContactSubmission {
  source: ContactFormId;
  name: string;
  email: string;
  message: string;
  company?: string;
  website?: string;
  industry?: string;
  service?: string;
  budget?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseContactSubmission(body: unknown): ContactSubmission | null {
  if (!body || typeof body !== "object") return null;

  const data = body as Record<string, unknown>;
  const source = data.source;
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";

  if (source !== "contact-page" && source !== "footer") return null;
  if (!name || !email || !message) return null;
  if (!EMAIL_RE.test(email)) return null;

  const submission: ContactSubmission = { source, name, email, message };

  const optionalFields = ["company", "website", "industry", "service", "budget"] as const;
  for (const field of optionalFields) {
    const value = data[field];
    if (typeof value === "string" && value.trim()) {
      submission[field] = value.trim();
    }
  }

  if (source === "contact-page") {
    if (!submission.company || !submission.industry || !submission.service || !submission.budget) {
      return null;
    }
  }

  return submission;
}

export function formatContactEmail(submission: ContactSubmission): {
  subject: string;
  text: string;
  html: string;
} {
  const sourceLabel =
    submission.source === "contact-page" ? "Contact Page" : "Footer";

  const lines: [string, string | undefined][] = [
    ["Source", sourceLabel],
    ["Name", submission.name],
    ["Email", submission.email],
    ["Company", submission.company],
    ["Website", submission.website],
    ["Industry", submission.industry],
    ["Service", submission.service],
    ["Budget", submission.budget],
    ["Message", submission.message],
  ];

  const text = lines
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");

  const html = lines
    .filter(([, value]) => value)
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px 8px 0;font-weight:600;vertical-align:top;">${label}</td><td style="padding:8px 0;">${escapeHtml(value!)}</td></tr>`
    )
    .join("");

  return {
    subject: `New inquiry from ${submission.name} (${sourceLabel})`,
    text,
    html: `<table style="border-collapse:collapse;font-family:sans-serif;font-size:14px;line-height:1.5;">${html}</table>`,
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
