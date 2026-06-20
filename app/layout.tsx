import type { Metadata } from "next";
import { EB_Garamond, Inter } from "next/font/google";
import "./globals.css";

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

export const metadata: Metadata = {
  title: "Levká Dental Studio | Οδοντιατρείο Γλυφάδα",
  description:
    "Σύγχρονο οδοντιατρείο στη Γλυφάδα. Αισθητική οδοντιατρική, εμφυτεύματα, Invisalign. Online ραντεβού. Συμβεβλημένο με ΕΟΠΥΥ & ιδιωτικές ασφάλειες.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="el" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
