import Image from "next/image";
import Link from "next/link";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { href: "/#how", label: "How it works" },
      { href: "/features", label: "Features" },
      { href: "/how-it-works", label: "Under the hood" },
      { href: "/faq", label: "FAQ" },
      { href: "/blog", label: "Blog" },
    ],
  },
  {
    title: "About",
    links: [
      { href: "/about", label: "About Telephotos" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of service" },
      { href: "/cookies", label: "Cookie policy" },
      { href: "/delete-account", label: "Delete your data" },
    ],
  },
];

export function PublicFooter() {
  return (
    <footer className="border-t border-foreground/[0.06] bg-shell">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5">
            <Image src="/logo.png" alt="" width={24} height={24} className="h-6 w-6" />
            <span className="font-semibold tracking-tight text-foreground">Telephotos</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-foreground/50">
            A photo gallery for the storage you already have in Telegram.
          </p>
          <a
            href="mailto:telephotos.app@gmail.com"
            className="mt-4 inline-block text-sm text-foreground/70 underline decoration-foreground/20 underline-offset-4 hover:text-foreground"
          >
            telephotos.app@gmail.com
          </a>
        </div>

        {COLUMNS.map((column) => (
          <div key={column.title}>
            <h2 className="text-sm font-medium text-foreground">{column.title}</h2>
            <ul className="mt-3 space-y-2.5">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-foreground/50 transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-foreground/[0.06] px-5 py-6 text-xs leading-relaxed text-foreground/40 sm:px-8 md:flex-row md:justify-between">
        <p>&copy; {new Date().getFullYear()} Telephotos</p>
        <p className="max-w-2xl md:text-right">
          Telephotos is an independent app built on the Telegram API. It isn&apos;t made, endorsed or
          sponsored by Telegram. &ldquo;Telegram&rdquo; is a trademark of its owner.
        </p>
      </div>
    </footer>
  );
}
