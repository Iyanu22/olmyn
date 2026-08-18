"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // TODO: wire this up to a real newsletter provider/endpoint.
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3">
      <label htmlFor="footer-newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="footer-newsletter-email"
        name="email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="you@example.com"
        className="rounded-lg border border-white/25 bg-white/[6%] px-4 py-2.5 text-sm text-white placeholder:text-[var(--text-on-footer-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
      />
      <button type="submit" className="btn-primary w-full">
        Subscribe
      </button>
    </form>
  );
}
