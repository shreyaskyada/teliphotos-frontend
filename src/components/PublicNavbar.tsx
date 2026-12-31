"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/#how", label: "How it works" },
  { href: "/features", label: "Features" },
  { href: "/#privacy", label: "Privacy" },
  { href: "/faq", label: "FAQ" },
  { href: "/blog", label: "Blog" },
];

export function PublicNavbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // Returning visitors go straight to their gallery
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    setLoggedIn(document.cookie.split("; ").some((c) => c.startsWith("telephotos_access_token=") || c.startsWith("telephotos_refresh_token=")));
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the phone menu on navigation, on Escape, and when the window grows past the breakpoint
  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        solid ? "border-b border-foreground/[0.06] bg-shell/80 backdrop-blur-xl backdrop-saturate-150" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <Link href="/" className="flex items-center gap-2.5 rounded-lg" aria-label="Telephotos home">
          <Image src="/logo.png" alt="" width={28} height={28} className="h-7 w-7" priority />
          <span className="text-[17px] font-semibold tracking-tight text-foreground">Telephotos</span>
        </Link>

        <div className="hidden items-center gap-1 text-sm md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1.5 text-foreground/60 transition-colors hover:bg-foreground/[0.05] hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          {loggedIn ? (
            <Link
              href="/dashboard"
              className="inline-flex h-9 items-center rounded-full bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              Open gallery
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden h-9 items-center rounded-full px-3 text-sm text-foreground/70 transition-colors hover:text-foreground sm:inline-flex"
              >
                Log in
              </Link>
              <Link
                href="/login"
                className="inline-flex h-9 items-center rounded-full bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
              >
                Get started
              </Link>
            </>
          )}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="public-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="-mr-2 grid h-10 w-10 place-items-center rounded-full text-foreground/75 transition-colors hover:bg-foreground/[0.06] hover:text-foreground md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="public-menu" className="border-t border-foreground/[0.06] px-3 pb-5 pt-2 md:hidden">
          <ul>
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex h-12 items-center rounded-xl px-3 text-[17px] text-foreground/85 transition-colors hover:bg-foreground/[0.05]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {!loggedIn && (
              <li>
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex h-12 items-center rounded-xl px-3 text-[17px] text-foreground/85 transition-colors hover:bg-foreground/[0.05]"
                >
                  Log in
                </Link>
              </li>
            )}
          </ul>
        </div>
      )}
    </header>
  );
}
