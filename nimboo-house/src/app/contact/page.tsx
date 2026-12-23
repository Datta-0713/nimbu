import type { Metadata } from "next";
import { ArrowUpRight, Mail, Phone, Pin } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import ParallaxImage from "@/components/home/ParallaxImage";
import { contact } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions about a stay, a group booking or a slow month in Jaipur? Write to Nimboo House at hello@nimboohouse.in or call +91 98290 45120.",
};

export default function ContactPage() {
  return (
    <main className="page-contact">
      <section className="contact-hero" data-nav="dark">
        <div className="wrap contact-hero__inner">
          <Reveal>
            <p className="eyebrow">We usually reply within a day</p>
            <h1 className="contact-hero__title">
              Planning a slow week in Jaipur, a family reunion, or simply curious whether the courtyard gets morning sun?{" "}
              <a href={`mailto:${contact.email}`} data-cursor="hover">Write to us</a> or{" "}
              <a href={`tel:${contact.phoneHref}`} data-cursor="hover">give us a ring</a> — a real person answers.
            </h1>
          </Reveal>
          <Reveal className="contact-hero__details" delay={0.15}>
            <a href={`mailto:${contact.email}`} className="contact-card" data-cursor="hover">
              <Mail width={18} height={18} /><span><small>Email</small><strong>{contact.email}</strong></span><ArrowUpRight width={15} height={15} />
            </a>
            <a href={`tel:${contact.phoneHref}`} className="contact-card" data-cursor="hover">
              <Phone width={18} height={18} /><span><small>Phone / WhatsApp</small><strong>{contact.phone}</strong></span><ArrowUpRight width={15} height={15} />
            </a>
            <div className="contact-card contact-card--static">
              <Pin width={18} height={18} /><span><small>Find us</small><strong>14 Gali No. 3, Brahmpuri, Jaipur</strong></span>
            </div>
          </Reveal>
        </div>
      </section>

      <ParallaxImage src="/images/gallery-4.jpg" alt="An arched seat looking out over the rooftops of Brahmpuri" chips={["Brahmpuri", "Our lane"]} />
    </main>
  );
}
