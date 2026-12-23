import type { Metadata } from "next";
import Link from "next/link";
import { contact } from "@/lib/data";

export const metadata: Metadata = {
  title: "Imprint",
  description: "Who runs Nimboo House, where to find the haveli in Brahmpuri, Jaipur, and how to reach us.",
};

export default function ImprintPage() {
  return (
    <main className="legal" data-nav="light">
      <div className="wrap">
        <div className="legal__inner">
          <p className="legal__eyebrow">Legal · 01</p>
          <h1 className="legal__title">Imprint</h1>

          <div className="legal__body">
            <h2>Who we are</h2>
            <p>
              Nimboo House is a family-run heritage guesthouse in Brahmpuri, Jaipur, Rajasthan. The house was built in 1906
              and has been restored and run by the same family since 2021.
            </p>
            <p>
              <strong>Nimboo House</strong>
              <br />
              14 Gali No. 3, Brahmpuri
              <br />
              Amer Road, Jaipur 302002
              <br />
              Rajasthan, India
            </p>
            <p>
              Email: <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <br />
              Phone / WhatsApp: <a href={`tel:${contact.phoneHref}`}>{contact.phone}</a>
            </p>

            <h2>Responsible for the content</h2>
            <p>
              Meera Rathore, host and proprietor, at the address above. Guests arriving after 9:00 pm are asked to call or
              message ahead so someone is at the gate to let you in.
            </p>

            <h2>About this website</h2>
            <p>
              This site is a demonstration hospitality project built for learning and portfolio purposes. It is
              inspired by the layout and feel of Casa Momo (casamomo.at); all copy, imagery, code and branding here are
              original to Nimboo House. The reservation flow is simulated: no payment is collected and no room is
              actually held.
            </p>

            <h2>Liability for links</h2>
            <p>
              We link to a few outside pages such as maps and review profiles for your convenience. We do not control
              those sites and are not responsible for their content or privacy practices.
            </p>

            <h2>Copyright</h2>
            <p>
              Unless noted otherwise, the text and design of this site belong to Nimboo House. Photographs are credited in
              the project&apos;s asset notes and remain the property of their respective photographers and licensors.
            </p>

            <p className="legal__updated">Last updated: December 2026</p>
          </div>
        </div>
      </div>
    </main>
  );
}
