import { FAQItem } from "@telephotos/components/FAQItem";
import { PageHeader, PublicPage } from "@telephotos/components/PublicPage";
import Link from "next/link";

const SECTIONS: { title: string; faqs: { q: string; a: string }[] }[] = [
  {
    title: "The basics",
    faqs: [
      {
        q: "What is Telephotos?",
        a: "A photo gallery for your Telegram account. Your photos are stored in private channels on your own account, and Telephotos shows them as a grid grouped by day, with a full-screen viewer, bulk upload and bulk delete.",
      },
      {
        q: "Is it really free? Who pays for the servers?",
        a: "Yes. The gallery shows a few ads and they pay for the servers. You choose whether ad partners may use cookies. If you say no, no ads are loaded at all.",
      },
      {
        q: "Is Telephotos made by Telegram?",
        a: "No. It's an independent app that uses Telegram's public API. Telegram doesn't make, endorse or sponsor it.",
      },
      {
        q: "Do I need to install anything?",
        a: "No. It runs in any modern browser on a phone or a computer.",
      },
    ],
  },
  {
    title: "Your account and privacy",
    faqs: [
      {
        q: "Is it safe to log in with my phone number?",
        a: "It works the same way as logging in to Telegram on a new phone: Telegram sends you a code. Telephotos then appears in Telegram under Settings → Devices, where you can end it at any time. Telephotos never asks for your Telegram cloud password.",
      },
      {
        q: "Can you see my photos?",
        a: "Nobody at Telephotos looks at your photos, and we don't keep copies. Uploads pass through our server on the way to Telegram and are deleted when the upload finishes. Thumbnails are kept for about an hour so the grid loads quickly. Telephotos isn't end-to-end encrypted: our server holds an encrypted login session for your account so it can work for you.",
      },
      {
        q: "Can I use Telephotos on more than one device?",
        a: "Yes. Each device you log in from gets its own Telegram session, and logging out on one doesn't affect the others.",
      },
      {
        q: "How do I delete my account?",
        a: "Log out, end the session in Telegram, and email us to remove the account details we hold. The delete-your-data page walks through it. Your photos stay in Telegram unless you delete them there.",
      },
    ],
  },
  {
    title: "Photos and storage",
    faqs: [
      {
        q: "Does Telephotos compress my photos?",
        a: "The original file is stored untouched in your channel. Telegram also gets a smaller copy (up to 2560 pixels) so the photo looks normal in a chat, and that copy is what the gallery shows when you open a photo. You can download the original from any Telegram app.",
      },
      {
        q: "Which files can I upload?",
        a: "JPEG, PNG, GIF and WebP. Telegram also has rules for photos: width plus height can't exceed 10,000 pixels, and the long side can't be more than 20 times the short side. Files outside those limits are flagged before they upload.",
      },
      {
        q: "Is there really no storage limit?",
        a: "Telegram doesn't limit how much you store in total. Single files can be up to 2 GB, or 4 GB with Telegram Premium. Telegram can rate-limit accounts that upload very large amounts very quickly, which is why Telephotos uploads a few files at a time.",
      },
      {
        q: "Can I use channels I already have in Telegram?",
        a: "Not yet. Telephotos shows the channels you create in Telephotos.",
      },
      {
        q: "Where do my photos show up in Telegram?",
        a: "Each album is a channel in your Telegram chat list. Every photo appears there twice: once as the original file and once as a regular photo.",
      },
      {
        q: "If I delete something in Telephotos, is it gone from Telegram too?",
        a: "Yes. Deleting photos removes both copies from the channel, and deleting an album deletes the whole channel. Neither can be undone, so the app asks you to confirm.",
      },
      {
        q: "What happens if I stop using Telephotos?",
        a: "Nothing is lost. Your photos are in your Telegram channels, not with us, so they stay where they are.",
      },
    ],
  },
];

export default function FAQPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SECTIONS.flatMap((s) => s.faqs).map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <PublicPage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader
        eyebrow="FAQ"
        title="Questions and answers"
        intro={<p>Straight answers about how Telephotos works, what it stores, and what it can&apos;t do yet.</p>}
      />
      <div className="mx-auto max-w-3xl space-y-14 px-5 pb-28 sm:px-8">
        {SECTIONS.map((section) => (
          <section key={section.title}>
            <h2 className="text-sm font-medium text-foreground/45">{section.title}</h2>
            <div className="mt-3 border-t border-foreground/[0.08]">
              {section.faqs.map((faq) => (
                <FAQItem key={faq.q} faq={faq} large />
              ))}
            </div>
          </section>
        ))}
        <p className="text-[15px] text-foreground/55">
          Didn&apos;t find it?{" "}
          <Link href="/contact" className="text-foreground/85 underline decoration-foreground/25 underline-offset-4">
            Email us
          </Link>
          .
        </p>
      </div>
    </PublicPage>
  );
}
