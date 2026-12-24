import { Geist } from "next/font/google";

import Footer from "@/components/layout/Footer";

import "./globals.scss";

/* ==============================
   GOOGLE FONT
============================== */

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

/* ==============================
   WEBSITE METADATA
============================== */

export const metadata = {
  title: "Campus Call India | Find Your Ideal College",

  description:
    "Explore colleges, universities and courses across India. Discover your academic options and get admission guidance with Campus Call India.",

  applicationName: "Campus Call India",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Campus Call India",
    description:
      "Find the right college, explore courses and shape your academic future.",
    siteName: "Campus Call India",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Campus Call India",
    description:
      "Explore colleges, courses and admission opportunities across India.",
  },
};

/* ==============================
   ROOT LAYOUT
============================== */

export default function RootLayout({
  children,
}) {
  return (
    <html lang="en-IN">

      <body
        id="cci-page-top"
        className={geist.variable}
        suppressHydrationWarning
      >

        {children}

        <Footer />

      </body>

    </html>
  );
}