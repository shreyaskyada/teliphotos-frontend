import { PageHeader, Prose, PublicPage } from "@telephotos/components/PublicPage";
import Link from "next/link";

const EMAIL = "telephotos.app@gmail.com";

export default function PrivacyPolicy() {
  return (
    <PublicPage>
      <PageHeader
        eyebrow="Last updated December 26, 2026"
        title="Privacy policy"
        intro={
          <p>
            This explains what Telephotos stores, why, for how long, who else is involved, and what you can
            ask us to do with it. We&apos;ve tried to keep it readable.
          </p>
        }
      />
      <Prose>
        <div className="rounded-2xl border border-foreground/10 bg-panel p-6 text-[15px]">
          <p className="!mt-0 font-medium text-foreground">The short version</p>
          <ul>
            <li>Your photos are stored in your own Telegram channels. We don&apos;t keep copies.</li>
            <li>
              We store your phone number, your Telegram user ID and username, an encrypted Telegram login
              session, and basic details about your channels and photos.
            </li>
            <li>Uploads pass through our server and are deleted once Telegram has them. Thumbnails are deleted after about an hour.</li>
            <li>Ads only load if you allow ad cookies. Your photos are never used for ads or AI training, and we don&apos;t sell data.</li>
            <li>
              You can log out, end the session in Telegram, and ask us to delete everything. See{" "}
              <Link href="/delete-account">delete your data</Link>.
            </li>
          </ul>
        </div>

        <h2 id="who">1. Who we are</h2>
        <p>
          Telephotos (&ldquo;we&rdquo;, &ldquo;us&rdquo;) runs the website and web app at telephotos.app (the
          &ldquo;Service&rdquo;) and decides how the personal data described here is used. You can reach us
          at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
        <p>
          Telephotos is an independent app built on the Telegram API. It isn&apos;t made, endorsed or
          sponsored by Telegram. Your use of Telegram itself is covered by{" "}
          <a href="https://telegram.org/privacy" target="_blank" rel="noopener noreferrer">Telegram&apos;s privacy policy</a>.
        </p>

        <h2 id="collect">2. What we collect</h2>
        <h3>Account details</h3>
        <p>
          When you log in: your phone number, and the Telegram user ID and username Telegram returns. We use
          these to recognise you and keep your channels attached to your account.
        </p>
        <h3>Your Telegram login session</h3>
        <p>
          Logging in creates a Telegram session for Telephotos, like logging in on a new device. We store it
          on our server, encrypted, so the Service can act for you, including in the background (for example,
          to make thumbnails after an upload). A Telegram session technically gives access to your account.
          We only use it to create, list and delete the channels you manage in Telephotos, and to upload,
          list, download and delete photos in those channels. We don&apos;t read your chats, contacts or any
          messages outside those channels. You can end the session at any time by logging out, or in
          Telegram under Settings → Devices.
        </p>
        <h3>Channel and photo details</h3>
        <p>
          For channels you create through Telephotos: the channel ID, the access value Telegram issues for
          it, and its name. For photos: Telegram message and file IDs, file type, dimensions and upload time.
          This is what lets us show your gallery.
        </p>
        <h3>Photos while they&apos;re being handled</h3>
        <p>
          When you upload, the file passes through our server on its way to Telegram and is briefly saved to
          disk while it&apos;s sent (and, where needed, while a preview copy is made). It&apos;s deleted once
          the upload finishes. When you open a photo, our server fetches it from Telegram and passes it to
          your browser without saving it. To keep the grid fast, we make small thumbnails and store them with
          our storage provider; each one is deleted automatically after about an hour. All of this is
          automated. Nobody views your photos.
        </p>
        <h3>Technical data</h3>
        <p>
          Like most websites, our servers record technical information such as IP address, browser and device
          type, the requests made and error details. We use it to keep the Service running, investigate
          problems and prevent abuse. We also count page views with Vercel Web Analytics, which doesn&apos;t use
          cookies.
        </p>
        <h3>Things stored in your browser</h3>
        <p>
          Login cookies, your ad-cookie choice and small preferences such as thumbnail size. The{" "}
          <Link href="/cookies">cookie policy</Link> lists each one.
        </p>
        <h3>Emails you send us</h3>
        <p>If you email us, we keep the conversation so we can reply and follow up.</p>

        <h2 id="use">3. How we use it, and why we&apos;re allowed to</h2>
        <table>
          <thead>
            <tr>
              <th>What for</th>
              <th>Legal basis (where the law asks for one)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Logging you in, uploading, showing and deleting your photos</td>
              <td>Providing the Service you asked for (contract)</td>
            </tr>
            <tr>
              <td>Making thumbnails so the gallery is usable</td>
              <td>Providing the Service (contract)</td>
            </tr>
            <tr>
              <td>Security, preventing abuse, fixing errors</td>
              <td>Our legitimate interest in a working, safe Service</td>
            </tr>
            <tr>
              <td>Counting page views to improve the Service</td>
              <td>Legitimate interest (no cookies, no profiles)</td>
            </tr>
            <tr>
              <td>Loading ads that use cookies</td>
              <td>Your consent, which you can withdraw at any time</td>
            </tr>
            <tr>
              <td>Answering your emails and requests</td>
              <td>Legitimate interest, or a legal obligation for rights requests</td>
            </tr>
            <tr>
              <td>Meeting legal requirements</td>
              <td>Legal obligation</td>
            </tr>
          </tbody>
        </table>
        <p>We don&apos;t sell personal data, and we never use your photos for advertising or to train AI models.</p>

        <h2 id="ads">4. Ads and cookies</h2>
        <p>
          Telephotos is free because the gallery shows banner ads from third-party ad networks. The first time
          ads could appear, we ask whether those partners may use cookies. If you say no, no ad scripts are
          loaded. If you say yes, ad networks may use cookies and similar technology to choose and measure
          ads, including based on your visits to other websites. Ads are never chosen based on your photos,
          and ad partners never receive your photos, your Telegram session or your phone number.
        </p>
        <p>
          You can change your choice at any time from <strong>Cookie settings</strong> in the account menu, or
          on the <Link href="/cookies">cookie policy</Link> page. You can also opt out of personalised ads from
          many networks at{" "}
          <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer">aboutads.info/choices</a>{" "}
          and{" "}
          <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener noreferrer">youronlinechoices.eu</a>.
        </p>

        <h2 id="share">5. Who else is involved</h2>
        <ul>
          <li>
            <strong>Telegram</strong>, to log you in and to store and fetch the photos in your channels.
          </li>
          <li>
            <strong>Infrastructure providers</strong> that run the Service for us: website hosting and analytics
            (Vercel), server hosting, our database and job queue, and Cloudflare for temporary thumbnail
            storage. They only process data on our instructions.
          </li>
          <li>
            <strong>Ad networks</strong>, only if you allow ad cookies, and only as described in section 4.
          </li>
          <li>
            <strong>Authorities</strong>, if the law requires it, or to protect the safety of users, the public
            or the Service.
          </li>
        </ul>

        <h2 id="transfers">6. Where data is processed</h2>
        <p>
          Our providers may store and process data in countries other than yours, including outside India,
          the European Economic Area and the UK. Where the law requires it, we rely on the safeguards those
          providers offer for international transfers, such as standard contractual clauses.
        </p>

        <h2 id="retention">7. How long we keep it</h2>
        <table>
          <thead>
            <tr>
              <th>Data</th>
              <th>Kept for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Telegram login session</td>
              <td>Until you log out on that device, or the session is ended in Telegram</td>
            </tr>
            <tr>
              <td>Account, channel and photo details</td>
              <td>While your account exists, or until you ask us to delete them</td>
            </tr>
            <tr>
              <td>Uploaded files on our server</td>
              <td>Until the upload to Telegram finishes</td>
            </tr>
            <tr>
              <td>Thumbnails</td>
              <td>About one hour</td>
            </tr>
            <tr>
              <td>Server logs</td>
              <td>As long as needed to investigate errors and abuse</td>
            </tr>
            <tr>
              <td>Emails with us</td>
              <td>As long as needed to handle your request</td>
            </tr>
          </tbody>
        </table>
        <p>
          Photos in your Telegram channels are yours to manage in Telegram. They stay there until you delete
          them, whether or not you use Telephotos.
        </p>

        <h2 id="security">8. Security</h2>
        <p>
          Connections to the Service use HTTPS. Telegram sessions are encrypted at rest, access to our systems
          is restricted, and temporary files and thumbnails are deleted automatically. No system is perfectly
          secure, and Telephotos is not end-to-end encrypted. If a breach affects your personal data, we will
          tell you and the relevant authorities where the law requires it.
        </p>

        <h2 id="rights">9. Your rights</h2>
        <p>
          Depending on where you live (for example under the EU or UK GDPR, or India&apos;s Digital Personal
          Data Protection Act, 2023), you can ask us to:
        </p>
        <ul>
          <li>tell you what personal data we hold about you and give you a copy;</li>
          <li>correct data that&apos;s wrong;</li>
          <li>delete your data;</li>
          <li>restrict or object to how we use it;</li>
          <li>give you your data in a portable format;</li>
          <li>withdraw consent, for example for ad cookies, without affecting anything done before.</li>
        </ul>
        <p>
          Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> from any address and tell us your Telegram phone number
          or username so we can find your account. We reply within 30 days. You can also complain to your
          data protection authority, such as your EU or UK supervisory authority or the Data Protection Board
          of India.
        </p>

        <h2 id="children">10. Age limit</h2>
        <p>
          Telephotos is only for people aged 18 or over. We don&apos;t knowingly collect data from anyone
          younger, and we delete it if we find out we have.
        </p>

        <h2 id="changes">11. Changes</h2>
        <p>
          If we change this policy, we&apos;ll update the date at the top. If a change affects you
          significantly, we&apos;ll also let you know in the app before it takes effect.
        </p>

        <h2 id="contact">12. Contact and grievances</h2>
        <p>
          For questions, requests or complaints about your data, including grievances under Indian law, email{" "}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. We aim to acknowledge messages within a few days and resolve
          them within 30 days.
        </p>
      </Prose>
    </PublicPage>
  );
}
