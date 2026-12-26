import { PageHeader, PublicPage } from "@telephotos/components/PublicPage";
import Link from "next/link";

const GROUPS = [
  {
    title: "The gallery",
    items: [
      ["Grouped by day", "Photos are sorted newest first and grouped under Today, Yesterday and the date you added them."],
      ["Rows that fit", "Each row is sized so photos keep their shape and fill the width, with no awkward cropping."],
      ["Three thumbnail sizes", "Small to skim thousands of photos, large to actually look at them. Your choice is remembered."],
      ["Date while you scroll", "A small label shows which day you're in as you scroll through a long album."],
    ],
  },
  {
    title: "Looking at a photo",
    items: [
      ["Big and quick", "The thumbnail shows straight away and a large version fades in. The next photos load in the background."],
      ["Swipe and zoom", "Swipe between photos, swipe down to close. Pinch, double-tap or scroll to zoom in."],
      ["Keyboard friendly", "Arrow keys to move, + and − to zoom, I for details, F for full screen, Esc to close."],
      ["Download", "Save the photo from the viewer in one click. The untouched original is always in your Telegram channel."],
    ],
  },
  {
    title: "Organising",
    items: [
      ["Channels as albums", "Each album is a private Telegram channel on your account. Create as many as you like."],
      ["Select a whole day", "Tick the circle next to a date to select every photo from that day. Or select all with ⌘A / Ctrl+A."],
      ["Delete in bulk", "Remove many photos at once. They're removed from Telegram too, after you confirm."],
      ["Long-press on phones", "Hold a photo to start selecting, the way your phone's own gallery works."],
    ],
  },
  {
    title: "Uploading",
    items: [
      ["Drop anywhere", "Drag photos onto any part of the page, or press Upload to pick them."],
      ["Big batches", "Add hundreds at once. A small panel shows progress for each file and lets you retry failures."],
      ["Originals kept", "The original file is stored untouched, alongside a smaller copy that looks right in Telegram chats."],
      ["Common formats", "JPEG, PNG, GIF and WebP."],
    ],
  },
];

export default function FeaturesPage() {
  return (
    <PublicPage>
      <PageHeader
        eyebrow="Features"
        title="What Telephotos does today"
        intro={
          <p>
            No roadmap promises on this page, only what works right now. For what&apos;s missing, see{" "}
            <Link href="/#limits" className="text-foreground/85 underline decoration-foreground/25 underline-offset-4">before you start</Link>.
          </p>
        }
      />

      <div className="mx-auto max-w-5xl space-y-16 px-5 pb-28 sm:px-8">
        {GROUPS.map((group) => (
          <section key={group.title} className="grid gap-6 border-t border-foreground/[0.08] pt-10 md:grid-cols-[14rem_1fr] md:gap-12">
            <h2 className="text-xl font-semibold tracking-tight">{group.title}</h2>
            <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {group.items.map(([name, description]) => (
                <div key={name}>
                  <dt className="font-medium text-foreground">{name}</dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed text-foreground/55">{description}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}

        <div className="rounded-2xl bg-panel p-8 text-center">
          <p className="text-lg font-semibold tracking-tight">Easier to try than to read about</p>
          <Link
            href="/login"
            className="mt-5 inline-flex h-11 items-center rounded-full bg-foreground px-6 text-[15px] font-medium text-background hover:bg-foreground/90"
          >
            Get started
          </Link>
        </div>
      </div>
    </PublicPage>
  );
}
