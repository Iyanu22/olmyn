import Container from "../ui/Container";

type Project = {
  title: string;
  description: string;
  tags: string[];
};

const projects: Project[] = [
  {
    title: "Restaurant Website",
    description: "A responsive multi-page site with a menu, gallery, and reservation form.",
    tags: ["HTML & CSS", "Responsive Design", "JavaScript"],
  },
  {
    title: "School Portal",
    description: "A portal for managing student records, grades, and announcements.",
    tags: ["React", "Next.js", "Firebase"],
  },
  {
    title: "Bank Dashboard (UI)",
    description: "A polished dashboard UI for account balances, transactions, and charts.",
    tags: ["React", "Tailwind CSS", "Data Visualization"],
  },
  {
    title: "Inventory System",
    description: "A system for tracking stock levels, products, and orders.",
    tags: ["Next.js", "Firebase", "CRUD"],
  },
  {
    title: "Voting Platform",
    description: "A platform for creating polls and casting secure, one-time votes.",
    tags: ["React", "Firebase", "Real-Time Data"],
  },
  {
    title: "E-commerce Store",
    description: "A storefront with product listings, a cart, and checkout flow.",
    tags: ["Next.js", "Firebase", "Payments"],
  },
];

export default function StudentProjects() {
  return (
    <section
      aria-labelledby="student-projects-heading"
      className="py-20 md:py-28"
      style={{ backgroundColor: "var(--bg-section)" }}
    >
      <Container>
        <div className="max-w-2xl">
          <h2
            id="student-projects-heading"
            className="text-3xl md:text-4xl font-medium tracking-tight"
            style={{ color: "var(--brand-heading)" }}
          >
            Projects You&apos;ll Build
          </h2>
          <p className="mt-4 text-base md:text-lg" style={{ color: "var(--text-secondary)" }}>
            Real, practical builds you&apos;ll add to your own portfolio by the end of the program.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div key={project.title} className="card overflow-hidden p-0">
              <div
                role="img"
                aria-label={`${project.title} project preview placeholder`}
                className="h-40 w-full"
                style={{
                  background:
                    "linear-gradient(135deg, color-mix(in srgb, var(--brand-heading) 10%, var(--bg-page)), color-mix(in srgb, var(--brand-cta) 18%, var(--bg-page)))",
                }}
              />
              <div className="p-6">
                <h3 className="text-lg font-medium" style={{ color: "var(--brand-heading)" }}>
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border px-2.5 py-1 text-xs font-medium"
                      style={{
                        borderColor: "var(--border-default)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
