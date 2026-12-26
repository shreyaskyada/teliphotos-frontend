import { PublicPage } from "@telephotos/components/PublicPage";
import Link from "next/link";

export default function NotFound() {
  return (
    <PublicPage>
      <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col justify-center px-5 pb-20 pt-32 sm:px-8">
        <p className="text-sm text-foreground/45">404</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">This page isn&apos;t here</h1>
        <p className="mt-4 text-lg leading-relaxed text-foreground/60">
          The link may be old, or the address has a typo. Your photos are fine: they&apos;re in Telegram.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="inline-flex h-11 items-center rounded-full bg-foreground px-5 text-[15px] font-medium text-background hover:bg-foreground/90">
            Go home
          </Link>
          <Link href="/dashboard" className="inline-flex h-11 items-center rounded-full bg-foreground/[0.08] px-5 text-[15px] font-medium text-foreground hover:bg-foreground/[0.12]">
            Open your gallery
          </Link>
        </div>
      </div>
    </PublicPage>
  );
}
