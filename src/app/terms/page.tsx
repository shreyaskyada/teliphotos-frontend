import { PageHeader, Prose, PublicPage } from "@telephotos/components/PublicPage";
import Link from "next/link";

const EMAIL = "telephotos.app@gmail.com";

export default function TermsOfService() {
  return (
    <PublicPage>
      <PageHeader
        eyebrow="Last updated December 26, 2026"
        title="Terms of service"
        intro={<p>The rules for using Telephotos. By using the Service you agree to them, so please read them.</p>}
      />
      <Prose>
        <h2 id="agreement">1. Agreement</h2>
        <p>
          These terms apply when you use Telephotos at telephotos.app (the &ldquo;Service&rdquo;). By using it
          you agree to these terms and to our <Link href="/privacy">privacy policy</Link>. If you don&apos;t
          agree, please don&apos;t use the Service.
        </p>

        <h2 id="service">2. What the Service does</h2>
        <p>Telephotos is a photo gallery that works with your Telegram account. It lets you:</p>
        <ul>
          <li>log in with your Telegram account;</li>
          <li>create private Telegram channels to use as albums;</li>
          <li>upload photos to those channels;</li>
          <li>browse, view, download and delete the photos in them.</li>
        </ul>
        <p>
          Your photos are stored in your own Telegram channels. We don&apos;t keep permanent copies and
          don&apos;t claim any ownership of them. Our servers handle your photos briefly to provide the
          Service, as the privacy policy explains.
        </p>

        <h2 id="unofficial">3. Not a Telegram product</h2>
        <p>
          Telephotos is an independent app built on the Telegram API. It isn&apos;t made, endorsed or
          sponsored by Telegram, and &ldquo;Telegram&rdquo; is a trademark of its owner. Telegram can change or
          restrict its API at any time, which may affect or end the Service.
        </p>

        <h2 id="eligibility">4. Who can use it</h2>
        <p>
          You must be at least 18 and allowed to use Telegram under Telegram&apos;s own terms. By using the
          Service you confirm both.
        </p>

        <h2 id="account">5. Your account and login</h2>
        <p>
          Logging in creates a Telegram session for Telephotos, which you can see and end in Telegram under
          Settings → Devices, or by logging out of Telephotos. You are responsible for:
        </p>
        <ul>
          <li>keeping your Telegram account and devices secure;</li>
          <li>everything done through your account;</li>
          <li>telling us promptly if you think someone else is using it.</li>
        </ul>
        <p>
          We never ask for your Telegram cloud password. We store the session Telegram issues so the Service
          can work, and use it only as the privacy policy describes.
        </p>

        <h2 id="conduct">6. What you agree not to do</h2>
        <ul>
          <li>Upload photos you don&apos;t own or don&apos;t have the right to use.</li>
          <li>
            Upload illegal content, including child sexual abuse material, intimate images shared without
            consent, or anything that infringes someone else&apos;s rights.
          </li>
          <li>Upload content that is harmful, threatening or obscene.</li>
          <li>Use the Service for spam, phishing or malware.</li>
          <li>Break Telegram&apos;s terms or any law that applies to you.</li>
          <li>Try to disrupt, overload, reverse-engineer or break into the Service.</li>
        </ul>
        <p>
          We may suspend access and report content to the authorities where the law requires it.
        </p>

        <h2 id="ip">7. Ownership</h2>
        <p>
          The Service itself, including its design and code, belongs to Telephotos. Your photos remain
          entirely yours. You give us only the limited permission needed to transfer, process and display them
          to you so the Service works.
        </p>

        <h2 id="copyright">8. Copyright and abuse reports</h2>
        <p>
          If you think content handled through the Service infringes your copyright or breaks the law, email{" "}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a> with a description of the work or content, where it appears,
          your contact details, and a statement that you believe in good faith the use isn&apos;t authorised
          and that your notice is accurate. Because photos are stored in users&apos; Telegram channels, you can
          also report them to Telegram. We may suspend accounts that repeatedly infringe.
        </p>

        <h2 id="storage">9. Storage is Telegram&apos;s</h2>
        <p>Your photos travel through our servers to your own Telegram channel. Telephotos does not:</p>
        <ul>
          <li>keep permanent copies or backups of your photos (temporary files and thumbnails are deleted automatically);</li>
          <li>manually look at, edit or curate your photos;</li>
          <li>share your photos with anyone, including advertisers.</li>
        </ul>
        <p>
          You manage your photos through your Telegram account. If you delete them in Telegram, they disappear
          from Telephotos too. Storage is subject to Telegram&apos;s limits and policies, such as file-size and
          rate limits, which can change.
        </p>

        <h2 id="telegram-risk">10. Your Telegram account</h2>
        <p>
          Your Telegram account is governed by Telegram&apos;s terms, not ours. Telegram may rate-limit,
          restrict or suspend accounts at its discretion, including accounts that upload a lot through
          third-party apps. We aren&apos;t responsible for what Telegram does with your account. Keep your own
          copy of anything you can&apos;t afford to lose.
        </p>

        <h2 id="ads">11. Ads</h2>
        <p>
          The Service is free and paid for by banner ads from third-party ad networks shown in the gallery. Ad
          networks only use cookies if you allow it; the <Link href="/cookies">cookie policy</Link> explains
          how to choose. We don&apos;t sell your data, and ads are never based on your photos. We aren&apos;t
          responsible for the content of third-party ads.
        </p>

        <h2 id="third-parties">12. Other services</h2>
        <p>
          The Service depends on Telegram and on other providers to run. Their own terms and policies apply to
          your use of them, and we aren&apos;t responsible for their practices.
        </p>

        <h2 id="disclaimer">13. No guarantees</h2>
        <p>
          The Service is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without warranties of any
          kind. We don&apos;t guarantee that it will be uninterrupted, error-free or secure, that photos in your
          Telegram channels will be preserved (Telegram stores them), or that it will suit your particular
          needs.
        </p>

        <h2 id="liability">14. Limitation of liability</h2>
        <p>
          As far as the law allows, Telephotos isn&apos;t liable for indirect, incidental, special,
          consequential or punitive damages, including loss of data, profits or goodwill, arising from your use
          of the Service. Nothing here limits liability that can&apos;t be limited by law.
        </p>

        <h2 id="termination">15. Ending your use</h2>
        <p>
          You can stop at any time by logging out and ending the Telephotos session in Telegram, and ask us to
          delete your data as described on <Link href="/delete-account">delete your data</Link>. We may suspend
          or end your access if you break these terms. When an account ends, we delete its data from our
          systems unless the law requires us to keep it. Your photos stay in your Telegram channels.
        </p>

        <h2 id="changes">16. Changes</h2>
        <p>
          We may update these terms. The date at the top shows the latest version. If you keep using the
          Service after a change, you accept the updated terms.
        </p>

        <h2 id="law">17. Governing law</h2>
        <p>
          These terms are governed by the laws of India, without regard to conflict-of-law rules. This
          doesn&apos;t remove any mandatory consumer protections you have where you live.
        </p>

        <h2 id="contact">18. Contact</h2>
        <p>
          Questions about these terms, and copyright or abuse reports: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </Prose>
    </PublicPage>
  );
}
