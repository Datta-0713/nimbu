import type { Metadata } from "next";
import Link from "next/link";
import { contact } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What information Nimboo House collects on this website, how it is used, and the choices you have.",
};

export default function PrivacyPage() {
  return (
    <main className="legal" data-nav="light">
      <div className="wrap">
        <div className="legal__inner">
          <p className="legal__eyebrow">Legal · 03</p>
          <h1 className="legal__title">Privacy Policy</h1>

          <div className="legal__body">
            <h2>1. The short version</h2>
            <p>
              This is a demonstration website. The booking form runs entirely in your browser, and we do not run
              advertising trackers or sell any data. If you email or call us directly, we keep only what we need to
              answer you and plan your stay.
            </p>

            <h2>2. Information we collect</h2>
            <ul>
              <li>
                <strong>Booking form:</strong> name, email, phone number, dates, guest count and any notes you type.
                On this site these are placed in the page address so the confirmation screen can display them. They are
                not sent to a server.
              </li>
              <li>
                <strong>Direct enquiries:</strong> anything you choose to share when you write to{" "}
                <a href={`mailto:${contact.email}`}>{contact.email}</a> or message us on WhatsApp.
              </li>
              <li>
                <strong>Hosting logs:</strong> like most websites, the hosting provider may record standard technical
                details such as browser type, device and requested page for security and performance.
              </li>
            </ul>

            <h2>3. How we use it</h2>
            <p>
              We use your details only to reply to your enquiry, hold a requested room in a live booking, prepare your
              suite and meet legal obligations such as guest registration. We do not send marketing emails without your
              consent.
            </p>

            <h2>4. Cookies and local storage</h2>
            <p>
              This site does not set analytics or advertising cookies. Your browser may keep basic preferences, and the
              booking reference is generated fresh each time you open the reservation page.
            </p>

            <h2>5. Sharing</h2>
            <p>
              We do not sell or trade your information. We share it only with service providers who help us run the house
              (for example, our booking records or a taxi arranged at your request), and only to the extent needed.
            </p>

            <h2>6. How long we keep it</h2>
            <p>
              Enquiry messages are kept for up to two years. Guest records for completed stays are kept as long as Indian
              hospitality and tax rules require, then deleted.
            </p>

            <h2>7. Your rights</h2>
            <p>
              Under India&apos;s Digital Personal Data Protection Act, 2023, you can ask us to show you the personal data
              we hold about you, correct it, or erase it where we are not required to keep it. Write to{" "}
              <a href={`mailto:${contact.email}`}>{contact.email}</a> and we will respond within 30 days.
            </p>

            <h2>8. Contact</h2>
            <p>
              Questions about this policy can go to {contact.email} or Nimboo House, 14 Gali No. 3, Brahmpuri, Amer Road,
              Jaipur 302002. See also our <Link href="/terms">terms</Link> and <Link href="/imprint">imprint</Link>.
            </p>

            <p className="legal__updated">Last updated: December 2026</p>
          </div>
        </div>
      </div>
    </main>
  );
}
