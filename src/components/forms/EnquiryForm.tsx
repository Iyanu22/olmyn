"use client";

import { useSearchParams } from "next/navigation";
import { FormEvent, RefObject, Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { siteConfig } from "../../data/site";
import { track } from "../../lib/analytics";
import { cleanValues, composeEnquiry, enquiryForms, validateEnquiry, type EnquiryKind, type Field, type Values } from "../../lib/enquiries";

type Status = "idle" | "sending" | "sent" | "unsent";

/** Selects options named in the address, e.g. ?request=A+consultation from a "Book a consultation" button. */
function PrefillFromAddress({ form }: { form: RefObject<HTMLFormElement | null> }) {
  const params = useSearchParams();
  useEffect(() => {
    for (const [name, value] of params) {
      const field = form.current?.elements.namedItem(name);
      if (field instanceof HTMLSelectElement && [...field.options].some((o) => o.value === value)) field.value = value;
    }
  }, [params, form]);
  return null;
}

type Props = { kind: EnquiryKind; defaults?: Values };

export default function EnquiryForm({ kind, defaults = {} }: Props) {
  const { fields, submit, division }: { fields: Field[]; submit: string; division: string } = enquiryForms[kind];
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Values>({});
  const [emailLink, setEmailLink] = useState("");

  const showErrors = (found: Values) => {
    setErrors(found);
    setStatus("idle");
    const first = form.current?.elements.namedItem(Object.keys(found)[0]);
    if (first instanceof HTMLElement) first.focus();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const values = cleanValues(kind, data);
    const found = validateEnquiry(kind, values);
    if (Object.keys(found).length > 0) return showErrors(found);

    setErrors({});
    setStatus("sending");
    const page = window.location.pathname;
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ kind, values, page, website: data.website }),
      });
      if (response.ok) {
        track("enquiry_sent", { division, request: values.request ?? "", service: values.service ?? "", page });
        return setStatus("sent");
      }
      if (response.status === 422) return showErrors((await response.json()).errors);
    } catch {
      // Offline or the server can't be reached: offer email below.
    }
    const { subject, text } = composeEnquiry(kind, values, page);
    setEmailLink(`mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`);
    track("enquiry_not_sent", { division, page });
    setStatus("unsent");
  };

  if (status === "sent") {
    return (
      <div role="status" className="border-l-4 border-blue bg-sky p-6">
        <p className="text-lg font-semibold text-navy">Thank you. We&apos;ve received your request.</p>
        <p className="mt-1">We&apos;ll contact you on the details you gave.</p>
      </div>
    );
  }

  return (
    <form ref={form} onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <Suspense>
        <PrefillFromAddress form={form} />
      </Suspense>

      {fields.map((field) => {
        const id = `${kind}-${field.name}`;
        const error = errors[field.name];
        const shared = {
          id,
          name: field.name,
          required: field.required,
          autoComplete: field.autoComplete,
          defaultValue: defaults[field.name] ?? "",
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `${id}-error` : undefined,
          className: `mt-1.5 block w-full rounded-md border bg-white px-3.5 py-2.5 text-base ${error ? "border-red-700" : "border-muted"}`,
        };
        return (
          <div key={field.name} className={field.wide ? "sm:col-span-2" : undefined}>
            <label htmlFor={id} className="text-sm font-medium text-navy">
              {field.label}
              {!field.required && <span className="font-normal text-muted"> (optional)</span>}
            </label>
            {field.type === "textarea" ? (
              <textarea rows={4} {...shared} />
            ) : field.type === "select" ? (
              <select {...shared}>
                <option value="">Choose</option>
                {field.options?.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            ) : (
              <input type={field.type} {...shared} />
            )}
            {error && (
              <p id={`${id}-error`} className="mt-1 text-sm text-red-700">
                {error}
              </p>
            )}
          </div>
        );
      })}

      <div className="hidden" aria-hidden="true">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="sm:col-span-2">
        {status === "unsent" && (
          <div role="alert" className="mb-5 border-l-4 border-red-700 bg-red-50 p-5">
            <p className="font-semibold">Your request hasn&apos;t been sent yet.</p>
            <p className="mt-1">
              We couldn&apos;t send it from here.{" "}
              <a href={emailLink} data-event="enquiry_email_click" className="font-medium text-navy underline">
                Send it by email instead
              </a>
              . Your details are already filled in.
            </p>
          </div>
        )}
        <button type="submit" disabled={status === "sending"} className="w-full rounded-md bg-navy px-6 py-3.5 font-medium text-white transition-colors hover:bg-[#0d3795] disabled:opacity-60 sm:w-auto">
          {status === "sending" ? "Sending…" : submit}
        </button>
        <p className="mt-3 text-sm text-muted">
          We only use your details to reply.{" "}
          <Link href="/privacy" className="underline">
            Privacy policy
          </Link>
        </p>
      </div>
    </form>
  );
}
