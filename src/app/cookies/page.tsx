import { CookieChoice } from "@telephotos/components/Consent/CookieChoice";
import { PageHeader, Prose, PublicPage } from "@telephotos/components/PublicPage";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cookie policy",
  description: "Every cookie and browser storage item Telephotos uses, what it's for, and how to change your ad-cookie choice.",
  alternates: { canonical: "https://telephotos.app/cookies" },
};

export default function CookiePolicy() {
  return (
    <PublicPage>
      <PageHeader
        eyebrow="Last updated December 26, 2026"
        title="Cookie policy"
        intro={
          <p>
            The complete list of what Telephotos stores in your browser. Most of it is needed to keep you
            logged in. Ad cookies are only used if you say yes.
          </p>
        }
      />
      <Prose>
        <h2 id="choice">Your ad-cookie choice</h2>
        <p>You can change this whenever you like. It applies to this browser.</p>
        <CookieChoice />

        <h2 id="needed">Needed for the app to work</h2>
        <p>These can&apos;t be switched off, because without them you couldn&apos;t log in.</p>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>What it does</th>
              <th>Lasts</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>telephotos_access_token</td>
              <td>Cookie</td>
              <td>Proves you&apos;re logged in when the app talks to our server</td>
              <td>7 days</td>
            </tr>
            <tr>
              <td>telephotos_refresh_token</td>
              <td>Cookie</td>
              <td>Renews your login so you aren&apos;t logged out every day</td>
              <td>40 days</td>
            </tr>
            <tr>
              <td>Login phone number and code session</td>
              <td>Session storage</td>
              <td>Remembers your number between the two login steps</td>
              <td>Until you close the tab</td>
            </tr>
            <tr>
              <td>telephotos:ad-consent</td>
              <td>Local storage</td>
              <td>Remembers your answer to the ad-cookie question</td>
              <td>Until you change it</td>
            </tr>
          </tbody>
        </table>

        <h2 id="preferences">Preferences</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>What it does</th>
              <th>Lasts</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>telephotos:grid-density</td>
              <td>Local storage</td>
              <td>Remembers the thumbnail size you picked</td>
              <td>Until you clear site data</td>
            </tr>
          </tbody>
        </table>

        <h2 id="analytics">Analytics</h2>
        <p>
          We count page views with Vercel Web Analytics. It doesn&apos;t set cookies or build a profile of you.
        </p>

        <h2 id="ads">Advertising (only if you allow it)</h2>
        <p>
          If you allow ad cookies, the gallery loads banner ads from a third-party ad network. The ad network
          may set its own cookies and use similar technology to choose ads, limit how often you see them and
          count views and clicks. Those cookies belong to the ad network, and it decides how long they last.
          Ads are never based on your photos, and the ad network never receives your photos, phone number or
          Telegram session.
        </p>
        <p>
          If you say no, no ad scripts are loaded at all. You can also opt out of personalised ads from many
          networks at <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer">aboutads.info/choices</a>,
          or block third-party cookies in your browser settings.
        </p>

        <h2 id="more">More detail</h2>
        <p>
          The <Link href="/privacy">privacy policy</Link> explains everything else we store and your rights.
          Questions go to <a href="mailto:telephotos.app@gmail.com">telephotos.app@gmail.com</a>.
        </p>
      </Prose>
    </PublicPage>
  );
}
