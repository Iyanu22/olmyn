import type { Project } from "./types";

const pickupLogistics: Project = {
  slug: "pickup-logistics",
  name: "PickupLogistics",
  category: "Platform frontend — Next.js + Stripe",
  cardColor: "bg-ink",

  year: "2026",
  client: "PickupLogistics (via ArchSaint Nexus)",
  timeline: "Ongoing",
  stack: ["Next.js", "TypeScript", "Tailwind", "Stripe"],
  services: [
    "Frontend engineering",
    "Auth flow implementation",
    "Payment integration",
    "Integration debugging",
  ],
  status: "live",

  summary:
    "Frontend engineering on a real logistics platform — role-based auth flows for three user types, OTP verification, Stripe payment integration, and a driver dashboard, built inside a team codebase and shipped through real integration bugs.",

  attribution: "Team project",
  roleNote:
    "Iyanuoluwa contributed frontend engineering to PickupLogistics — auth flows, the driver dashboard, and payment integration — working inside an existing team codebase via ArchSaint Nexus. This was not built solo or by Olmyn Technologies alone.",

  challenge: {
    headline:
      "A logistics platform with three distinct user roles, real payment flows, and the kind of integration bugs that only show up in production.",
    body: `PickupLogistics needed a frontend that handled fundamentally different experiences for three user types — regular Users/Clients, Drivers, and Admins — each with their own auth flow, permissions, and dashboard. Getting role-based routing wrong meant a driver seeing an admin panel, or a user hitting a 403 they couldn't explain.

On top of auth complexity, Stripe's confirmCardPayment flow needed to handle a full range of status outcomes, not just the happy path. And real SSR/localStorage conflicts were breaking the auth state on page refresh — the kind of bug that looks like a Stripe problem until you realise it's a Next.js hydration issue.`,
  },

  approach: {
    headline:
      "Ship the auth foundation first, wire payments second, debug with production data third.",
    body: `Working inside an existing team codebase meant reading before writing — understanding the API contract, the role model, and the existing navigation structure before touching anything. Auth flows were built per-role with OTP verification gating access; role-based API calls were protected on both the client (navigation guards) and the request level (handling 403 responses explicitly rather than silently failing).

For Stripe, confirmCardPayment was implemented with full status branching — success, requires_action, error — so every payment outcome reaches the user as a clear message rather than a silent hang. The SSR/localStorage guards were added after diagnosing that window access was running during server-side rendering, producing undefined state that broke role detection on first load.`,
  },

  features: [
    "Role-based auth flows — Three distinct onboarding and auth flows for User/Client, Driver, and Admin, each with OTP verification and role-specific redirects.",
    "Stripe payment integration — confirmCardPayment with full status handling: success, requires_action, and error states.",
    "Driver dashboard — Dedicated  dashboard showing active jobs, status updates, and delivery history.",
    "SSR/localStorage guards — Fixed hydration bugs where localStorage access during server rendering broke role detection.",
  ],

  outcome: {
    body: "The platform is live with all three user roles operating correctly. Auth flows handle edge cases without breaking. Stripe payment handling covers the full status range. The SSR bugs that were blocking the team are resolved.",
    metrics: [
      {
        value: "3",
        label: "User roles with distinct auth flows",
      },
      {
        value: "Stripe",
        label: "Payment integration with full status handling",
      },
      {
        value: "0",
        label: "SSR hydration bugs remaining after fix",
      },
    ],
  },
};

export default pickupLogistics;