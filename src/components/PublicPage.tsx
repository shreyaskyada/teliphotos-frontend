import { PublicFooter } from "./PublicFooter";
import { PublicNavbar } from "./PublicNavbar";

/** Navbar + footer frame shared by the marketing and legal pages. */
export function PublicPage({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-shell text-foreground" data-smooth-scroll>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
      >
        Skip to content
      </a>
      <PublicNavbar />
      <main id="main">{children}</main>
      <PublicFooter />
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string;
  title: string;
  intro?: React.ReactNode;
}) {
  return (
    <header className="mx-auto max-w-3xl px-5 pb-10 pt-32 sm:px-8 sm:pt-40">
      {eyebrow && <p className="text-sm text-foreground/45">{eyebrow}</p>}
      <h1 className="mt-2 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">{title}</h1>
      {intro && <div className="mt-5 text-lg leading-relaxed text-foreground/60">{intro}</div>}
    </header>
  );
}

/** Long-form text (policies, explainers) with comfortable reading styles. */
export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={[
        "mx-auto max-w-3xl px-5 pb-28 sm:px-8",
        "text-[15.5px] leading-[1.75] text-foreground/65",
        "[&_h2]:mt-14 [&_h2]:scroll-mt-24 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground",
        "[&_h3]:mt-8 [&_h3]:font-semibold [&_h3]:text-foreground",
        "[&_p]:mt-4 [&_ul]:mt-4 [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:list-disc [&_ol]:mt-4 [&_ol]:space-y-2 [&_ol]:pl-5 [&_ol]:list-decimal",
        "[&_li]:pl-1 [&_li::marker]:text-foreground/30",
        "[&_strong]:font-medium [&_strong]:text-foreground/90",
        "[&_a]:text-foreground/90 [&_a]:underline [&_a]:decoration-foreground/25 [&_a]:underline-offset-4 hover:[&_a]:decoration-foreground/60",
        "[&_table]:mt-5 [&_table]:w-full [&_table]:text-left [&_table]:text-sm",
        "[&_th]:border-b [&_th]:border-foreground/10 [&_th]:py-2.5 [&_th]:pr-4 [&_th]:font-medium [&_th]:text-foreground/90",
        "[&_td]:border-b [&_td]:border-foreground/[0.06] [&_td]:py-3 [&_td]:pr-4 [&_td]:align-top",
      ].join(" ")}
    >
      {children}
    </div>
  );
}
