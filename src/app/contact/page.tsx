import { CopyEmail } from "@telephotos/components/Landing/CopyEmail";
import { PageHeader, PublicPage } from "@telephotos/components/PublicPage";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const EMAIL = "telephotos.app@gmail.com";

// Each opens the visitor's email app with a subject and a few prompts filled in
const TOPICS = [
  {
    title: "Something isn't working",
    hint: "Upload errors, login problems, photos not loading.",
    subject: "Bug report",
    body: "What happened:\n\nWhat I expected:\n\nDevice and browser:\n",
  },
  {
    title: "An idea or request",
    hint: "Features you'd use, things that annoy you.",
    subject: "Feature idea",
    body: "",
  },
  {
    title: "Delete my data",
    hint: "Remove your account details from our servers.",
    subject: "Delete my data",
    body: "Please delete the data Telephotos holds for my account.\n\nTelegram phone number or username:\n",
  },
  {
    title: "Privacy question",
    hint: "What we store, access requests, corrections.",
    subject: "Privacy question",
    body: "",
  },
  {
    title: "Copyright or abuse report",
    hint: "Content you believe breaks the law or our terms.",
    subject: "Copyright or abuse report",
    body: "What the content is and where it appears:\n\nWhy it should be removed:\n\nYour contact details:\n",
  },
];

const mailto = (subject: string, body: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(`Telephotos: ${subject}`)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export default function ContactPage() {
  return (
    <PublicPage>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        intro={<p>Everything goes to one inbox. Pick a topic below and your email app opens with the subject filled in.</p>}
      />

      <div className="mx-auto max-w-3xl px-5 pb-28 sm:px-8">
        <div className="flex flex-col gap-4 rounded-2xl border border-foreground/10 bg-panel p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-sm text-foreground/50">Email</p>
            <a href={`mailto:${EMAIL}`} className="mt-1 block break-all text-xl font-semibold tracking-tight text-foreground hover:underline sm:text-2xl">
              {EMAIL}
            </a>
          </div>
          <CopyEmail email={EMAIL} />
        </div>

        <h2 className="mt-14 text-lg font-semibold tracking-tight">What is it about?</h2>
        <ul className="mt-4 divide-y divide-foreground/[0.08] border-y border-foreground/[0.08]">
          {TOPICS.map((topic) => (
            <li key={topic.title}>
              <a
                href={mailto(topic.subject, topic.body)}
                className="group flex items-center justify-between gap-6 py-5"
              >
                <span>
                  <span className="block font-medium text-foreground">{topic.title}</span>
                  <span className="mt-0.5 block text-sm text-foreground/50">{topic.hint}</span>
                </span>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-foreground/30 transition-colors group-hover:text-foreground"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-[15px] leading-relaxed text-foreground/55">
          Many answers are already in the <Link href="/faq" className="text-foreground/85 underline decoration-foreground/25 underline-offset-4">FAQ</Link>.
          For anything about your data, the <Link href="/privacy" className="text-foreground/85 underline decoration-foreground/25 underline-offset-4">privacy policy</Link> explains
          what we store and for how long.
        </p>
      </div>
    </PublicPage>
  );
}
