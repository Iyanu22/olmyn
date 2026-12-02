"use client";

import { FormEvent, useRef, useState } from "react";
import { siteConfig, contactReasons } from "../../data/site";

type FormStatus = "idle" | "submitting" | "success" | "error";

type Errors = Partial<Record<"name" | "contact" | "reason" | "message" | "consent", string>>;

type ContactFormProps = {
  defaultReason?: (typeof contactReasons)[number]["value"];
  submitLabel?: string;
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-cta)] focus-visible:ring-offset-2";

const inputClass =
  `w-full rounded-lg border bg-white px-4 py-2.5 text-base text-[var(--text-primary)] ${focusRing}`;

export default function ContactForm({ defaultReason = "general", submitLabel = "Send Message" }: ContactFormProps) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);
  const reasonRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = nameRef.current?.value.trim() ?? "";
    const contact = contactRef.current?.value.trim() ?? "";
    const reason = reasonRef.current?.value ?? "";
    const message = messageRef.current?.value.trim() ?? "";
    const consent = consentRef.current?.checked ?? false;

    const nextErrors: Errors = {};
    if (!name) nextErrors.name = "Please enter your name.";

    const looksLikeEmail = contact.includes("@");
    if (!contact) {
      nextErrors.contact = "Please enter an email address or phone number.";
    } else if (looksLikeEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) {
      nextErrors.contact = "Please enter a valid email address.";
    } else if (!looksLikeEmail && contact.replace(/[^0-9]/g, "").length < 7) {
      nextErrors.contact = "Please enter a valid email address or phone number.";
    }

    if (!reason) nextErrors.reason = "Please select a reason for contacting us.";
    if (!message) nextErrors.message = "Please enter a message.";
    if (!consent) nextErrors.consent = "Please confirm you're okay being contacted about this inquiry.";

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.contact) contactRef.current?.focus();
      else if (nextErrors.reason) reasonRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      else if (nextErrors.consent) consentRef.current?.focus();
      return;
    }

    setStatus("submitting");

    const reasonLabel = contactReasons.find((r) => r.value === reason)?.label ?? reason;
    const subject = `Olmyn inquiry: ${reasonLabel}`;
    const body = `Name: ${name}\nEmail/Phone: ${contact}\nReason: ${reasonLabel}\n\nMessage:\n${message}`;
    const mailtoUrl = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.setTimeout(() => {
      window.location.href = mailtoUrl;
      setStatus("success");
    }, 400);
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="card p-6 text-center"
      >
        <p className="text-lg font-medium" style={{ color: "var(--brand-heading)" }}>
          Your email app should now be open with your message pre-filled.
        </p>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          Please review it and hit send. If nothing opened, you can email us directly at{" "}
          <a href={`mailto:${siteConfig.contactEmail}`} className="font-medium hover:text-[var(--brand-cta-hover)]" style={{ color: "var(--brand-cta)" }}>
            {siteConfig.contactEmail}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className={`btn-secondary mt-5 ${focusRing}`}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div aria-live="polite" className="sr-only">
        {status === "submitting" && "Preparing your message…"}
        {status === "error" && "There are errors in the form. Please review the highlighted fields."}
      </div>

      <div>
        <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium" style={{ color: "var(--brand-heading)" }}>
          Name <span aria-hidden="true" style={{ color: "var(--brand-cta)" }}>*</span>
        </label>
        <input
          id="contact-name"
          ref={nameRef}
          type="text"
          autoComplete="name"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className={`${inputClass} ${errors.name ? "border-red-400" : "border-[var(--border-default)]"}`}
        />
        {errors.name && (
          <p id="contact-name-error" role="alert" className="mt-1.5 text-sm text-red-600">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-method" className="mb-1.5 block text-sm font-medium" style={{ color: "var(--brand-heading)" }}>
          Email or Phone Number <span aria-hidden="true" style={{ color: "var(--brand-cta)" }}>*</span>
        </label>
        <input
          id="contact-method"
          ref={contactRef}
          type="text"
          autoComplete="email"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.contact)}
          aria-describedby={errors.contact ? "contact-method-error" : undefined}
          className={`${inputClass} ${errors.contact ? "border-red-400" : "border-[var(--border-default)]"}`}
        />
        {errors.contact && (
          <p id="contact-method-error" role="alert" className="mt-1.5 text-sm text-red-600">
            {errors.contact}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-reason" className="mb-1.5 block text-sm font-medium" style={{ color: "var(--brand-heading)" }}>
          Reason for Contacting Us <span aria-hidden="true" style={{ color: "var(--brand-cta)" }}>*</span>
        </label>
        <select
          id="contact-reason"
          ref={reasonRef}
          required
          aria-required="true"
          defaultValue={defaultReason}
          aria-invalid={Boolean(errors.reason)}
          aria-describedby={errors.reason ? "contact-reason-error" : undefined}
          className={`${inputClass} ${errors.reason ? "border-red-400" : "border-[var(--border-default)]"}`}
        >
          <option value="">Select a reason</option>
          {contactReasons.map((reason) => (
            <option key={reason.value} value={reason.value}>
              {reason.label}
            </option>
          ))}
        </select>
        {errors.reason && (
          <p id="contact-reason-error" role="alert" className="mt-1.5 text-sm text-red-600">
            {errors.reason}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium" style={{ color: "var(--brand-heading)" }}>
          Message <span aria-hidden="true" style={{ color: "var(--brand-cta)" }}>*</span>
        </label>
        <textarea
          id="contact-message"
          ref={messageRef}
          rows={5}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`${inputClass} ${errors.message ? "border-red-400" : "border-[var(--border-default)]"}`}
        />
        {errors.message && (
          <p id="contact-message-error" role="alert" className="mt-1.5 text-sm text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex items-start gap-3">
        <input
          id="contact-consent"
          ref={consentRef}
          type="checkbox"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "contact-consent-error" : undefined}
          className={`mt-1 h-4 w-4 shrink-0 rounded border-[var(--border-default)] ${focusRing}`}
        />
        <label htmlFor="contact-consent" className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          I agree to be contacted by Olmyn Technologies about this inquiry. Your details are only used to
          respond to you.
        </label>
      </div>
      {errors.consent && (
        <p id="contact-consent-error" role="alert" className="-mt-3 text-sm text-red-600">
          {errors.consent}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className={`btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
      >
        {status === "submitting" ? "Preparing your message…" : submitLabel}
      </button>

      <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
        This opens your email app with your message pre-filled and sent to {siteConfig.contactEmail}.
      </p>
    </form>
  );
}
