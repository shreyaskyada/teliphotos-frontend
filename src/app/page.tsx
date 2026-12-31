import { FAQItem } from "@telephotos/components/FAQItem";
import { NoCapVisual, OriginalVisual, TelegramVisual } from "@telephotos/components/Landing/FactVisuals";
import { HeroGallery } from "@telephotos/components/Landing/HeroGallery";
import { PhotoFan } from "@telephotos/components/Landing/PhotoFan";
import { ChannelVisual, LoginVisual, UploadVisual } from "@telephotos/components/Landing/StepVisuals";
import { StorageMath } from "@telephotos/components/Landing/StorageMath";
import { UploadPath } from "@telephotos/components/Landing/UploadPath";
import { PublicPage } from "@telephotos/components/PublicPage";
import { ArrowDown, ArrowRight, Check, Minus } from "lucide-react";
import Link from "next/link";
import type { ComponentType, CSSProperties } from "react";

type Block = { title: string; body: string; Visual: ComponentType };

const FACTS: Block[] = [
  {
    title: "No storage cap",
    body: "Telegram doesn't limit how much you keep. Single files can be up to 2 GB, or 4 GB with Telegram Premium.",
    Visual: NoCapVisual,
  },
  {
    title: "Originals, untouched",
    body: "Every upload is saved as the original file, plus a smaller copy so it looks right in a Telegram chat.",
    Visual: OriginalVisual,
  },
  {
    title: "Also in your Telegram app",
    body: "Each album is a private channel on your own account. Open Telegram on any device and the photos are there.",
    Visual: TelegramVisual,
  },
];

const STEPS: Block[] = [
  {
    title: "Log in with Telegram",
    body: "Type your phone number, then the code Telegram sends you. Telephotos then shows up in Telegram under Settings → Devices, where you can end it whenever you like.",
    Visual: LoginVisual,
  },
  {
    title: "Create a channel",
    body: "A channel is an album. Telephotos creates it as a private channel on your account, so only you can see it. Make one per trip, per person, or one for everything.",
    Visual: ChannelVisual,
  },
  {
    title: "Drop your photos in",
    body: "Drag photos anywhere onto the page, or press Upload. JPEG, PNG, GIF and WebP all work. They appear in your gallery grouped by the day you added them.",
    Visual: UploadVisual,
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
  { tag: "Not yet", text: "Photos only for now. Video uploads aren't supported yet." },
  { tag: "Not yet", text: "No automatic phone backup yet. You upload from a browser, on your phone or your computer." },
  { tag: "Not yet", text: "No search or face grouping yet." },
  { tag: "Not yet", text: "Accounts with a Telegram two-step verification password can't log in yet." },
  { tag: "Limit", text: "Very large or very long images can't be uploaded, because of Telegram's own photo limits." },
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

const primaryButton =
  "group/cta inline-flex h-12 items-center gap-2 rounded-full bg-foreground pl-6 pr-5 text-[15px] font-medium text-background transition-[background-color,transform] duration-200 hover:bg-foreground/90 active:scale-[0.98]";
const secondaryButton =
  "inline-flex h-12 items-center gap-2 rounded-full border border-foreground/15 px-5 text-[15px] text-foreground/85 transition-colors duration-200 hover:border-foreground/30 hover:bg-foreground/[0.04] hover:text-foreground";
const textLink =
  "text-foreground/85 underline decoration-foreground/25 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground/60";
const eyebrow = "text-sm font-medium text-foreground/50";
const h2 = "text-balance text-[clamp(2rem,4.4vw,3.25rem)] font-medium leading-[1.04] tracking-[-0.035em]";
const lead = "text-lg leading-relaxed text-foreground/60";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

function GetStarted({ className = "" }: { className?: string }) {
  return (
    <Link href="/login" className={`${primaryButton} ${className}`}>
      Get started
      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}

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
      <section className="relative overflow-x-clip pb-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[640px] bg-[radial-gradient(ellipse_55%_60%_at_50%_0%,hsl(var(--foreground)/0.07),transparent)]"
        />
        <div className="relative mx-auto max-w-6xl px-5 pt-28 sm:px-8 sm:pt-40">
          <p className="rise inline-flex h-8 items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.03] pl-2.5 pr-3.5 text-[13px] text-foreground/70">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            Free photo gallery for Telegram
          </p>
          <h1
            className="rise mt-6 max-w-5xl text-balance text-[clamp(2.65rem,6.6vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.045em]"
            style={delay(40)}
          >
            A photo library that lives in your Telegram.
          </h1>

          <div className="mt-8 flex flex-col gap-8 lg:mt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <p className="rise max-w-xl text-lg leading-relaxed text-foreground/60 sm:text-xl" style={delay(120)}>
              Telegram doesn&apos;t cap how much you can store. Telephotos puts your photos in private
              channels on your own account and gives you a proper gallery to browse them. It&apos;s free.
            </p>
            <div className="rise shrink-0" style={delay(200)}>
              <div className="flex flex-wrap items-center gap-3">
                <GetStarted />
                <a href="#how" className={secondaryButton}>
                  See how it works
                  <ArrowDown className="h-4 w-4 text-foreground/50" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-3.5 text-sm text-foreground/50">
                Log in with your Telegram number. No new password, no card.
              </p>
            </div>
          </div>

          <div className="rise mt-14 sm:mt-20" style={delay(300)}>
            <HeroGallery />
          </div>
        </div>
      </section>

      {/* Facts */}
      <section aria-labelledby="facts-title" className="mx-auto mt-24 max-w-6xl px-5 sm:mt-32 sm:px-8">
        <h2 id="facts-title" className="sr-only">
          Why Telephotos
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {FACTS.map(({ title, body, Visual }) => (
            <article
              key={title}
              className="reveal flex flex-col overflow-hidden rounded-[28px] border border-foreground/[0.07] bg-panel"
            >
              <div className="relative flex h-[272px] justify-center overflow-hidden bg-gradient-to-b from-foreground/[0.035] to-transparent px-6 [&>*]:self-center">
                <Visual />
              </div>
              <div className="px-7 pb-8 pt-1">
                <h3 className="text-xl font-medium tracking-tight">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-foreground/60">{body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-28 sm:px-8 sm:py-36">
        <div className="reveal flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-2xl">
            <p className={eyebrow}>How it works</p>
            <h2 className={`${h2} mt-3`}>Setting up takes about a minute</h2>
          </div>
          <p className={`${lead} max-w-sm`}>
            Keep your phone nearby for the login code. That&apos;s the only thing you need.
          </p>
        </div>
        <ol className="mt-14 grid gap-x-4 gap-y-12 md:grid-cols-3">
          {STEPS.map(({ title, body, Visual }, i) => (
            <li key={title} className="reveal flex flex-col">
              <div className="grid h-[272px] place-items-center rounded-[28px] border border-foreground/[0.07] bg-panel px-6">
                <Visual />
              </div>
              <div className="px-1 pt-6">
                <p className="text-sm text-foreground/50 tabular-nums">Step {i + 1}</p>
                <h3 className="mt-1.5 text-xl font-medium tracking-tight">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-foreground/60">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Storage math */}
      <section className="border-y border-foreground/[0.06] bg-panel/40">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="reveal">
            <p className={eyebrow}>Storage</p>
            <h2 className={`${h2} mt-3`}>Free storage runs out quickly</h2>
            <p className={`${lead} mt-5`}>
              A phone photo is usually 3 to 4 MB. A few years of them won&apos;t fit in the free tier of
              most cloud services. Slide to see where yours would stop.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-foreground/50">
              With Telephotos the photos sit in your Telegram account, which has no overall limit. You
              still have Telegram&apos;s per-file limit of 2 GB, which a photo will never come near.
            </p>
          </div>
          <div className="reveal">
            <StorageMath />
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section id="privacy" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-28 sm:px-8 sm:py-36">
        <div className="reveal max-w-2xl">
          <p className={eyebrow}>Privacy</p>
          <h2 className={`${h2} mt-3`}>What we keep, and what we don&apos;t</h2>
          <p className={`${lead} mt-5`}>
            The gallery needs a few things from you to work. Here is all of it, without the legal wording.
          </p>
        </div>

        <div className="reveal mt-12">
          <UploadPath />
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="reveal rounded-[28px] border border-foreground/[0.07] bg-panel p-7 sm:p-9">
            <h3 className="text-lg font-medium">We keep</h3>
            <ul className="mt-6 space-y-4">
              {WE_KEEP.map((item) => (
                <li key={item} className="flex gap-3.5 text-[15px] leading-relaxed text-foreground/70">
                  <span className="mt-[3px] grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/15">
                    <Check className="h-3 w-3 text-primary" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal rounded-[28px] border border-foreground/[0.07] bg-panel p-7 sm:p-9">
            <h3 className="text-lg font-medium">We don&apos;t</h3>
            <ul className="mt-6 space-y-4">
              {WE_DONT.map((item) => (
                <li key={item} className="flex gap-3.5 text-[15px] leading-relaxed text-foreground/70">
                  <span className="mt-[3px] grid h-5 w-5 shrink-0 place-items-center rounded-full bg-foreground/[0.08]">
                    <Minus className="h-3 w-3 text-foreground/60" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          <Link href="/privacy" className={textLink}>
            Read the privacy policy
          </Link>
          <Link href="/delete-account" className={textLink}>
            How to delete your data
          </Link>
        </div>
      </section>

      {/* Limits */}
      <section id="limits" className="mx-auto max-w-6xl scroll-mt-24 px-5 sm:px-8">
        <div className="reveal grid gap-8 rounded-[32px] border border-foreground/[0.07] bg-panel p-7 sm:p-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <h2 className="text-[clamp(1.6rem,3vw,2.25rem)] font-medium tracking-[-0.03em]">Before you start</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-foreground/60">
              Telephotos is young. Here&apos;s what it can&apos;t do yet, so there are no surprises.
            </p>
          </div>
          <ul className="-my-4 divide-y divide-foreground/[0.07]">
            {LIMITS.map((item) => (
              <li key={item.text} className="flex items-start gap-4 py-4">
                <span className="mt-px inline-flex h-6 w-[68px] shrink-0 items-center justify-center rounded-full border border-foreground/10 text-[11px] text-foreground/60">
                  {item.tag}
                </span>
                <span className="text-[15px] leading-relaxed text-foreground/75">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-28 sm:px-8 sm:py-36">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className={eyebrow}>FAQ</p>
            <h2 className={`${h2} mt-3`}>Questions people ask</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-foreground/60">
              Something else?{" "}
              <Link href="/faq" className={textLink}>
                More answers
              </Link>{" "}
              or{" "}
              <Link href="/contact" className={textLink}>
                send us an email
              </Link>
              .
            </p>
          </div>
          <div className="border-t border-foreground/[0.08]">
            {FAQS.map((faq) => (
              <FAQItem key={faq.q} faq={faq} />
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="mx-auto max-w-6xl px-5 pb-28 sm:px-8">
        <div className="reveal group relative isolate overflow-hidden rounded-[32px] border border-foreground/[0.08] bg-panel px-6 pb-16 pt-14 text-center sm:px-12 sm:pt-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_50%_55%_at_50%_0%,hsl(var(--foreground)/0.07),transparent)]"
          />
          <PhotoFan />
          <h2 className={`${h2} mt-10`}>Start with one album</h2>
          <p className={`${lead} mx-auto mt-4 max-w-xl`}>
            Log in, make a channel, drop in a few photos. If it&apos;s not for you, end the session in
            Telegram and that&apos;s it.
          </p>
          <GetStarted className="mt-9" />
        </div>
      </section>
    </PublicPage>
  );
}
