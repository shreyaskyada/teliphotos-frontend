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
    <details className="group border-b border-foreground/[0.08] [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left">
        <Heading className="text-base font-medium text-foreground sm:text-[17px]">{faq.q}</Heading>
        <Plus
          className="mt-0.5 h-5 w-5 shrink-0 text-foreground/40 transition-transform duration-200 group-open:rotate-45"
          aria-hidden="true"
        />
      </summary>
      <p className="-mt-1 pb-6 pr-10 text-[15px] leading-relaxed text-foreground/60">{faq.a}</p>
    </details>
  );
}
