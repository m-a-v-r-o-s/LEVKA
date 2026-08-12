import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { BUSINESS, SITE_URL } from "@/lib/config";

const title = "Το ραντεβού καταχωρήθηκε";
const description = "Το αίτημα ραντεβού σας στάλθηκε επιτυχώς στο Levká Dental Studio.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: true },
  // See app/privacy/page.tsx: openGraph doesn't inherit-merge across segments,
  // so it must be set explicitly per page or this page shows the homepage's OG tags.
  openGraph: { title, description, url: `${SITE_URL}/thank-you`, type: "website" },
};

export default function ThankYouPage() {
  return (
    <PageShell>
      <section className="mx-auto flex max-w-container flex-col items-center px-5 py-24 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-petrol text-white">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <span className="eyebrow">Levká Dental Studio</span>
        <h1 className="mt-3 font-display text-4xl text-petrol-dark sm:text-5xl">
          Το αίτημά σας στάλθηκε!
        </h1>
        <p className="mt-4 max-w-md text-ink/65">
          Ευχαριστούμε. Θα επικοινωνήσουμε σύντομα μαζί σας τηλεφωνικά ή μέσω Viber για να
          επιβεβαιώσουμε το ραντεβού σας. Αν χρειάζεστε κάτι επείγον, καλέστε μας απευθείας.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`tel:${BUSINESS.phoneHref}`}
            className="rounded-full bg-petrol px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-petrol-dark"
          >
            Καλέστε μας {BUSINESS.phoneDisplay}
          </a>
          <Link href="/" className="text-sm font-medium text-ink/70 hover:text-petrol">
            Επιστροφή στην αρχική
          </Link>
        </div>
        <p className="mt-10 text-xs text-ink/40">
          Demo: τα στοιχεία αποθηκεύονται προσωρινά και εμφανίζονται στο /admin.
        </p>
      </section>
    </PageShell>
  );
}
