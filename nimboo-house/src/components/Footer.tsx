import Link from "next/link";
import { ArrowUpRight } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer" data-nav="light">
      <div className="footer__top wrap">
        <div className="footer__col">
          <p className="footer__label">1 <span>Menu</span></p>
          <ul>
            <li><Link href="/suites">Suites</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer__col">
          <p className="footer__label">2 <span>Socials</span></p>
          <ul>
            <li><a href="https://www.instagram.com/" target="_blank" rel="noreferrer noopener">Instagram <ArrowUpRight width={12} height={12} /></a></li>
            <li><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer noopener">LinkedIn <ArrowUpRight width={12} height={12} /></a></li>
          </ul>
        </div>
        <div className="footer__col footer__col--contact">
          <p className="footer__label">3 <span>Contact</span></p>
          <ul>
            <li><a href="mailto:hello@nimboohouse.in">hello@nimboohouse.in</a></li>
            <li><a href="tel:+919829045120">+91 98290 45120</a></li>
          </ul>
        </div>
      </div>

      <div className="footer__giant" aria-hidden="true">NIMBOO HOUSE</div>

      <div className="footer__bottom wrap">
        <span>© 2026 Nimboo House · All rights reserved</span>
        <span className="footer__legal">
          <Link href="/imprint">Imprint</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy</Link>
        </span>
        <span className="footer__made">Made with love in Jaipur</span>
      </div>
    </footer>
  );
}
