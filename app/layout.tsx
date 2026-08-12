import type { Metadata } from "next";
import { EB_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { BUSINESS, SITE_URL } from "@/lib/config";
import CookieConsent from "@/components/CookieConsent";
import Analytics from "@/components/Analytics";

const display = EB_Garamond({
  subsets: ["latin", "greek"],
  weight: ["400", "600"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin", "greek"],
  variable: "--font-sans",
  display: "swap",
});

const title = "Levká Dental Studio | Οδοντιατρείο Γλυφάδα";
const description =
  "Σύγχρονο οδοντιατρείο στη Γλυφάδα. Αισθητική οδοντιατρική, εμφυτεύματα, Invisalign. Online ραντεβού. Συμβεβλημένο με ΕΟΠΥΥ & ιδιωτικές ασφάλειες.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | Levká Dental Studio" },
  description,
  keywords: [
    "οδοντίατρος Γλυφάδα",
    "οδοντιατρείο Γλυφάδα",
    "εμφυτεύματα Γλυφάδα",
    "Invisalign Αθήνα",
    "λεύκανση δοντιών",
    "ΕΟΠΥΥ οδοντίατρος",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: BUSINESS.name,
    locale: "el_GR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="el" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans">
        {children}
        <CookieConsent lang="el" />
        <Analytics />
      </body>
    </html>
  );
}
