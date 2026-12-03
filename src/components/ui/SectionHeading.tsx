import { ReactNode } from "react";

type Props = { title: string; children?: ReactNode; className?: string };

export default function SectionHeading({ title, children, className = "text-navy" }: Props) {
  return (
    <div className="max-w-2xl">
      <h2 className={`text-[1.75rem] leading-tight md:text-4xl md:leading-tight ${className}`}>{title}</h2>
      {children && <p className="mt-4 text-lg leading-relaxed">{children}</p>}
    </div>
  );
}
