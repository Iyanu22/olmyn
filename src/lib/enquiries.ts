/**
 * Every enquiry form on the site. The form component renders these fields and
 * the API route validates against them, so each is defined once.
 */
export type Field = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean;
  options?: string[];
  autoComplete?: string;
  wide?: boolean;
};

type EnquiryForm = { division: string; submit: string; fields: Field[] };

const name: Field = { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name" };
const phone: Field = { name: "phone", label: "Phone or WhatsApp number", type: "tel", required: true, autoComplete: "tel" };
const email: Field = { name: "email", label: "Email", type: "email", autoComplete: "email" };

export const enquiryForms = {
  olpaid: {
    division: "Olpaid",
    submit: "Send request",
    fields: [
      { name: "request", label: "What would you like?", type: "select", required: true, options: ["A demo", "To join the pilot"], wide: true },
      name,
      { name: "organisation", label: "School name", type: "text", required: true, autoComplete: "organization" },
      phone,
      email,
      { name: "schoolType", label: "School type", type: "select", options: ["Nursery or primary school", "Secondary school", "Nursery to secondary school", "Tutorial or lesson centre", "Other"] },
      { name: "students", label: "Number of students", type: "select", options: ["Under 50", "50 to 150", "151 to 300", "301 to 600", "Over 600"] },
      { name: "currentMethod", label: "How do you manage fees now?", type: "select", options: ["Notebook or paper", "Excel or Google Sheets", "Another app", "A mix of these"], wide: true },
    ],
  },
  solutions: {
    division: "Digital Solutions",
    submit: "Send request",
    fields: [
      { name: "request", label: "What would you like?", type: "select", required: true, options: ["A quote", "A consultation", "A free visibility review"], wide: true },
      name,
      { name: "organisation", label: "Business name", type: "text", autoComplete: "organization" },
      phone,
      email,
      { name: "industry", label: "Industry", type: "text" },
      {
        name: "service",
        label: "Service",
        type: "select",
        required: true,
        options: ["Website development", "Landing page", "Custom web application", "Branding and graphic design", "Digital visibility", "AI and workflow automation", "One-page website", "Full website", "Monthly care", "Not sure yet"],
      },
      { name: "message", label: "What do you need?", type: "textarea", required: true, wide: true },
      { name: "budget", label: "Budget", type: "text", wide: true },
    ],
  },
  academy: {
    division: "Olmyn Academy",
    submit: "Send enquiry",
    fields: [
      { name: "request", label: "What would you like?", type: "select", required: true, options: ["Training for myself", "Training for a school or organisation"], wide: true },
      name,
      { name: "organisation", label: "School or organisation", type: "text", autoComplete: "organization" },
      phone,
      email,
      { name: "interest", label: "Interested in", type: "select", required: true, options: ["Web development", "Digital skills for beginners", "Mentorship", "Not sure yet"], wide: true },
      { name: "message", label: "Anything we should know?", type: "textarea", wide: true },
    ],
  },
  general: {
    division: "General",
    submit: "Send message",
    fields: [name, phone, email, { name: "topic", label: "Topic", type: "select", options: ["Partnership", "Press or speaking", "Work with Olmyn", "Something else"] }, { name: "message", label: "Message", type: "textarea", required: true, wide: true }],
  },
} satisfies Record<string, EnquiryForm>;

export type EnquiryKind = keyof typeof enquiryForms;
export type Values = Record<string, string>;

export const isEnquiryKind = (kind: unknown): kind is EnquiryKind => typeof kind === "string" && Object.hasOwn(enquiryForms, kind);

const fieldsOf = (kind: EnquiryKind): Field[] => enquiryForms[kind].fields;

/** Keeps only the form's own fields, as trimmed text. */
export function cleanValues(kind: EnquiryKind, raw: Record<string, unknown>): Values {
  return Object.fromEntries(fieldsOf(kind).map((f) => [f.name, typeof raw[f.name] === "string" ? (raw[f.name] as string).trim() : ""]));
}

export function validateEnquiry(kind: EnquiryKind, values: Values): Values {
  const errors: Values = {};
  for (const f of fieldsOf(kind)) {
    const value = values[f.name] ?? "";
    if (!value) {
      if (f.required) errors[f.name] = f.type === "select" ? "Choose an option." : "Fill this in.";
    } else if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      errors[f.name] = "Check this email address.";
    } else if (f.type === "tel" && !/^\+?\d{7,15}$/.test(value.replace(/[\s()-]/g, ""))) {
      errors[f.name] = "Check this phone number.";
    } else if (f.options && !f.options.includes(value)) {
      errors[f.name] = "Choose an option.";
    } else if (value.length > (f.type === "textarea" ? 3000 : 150)) {
      errors[f.name] = "Shorten this a little.";
    }
  }
  return errors;
}

/** The enquiry as a plain-text email. */
export function composeEnquiry(kind: EnquiryKind, values: Values, page: string) {
  const who = values.organisation || values.name;
  const what = [values.request, values.interest || values.topic].filter(Boolean).join(", ") || "Enquiry";
  const lines = fieldsOf(kind).filter((f) => values[f.name]).map((f) => `${f.label}: ${values[f.name]}`);
  return {
    subject: `[${enquiryForms[kind].division}] ${what}: ${who}`.replace(/\s+/g, " "),
    text: [`Division: ${enquiryForms[kind].division}`, ...lines, `Sent from: ${page}`].join("\n"),
  };
}
