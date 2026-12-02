import { Layers } from "lucide-react";
import ApiFlowDiagram from "./ApiFlowDiagram";
import type { Project } from "../../data/projects";

type ProjectPreviewProps = {
  project: Project;
  /** "card" (default) sits flush inside an overflow-hidden card with a bottom border.
   *  "standalone" is a fully rounded, bordered block for use outside a card. */
  variant?: "card" | "standalone";
  className?: string;
};

/**
 * Consistent, honest preview block for a Selected Work card or case
 * study. Real screenshots aren't available in the repository for any
 * of these projects yet, so — rather than a fabricated dashboard — a
 * backend-only project gets an accurate request/response diagram, and
 * everything else gets a clearly labeled "coming soon" placeholder in
 * the same visual language as the rest of the illustration system.
 */
export default function ProjectPreview({ project, variant = "card", className = "" }: ProjectPreviewProps) {
  const frameClass =
    variant === "standalone"
      ? "rounded-2xl border"
      : "border-b";

  if (project.slug === "esusu-api") {
    return (
      <div className={`flex aspect-[16/10] w-full items-center justify-center p-4 md:p-6 ${frameClass} ${className}`} style={{ borderColor: "var(--border-default)", backgroundColor: "var(--bg-section)" }}>
        <ApiFlowDiagram />
      </div>
    );
  }

  return (
    <div
      className={`flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 ${frameClass} ${className}`}
      style={{ borderColor: "var(--border-default)", backgroundColor: "var(--bg-section)" }}
    >
      <Layers size={22} aria-hidden="true" style={{ color: "var(--text-secondary)" }} strokeWidth={1.5} />
      <span className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
        Interface preview coming soon
      </span>
    </div>
  );
}
