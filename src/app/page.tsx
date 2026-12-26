import { FAQItem } from "@telephotos/components/FAQItem";
import { HeroGallery } from "@telephotos/components/Landing/HeroGallery";
import { StorageMath } from "@telephotos/components/Landing/StorageMath";
import { PublicPage } from "@telephotos/components/PublicPage";
import { ArrowRight, Check, Minus } from "lucide-react";
import Link from "next/link";

const FACTS = [
  {
    title: "No storage cap",
    body: "Telegram doesn't limit how much you keep. Single files can be up to 2 GB, or 4 GB with Telegram Premium.",
  },
  {
    title: "Originals, untouched",
    body: "Every upload is saved as the original file, plus a smaller copy so it looks right in a Telegram chat.",
  },
  {
    title: "Also in your Telegram app",
    body: "Each album is a private channel on your own account. Open Telegram on any device and the photos are there.",
  },
];

const STEPS = [
  {
    title: "Log in with Telegram",
    body: "Type your phone number, then the code Telegram sends you. Telephotos then shows up in Telegram under Settings → Devices, where you can end it whenever you like.",
  },
  {
    title: "Create a channel",
    body: "A channel is an album. Telephotos creates it as a private channel on your account, so only you can see it. Make one per trip, per person, or one for everything.",
  },
  {
    title: "Drop your photos in",
    body: "Drag photos anywhere onto the page, or press Upload. JPEG, PNG, GIF and WebP all work. They appear in your gallery grouped by the day you added them.",
  },
];

const WE_KEEP = [
  "Your phone number, Telegram user ID and username, so we know it's you.",
  "An encrypted Telegram login session, so the app can upload and load photos for you.",
  "The names of the channels you create, and basic details of each photo such as its size and date.",
  "Small thumbnails for about an hour, so the grid loads quickly. Then they're deleted.",
];

const WE_DONT = [
  "Keep copies of your photos. Uploads pass through our server on the way to Telegram and are deleted once they arrive.",
  "Read your chats, contacts or messages outside the channels you make here.",
  "Sell your data, or use your photos to target ads or train AI.",
];

const LIMITS = [
  "Photos only for now. Video uploads aren't supported yet.",
  "No automatic phone backup yet. You upload from a browser, on your phone or your computer.",
  "No search or face grouping yet.",
  "Accounts with a Telegram two-step verification password can't log in yet.",
  "Very large or very long images can't be uploaded, because of Telegram's own photo limits.",
];

const FAQS = [
  {
    q: "Is it really free? Who pays for the servers?",
    a: "Yes, it's free. The gallery shows a few ads, and they pay for the servers. You decide whether ad partners may use cookies, and you can change your mind later.",
  },
  {
    q: "Can you see my photos?",
    a: "Nobody at Telephotos looks at your photos. Uploads pass through our server on the way to Telegram and are deleted when the upload finishes, and thumbnails are kept for about an hour. Telephotos isn't end-to-end encrypted, though: like any app you log in to with Telegram, our server holds a login session for your account. You can end it any time in Telegram under Settings → Devices.",
  },
  {
    q: "Does Telephotos compress my photos?",
    a: "No. The original file goes into your channel untouched. Telegram also gets a smaller copy so the photo shows normally in a chat. While you scroll, the gallery shows thumbnails, and opening a photo loads the large version. The original is always in your channel.",
  },
  {
    q: "What happens if I stop using Telephotos?",
    a: "Nothing is lost. Your photos live in channels on your Telegram account, not with us. Open Telegram and they're all there, full size, whether you keep using Telephotos or not.",
  },
  {
    q: "If I delete something in Telephotos, is it gone from Telegram too?",
    a: "Yes. Deleting photos or a whole channel in Telephotos deletes them in Telegram as well, and it can't be undone. The app asks you to confirm first.",
  },
  {
    q: "Do I need to install anything?",
    a: "No. It runs in any modern browser, on a phone or a computer.",
  },
  {
    q: "Is Telephotos made by Telegram?",
    a: "No. It's an independent app that uses Telegram's public API.",
  },
];

export default function LandingPage() {
  return (
    <PublicPage>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Telephotos",
            operatingSystem: "Any (web browser)",
            applicationCategory: "PhotographyApplication",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            description:
              "A free photo gallery that stores your photos in private channels on your own Telegram account.",
            url: "https://telephotos.app",
            image: "https://telephotos.app/logo.png",
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-32 sm:px-8 sm:pt-40">
        <div className="max-w-3xl">
          <p className="text-sm text-foreground/50">Free photo gallery for Telegram</p>
          <h1 className="mt-4 text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            A photo library that lives in your Telegram.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/60 sm:text-xl">
            Telegram doesn&apos;t cap how much you can store. Telephotos puts your photos in private
            channels on your own account and gives you a proper gallery to browse them. It&apos;s free.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href="/login"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-[15px] font-medium text-background transition-colors hover:bg-foreground/90"
            >
              Get started
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href="#how" className="text-[15px] text-foreground/70 underline decoration-foreground/25 underline-offset-4 hover:text-foreground">
              See how it works
            </a>
          </div>
          <p className="mt-4 text-sm text-foreground/40">
            Log in with your Telegram number. No new password, no card.
          </p>
        </div>

        <div className="mt-16 sm:mt-20">
          <HeroGallery />
          <p className="mt-4 text-center text-sm text-foreground/40">
            Go ahead: open a photo, or tick a few. This is how the gallery works.
          </p>
        </div>
      </section>

      {/* Facts */}
      <section className="mx-auto mt-24 max-w-6xl px-5 sm:mt-32 sm:px-8">
        <div className="grid gap-10 border-y border-foreground/[0.08] py-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-foreground/[0.08]">
          {FACTS.map((fact) => (
            <div key={fact.title} className="md:px-8 md:first:pl-0 md:last:pr-0">
              <h2 className="text-lg font-semibold tracking-tight">{fact.title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-foreground/55">{fact.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Setting up takes about a minute</h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground/55">
              Keep your phone nearby for the login code. That&apos;s the only thing you need.
            </p>
          </div>
          <ol className="space-y-10">
            {STEPS.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-4">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-foreground/15 text-sm text-foreground/60 tabular-nums">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-foreground/55">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Storage math */}
      <section className="border-y border-foreground/[0.06] bg-panel/40">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Free storage runs out quickly</h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground/55">
              A phone photo is usually 3 to 4 MB. A few years of them won&apos;t fit in the free tier of
              most cloud services. Slide to see where yours would stop.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-foreground/45">
              With Telephotos the photos sit in your Telegram account, which has no overall limit. You
              still have Telegram&apos;s per-file limit of 2 GB, which a photo will never come near.
            </p>
          </div>
          <StorageMath />
        </div>
      </section>

      {/* Privacy */}
      <section id="privacy" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">What we keep, and what we don&apos;t</h2>
          <p className="mt-4 text-lg leading-relaxed text-foreground/55">
            The gallery needs a few things from you to work. Here is all of it, without the legal wording.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-foreground/10 p-6 sm:p-8">
            <h3 className="font-semibold">We keep</h3>
            <ul className="mt-5 space-y-4">
              {WE_KEEP.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-foreground/65">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-foreground/10 p-6 sm:p-8">
            <h3 className="font-semibold">We don&apos;t</h3>
            <ul className="mt-5 space-y-4">
              {WE_DONT.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-foreground/65">
                  <Minus className="mt-1 h-4 w-4 shrink-0 text-foreground/40" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          <Link href="/privacy" className="text-foreground/80 underline decoration-foreground/25 underline-offset-4 hover:text-foreground">
            Read the privacy policy
          </Link>
          <Link href="/delete-account" className="text-foreground/80 underline decoration-foreground/25 underline-offset-4 hover:text-foreground">
            How to delete your data
          </Link>
        </div>
      </section>

      {/* Limits */}
      <section id="limits" className="mx-auto max-w-6xl scroll-mt-24 px-5 sm:px-8">
        <div className="grid gap-10 rounded-3xl bg-panel p-8 sm:p-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Before you start</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-foreground/55">
              Telephotos is young. Here&apos;s what it can&apos;t do yet, so there are no surprises.
            </p>
          </div>
          <ul className="space-y-3.5">
            {LIMITS.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-foreground/70">
                <span className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-foreground/40" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Questions people ask</h2>
        <div className="mt-8 border-t border-foreground/[0.08]">
          {FAQS.map((faq) => (
            <FAQItem key={faq.q} faq={faq} />
          ))}
        </div>
        <p className="mt-8 text-[15px] text-foreground/55">
          Something else?{" "}
          <Link href="/faq" className="text-foreground/80 underline decoration-foreground/25 underline-offset-4 hover:text-foreground">
            More answers
          </Link>{" "}
          or{" "}
          <Link href="/contact" className="text-foreground/80 underline decoration-foreground/25 underline-offset-4 hover:text-foreground">
            send us an email
          </Link>
          .
        </p>
      </section>

      {/* Closing */}
      <section className="mx-auto max-w-6xl px-5 pb-28 sm:px-8">
        <div className="rounded-3xl border border-foreground/10 px-6 py-16 text-center sm:px-12">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Start with one album</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-foreground/55">
            Log in, make a channel, drop in a few photos. If it&apos;s not for you, end the session in
            Telegram and that&apos;s it.
          </p>
          <Link
            href="/login"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-[15px] font-medium text-background transition-colors hover:bg-foreground/90"
          >
            Get started
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </PublicPage>
  );
}
