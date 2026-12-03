import { ChevronDown } from "lucide-react";

export type FaqItem = { question: string; answer: string };

export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-t border-line">
      {items.map(({ question, answer }) => (
        <details key={question} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-medium text-navy [&::-webkit-details-marker]:hidden">
            {question}
            <ChevronDown size={20} aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-180" />
          </summary>
          <p className="max-w-2xl pb-6 leading-relaxed">{answer}</p>
        </details>
      ))}
    </div>
  );
}
