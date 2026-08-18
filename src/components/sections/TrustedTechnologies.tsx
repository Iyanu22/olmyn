"use client";

import {
  SiReact,
  SiNextdotjs,
  SiFirebase,
  SiTailwindcss,
  SiNodedotjs,
} from "react-icons/si";

const technologies = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Firebase", icon: SiFirebase },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Node.js", icon: SiNodedotjs },
];

export default function TrustedTechnologies() {
  return (
    <section className="py-16" style={{ backgroundColor: "#FFFFFF" }}>
      <div className="mx-auto max-w-6xl px-6">
        <p
          className="text-center text-xs font-medium uppercase tracking-widest"
          style={{ color: "#6E7480" }}
        >
          Built and taught with the tools the industry actually uses
        </p>

        <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
          {technologies.map(({ name, icon: Icon }) => (
            <div
              key={name}
              className="flex flex-col items-center justify-center gap-3 rounded-2xl p-6 transition-colors"
              style={{ border: "1px solid #E8EDF4" }}
            >
              <Icon size={32} color="#001B53" />
              <span className="text-sm font-medium" style={{ color: "#1A1A1A" }}>
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
