export type Project = {
  slug: string;
  name: string;
  category: string;
  cardColor: string;

  year: string;
  client: string;
  timeline: string;
  stack: string[];
  services: string[];
  status: "live" | "in-progress" | "archived" | "completed";

  summary: string;

  /** Distinguishes the founder's solo work from collaborative/team projects. */
  attribution: "Personal project" | "Team project" | "Prototype";
  /** Required context for team projects: the founder's actual role and contribution. */
  roleNote?: string;
  liveUrl?: string;
  repoUrl?: string;

  challenge: {
    headline: string;
    body: string;
    
  };

  approach: {
    headline: string;
    body: string;
  };

  features: string[];
  

  outcome: {
    body: string;
    metrics: { label: string; value: string }[];
  };
};
