import { Plus } from "lucide-react";

interface FAQItemProps {
  faq: { q: string; a: string };
  /** Renders the question as an h2 (for the standalone FAQ page) instead of an h3 */
  large?: boolean;
}

// Native <details>: keyboard and screen-reader friendly, works without JavaScript
export function FAQItem({ faq, large = false }: FAQItemProps) {
  const Heading = large ? "h2" : "h3";
  return (
    <details className="faq-item group border-b border-foreground/[0.08] [&_summary::-webkit-details-marker]:hidden">
      <summary className="-mx-3 flex cursor-pointer list-none items-start justify-between gap-6 rounded-xl px-3 py-5 text-left transition-colors hover:bg-foreground/[0.025] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
        <Heading className="text-base font-medium text-foreground sm:text-[17px]">{faq.q}</Heading>
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-foreground/10 text-foreground/55 transition-colors group-open:border-foreground/20 group-open:text-foreground sm:-mt-0.5">
          <Plus className="h-4 w-4 transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
        </span>
      </summary>
      <p className="-mt-1 pb-6 pr-12 text-[15px] leading-relaxed text-foreground/60">{faq.a}</p>
    </details>
  );
}
