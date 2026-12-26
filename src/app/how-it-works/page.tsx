import { PageHeader, Prose, PublicPage } from "@telephotos/components/PublicPage";
import Link from "next/link";

export default function HowItWorksPage() {
  return (
    <PublicPage>
      <PageHeader
        eyebrow="Under the hood"
        title="How Telephotos works"
        intro={
          <p>
            What actually happens to your account and your photos, step by step. If you want the short
            version, it&apos;s on the <Link href="/#how" className="text-foreground/85 underline decoration-foreground/25 underline-offset-4">home page</Link>.
          </p>
        }
      />
      <Prose>
        <h2>1. Logging in</h2>
        <p>
          You enter your phone number and Telegram sends you a code, exactly like logging in on a new
          phone. Our server completes the login through Telegram&apos;s official API. Telegram then
          creates a session for Telephotos, which you can see in Telegram under{" "}
          <strong>Settings → Devices</strong>.
        </p>
        <p>
          That session is what lets Telephotos upload and load photos for you, including in the
          background while thumbnails are prepared. We store it on our server, encrypted, and only use it
          for the channels you manage in Telephotos. Ending it in Telegram, or logging out of Telephotos,
          cuts our access immediately.
        </p>

        <h2>2. Channels</h2>
        <p>
          When you create an album, Telephotos asks Telegram to create a new private channel with you as
          its only member. It shows up in your Telegram app like any other channel. Telephotos lists the
          channels it created for you; it doesn&apos;t browse the rest of your account.
        </p>

        <h2>3. Uploading</h2>
        <p>Your browser sends each photo to our server, which passes it on to the channel. Every photo is posted twice:</p>
        <ul>
          <li>
            <strong>The original file</strong>, untouched, posted as a document. This is your full-quality
            copy, with the same pixels and metadata you uploaded.
          </li>
          <li>
            <strong>A preview copy</strong>, posted as a regular photo and resized to at most 2560 pixels,
            so it looks normal when you scroll the channel in Telegram.
          </li>
        </ul>
        <p>
          The file is held on our server only while this happens, and deleted once Telegram has it.
          Uploads run a few at a time so large batches don&apos;t trip Telegram&apos;s rate limits.
        </p>

        <h2>4. Thumbnails and viewing</h2>
        <p>
          After an upload, a background job makes a small thumbnail and stores it with our storage
          provider (Cloudflare R2) so the grid loads quickly. Each thumbnail is deleted after about an hour
          and made again when needed.
        </p>
        <p>
          When you open a photo, our server fetches the large preview copy from Telegram and passes it
          to your browser. It isn&apos;t saved along the way. The untouched original stays in your channel,
          where you can download it from any Telegram app.
        </p>

        <h2>5. Deleting</h2>
        <p>
          Deleting photos in Telephotos deletes the messages in your Telegram channel, both the original
          and the preview. Deleting an album deletes the whole channel in Telegram. Neither can be undone,
          which is why the app asks first.
        </p>

        <h2>6. Logging out</h2>
        <p>
          Logging out tells Telegram to end the session and removes it from our server. Your photos stay
          in your channels. To also remove your account details from our server, follow the steps on{" "}
          <Link href="/delete-account">deleting your data</Link>.
        </p>

        <h2>What Telephotos is not</h2>
        <p>
          It isn&apos;t end-to-end encrypted: our server handles your photos briefly and holds a session
          for your account, as described above. It&apos;s also not made by Telegram. For the full list of
          what we store, read the <Link href="/privacy">privacy policy</Link>.
        </p>
      </Prose>
    </PublicPage>
  );
}
