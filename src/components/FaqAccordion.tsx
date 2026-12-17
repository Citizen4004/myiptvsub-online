import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/lib/schema";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <details
          key={item.question}
          open={idx === 0}
          className="group rounded-2xl border border-[var(--color-edge)] bg-white p-5 transition-colors open:border-[var(--color-blue)]"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-[var(--color-fg)]">
            <span>{item.question}</span>
            <ChevronDown
              className="h-5 w-5 shrink-0 text-[var(--color-blue)] transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
