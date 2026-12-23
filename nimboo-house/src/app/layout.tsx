import type { Metadata, Viewport } from "next";
import "./globals.css";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: {
    default: "Nimboo House — Heritage Suites in Jaipur",
    template: "%s · Nimboo House Jaipur",
  },
  description:
    "Nine hand-restored suites in a 1906 haveli in Brahmpuri, Jaipur. Lime-washed rooms, a neem-shaded courtyard and breakfast made from the morning market.",
  metadataBase: new URL("https://nimboohouse.in"),
  openGraph: {
    title: "Nimboo House — Heritage Suites in Jaipur",
    description: "An old haveli, a little lime plaster and a lot of unhurried afternoon light.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0D1B16",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>
        <Loader />
        <SmoothScroll />
        <Cursor />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
