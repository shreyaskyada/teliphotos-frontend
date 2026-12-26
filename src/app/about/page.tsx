import { PageHeader, Prose, PublicPage } from "@telephotos/components/PublicPage";
import Link from "next/link";

export default function AboutPage() {
  return (
    <PublicPage>
      <PageHeader
        eyebrow="About"
        title="Why Telephotos exists"
        intro={
          <p>
            Telegram will store as many photos as you give it. Finding one from two summers ago in a chat
            is another matter. Telephotos is the gallery that storage was missing.
          </p>
        }
      />
      <Prose>
        <h2>The idea</h2>
        <p>
          Phones fill up, and the free tiers of the big photo services fill up soon after. Meanwhile a lot
          of people already have a Telegram account with no storage limit, and they use it as a dumping
          ground for photos because it&apos;s free. The files are safe there. Looking at them is the
          problem: a channel is a long scroll of messages, not a library.
        </p>
        <p>
          Telephotos keeps the storage where it is and puts a proper gallery on top of it. Your photos
          stay in private channels on your own Telegram account. Telephotos shows them as a grid grouped
          by day, opens them full screen, and lets you upload and delete in bulk.
        </p>

        <h2>What it is not</h2>
        <ul>
          <li>
            <strong>Not a Telegram product.</strong> Telephotos is independent and uses Telegram&apos;s
            public API. Telegram doesn&apos;t make, endorse or sponsor it.
          </li>
          <li>
            <strong>Not a place your photos live.</strong> We don&apos;t keep copies. If Telephotos
            disappeared tomorrow, your photos would still be in your Telegram channels.
          </li>
          <li>
            <strong>Not a backup guarantee.</strong> Storage is Telegram&apos;s, so it follows
            Telegram&apos;s rules. Keep a second copy of anything you can&apos;t afford to lose.
          </li>
        </ul>

        <h2>How it pays for itself</h2>
        <p>
          The gallery shows a small number of ads, and that covers the servers. Nobody pays to use it, your
          data isn&apos;t sold, and ads are never chosen based on your photos. You can say no to ad cookies
          and keep using everything.
        </p>

        <h2>What&apos;s on the list</h2>
        <p>
          Favorites and tags are the next things being built. Video support and search are on the list
          after that. If something would make Telephotos more useful to you, say so: suggestions really do
          change the order.
        </p>

        <h2>Get in touch</h2>
        <p>
          Questions, bugs and ideas all go to the same place:{" "}
          <a href="mailto:telephotos.app@gmail.com">telephotos.app@gmail.com</a>. You can also use the{" "}
          <Link href="/contact">contact page</Link>, which has shortcuts for the common requests.
        </p>
      </Prose>
    </PublicPage>
  );
}
