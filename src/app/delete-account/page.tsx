import { PageHeader, Prose, PublicPage } from "@telephotos/components/PublicPage";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Delete your data",
  description: "How to remove your photos, end the Telegram session and have Telephotos delete your account details.",
  alternates: { canonical: "https://telephotos.app/delete-account" },
};

const EMAIL = "telephotos.app@gmail.com";
const DELETE_MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Telephotos: Delete my data")}&body=${encodeURIComponent(
  "Please delete the data Telephotos holds for my account.\n\nTelegram phone number or username:\n"
)}`;

export default function DeleteAccountPage() {
  return (
    <PublicPage>
      <PageHeader
        eyebrow="Your data"
        title="Delete your data"
        intro={
          <p>
            Your photos live in Telegram and your account details live with us, so leaving takes a couple
            of steps. Do the ones you need; they&apos;re independent.
          </p>
        }
      />
      <Prose>
        <h2 id="photos">1. Decide what happens to your photos</h2>
        <p>
          Your photos are in private channels on your Telegram account. We don&apos;t hold copies, so deleting
          your Telephotos account doesn&apos;t touch them.
        </p>
        <ul>
          <li>
            <strong>To keep them:</strong> do nothing. They stay in Telegram, where you can view and download
            them from any Telegram app.
          </li>
          <li>
            <strong>To delete them:</strong> before logging out, delete each album in Telephotos (the bin icon
            next to its name), or delete the channels in Telegram. Deleting an album deletes the channel and
            every photo in it from Telegram. This can&apos;t be undone.
          </li>
        </ul>

        <h2 id="logout">2. Log out</h2>
        <p>
          Open the account menu (your initials, top right) and choose <strong>Log out</strong>. This ends the
          Telegram session for Telephotos and removes it from our server, so we can no longer reach your
          Telegram account from that device. Repeat on every device you used.
        </p>

        <h2 id="telegram">3. Check Telegram&apos;s device list</h2>
        <p>
          In Telegram, go to <strong>Settings → Devices</strong> and end any Telephotos session that&apos;s
          still listed. This works even if you can&apos;t log in to Telephotos any more.
        </p>

        <h2 id="request">4. Ask us to delete your account details</h2>
        <p>
          Logging out removes the session, but we still hold your phone number, Telegram user ID and username,
          the list of channels you created and the details of your photos. To remove those, email us:
        </p>
        <p>
          <a
            href={DELETE_MAILTO}
            className="!no-underline inline-flex h-11 items-center rounded-full bg-foreground px-5 text-[15px] font-medium !text-background hover:bg-foreground/90"
          >
            Email a deletion request
          </a>
        </p>
        <p>
          Send it from any address and include your Telegram phone number or username. We delete the data
          within 30 days and reply to confirm. If we need to keep anything for a legal reason, we&apos;ll tell
          you what and why.
        </p>

        <h2 id="browser">5. Clear your browser (optional)</h2>
        <p>
          Logging out clears the login cookies. Your ad-cookie choice and thumbnail size stay in your browser
          until you clear site data for telephotos.app. The <Link href="/cookies">cookie policy</Link> lists
          everything stored.
        </p>
      </Prose>
    </PublicPage>
  );
}
