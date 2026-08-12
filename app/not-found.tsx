import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Η σελίδα δεν βρέθηκε",
  description: "Η σελίδα που ψάχνετε δεν υπάρχει ή έχει μετακινηθεί.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <PageShell>
      <section className="mx-auto flex max-w-container flex-col items-center px-5 py-24 text-center">
        <span className="eyebrow">404</span>
        <h1 className="mt-3 font-display text-4xl text-petrol-dark sm:text-5xl">
          Αυτή η σελίδα δεν βρέθηκε
        </h1>
        <p className="mt-4 max-w-md text-ink/65">
          Ο σύνδεσμος μπορεί να είναι λανθασμένος ή η σελίδα να έχει μετακινηθεί. Μπορείτε
          να επιστρέψετε στην αρχική σελίδα ή να κλείσετε ραντεβού απευθείας.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="rounded-full bg-petrol px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-petrol-dark"
          >
            Επιστροφή στην αρχική
          </Link>
          <Link href="/#book" className="text-sm font-medium text-ink/70 hover:text-petrol">
            Κλείστε ραντεβού
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
