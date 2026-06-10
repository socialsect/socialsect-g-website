/**
 * Registry of every contact form on the site.
 * Add an entry here whenever a new form is introduced.
 */
export const CONTACT_FORMS = [
  {
    id: "contact-page",
    label: "Contact page inquiry form",
    location: "/contact",
    component: "ContactForm",
    variant: "full",
  },
  {
    id: "footer",
    label: "Footer quick contact form",
    location: "Site-wide footer",
    component: "ContactForm",
    variant: "footer",
  },
] as const;

export type ContactFormId = (typeof CONTACT_FORMS)[number]["id"];

export const CONTACT_FORM_COUNT = CONTACT_FORMS.length;
