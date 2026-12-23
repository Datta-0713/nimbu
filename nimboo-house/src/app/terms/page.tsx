import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Booking terms, check-in times, cancellation policy and house rules for stays at Nimboo House, Jaipur.",
};

export default function TermsPage() {
  return (
    <main className="legal" data-nav="light">
      <div className="wrap">
        <div className="legal__inner">
          <p className="legal__eyebrow">Legal · 02</p>
          <h1 className="legal__title">Terms &amp; Conditions</h1>

          <div className="legal__body">
            <h2>1. About these terms</h2>
            <p>
              These terms describe how stays at Nimboo House are offered and booked. By sending a reservation request
              through this website you agree to the points below. Please read them together with our{" "}
              <Link href="/privacy">privacy policy</Link>.
            </p>

            <h2>2. Rates and taxes</h2>
            <p>
              All rates are in Indian Rupees (INR) per suite, per night, and include breakfast, Wi-Fi, filtered water and
              daily housekeeping. Applicable GST is shown separately at checkout. Rates are for the number of guests shown
              in the booking form; extra mattresses for children may be arranged on request.
            </p>

            <h2>3. Reservations and the demo flow</h2>
            <p>
              The booking pages on this site are a demonstration. When you submit a request you receive a reference code
              in your browser, but nothing is charged, no room is held and no details leave your device. In a live stay,
              our team would reply within 24 hours to confirm availability and share payment options such as UPI, bank
              transfer or card.
            </p>

            <h2>4. Check-in and check-out</h2>
            <ul>
              <li>Check-in from 2:00 pm; check-out by 11:00 am.</li>
              <li>Early check-in and late check-out depend on the day&apos;s arrivals and can be requested in advance.</li>
              <li>Please carry a valid government photo ID for every adult guest.</li>
            </ul>

            <h2>5. Cancellations</h2>
            <p>
              For a live booking, cancellations made more than seven days before arrival are free of charge. Within seven
              days, the first night is charged. If your travel plans change, tell us as early as you can and we will do
              our best to move your dates.
            </p>

            <h2>6. House rules</h2>
            <ul>
              <li>Quiet hours in the courtyard and on the terrace are from 10:00 pm to 7:00 am.</li>
              <li>Smoking is not permitted inside suites; ask us for the terrace corner.</li>
              <li>Children are welcome. Cots, high chairs and a nanny referral are available on request.</li>
              <li>Well-behaved pets can stay in select ground-floor suites if agreed in advance.</li>
            </ul>

            <h2>7. Damage and liability</h2>
            <p>
              We are a small heritage house, so we ask guests to treat the lime plaster, stone floors and furniture with
              care. Accidental damage should be reported to the host; we will only ever ask for the reasonable cost of
              repair. Nimboo House is not liable for valuables left in rooms, though each suite has a lockable cupboard.
            </p>

            <h2>8. Governing law</h2>
            <p>
              These terms are governed by the laws of India, and any dispute will be subject to the jurisdiction of the
              courts of Jaipur, Rajasthan.
            </p>

            <p className="legal__updated">Last updated: December 2026</p>
          </div>
        </div>
      </div>
    </main>
  );
}
