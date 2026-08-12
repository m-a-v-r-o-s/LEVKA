import Link from "next/link";

// Minimal shared chrome (header + footer) for standalone pages that live
// outside the single-page site (privacy, terms, thank-you, 404) so they still
// feel on-brand and link back into the main site.
export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-bone">
      <header className="border-b border-ink/5 bg-bone/85 backdrop-blur">
        <div className="mx-auto flex max-w-container items-center justify-between px-5 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-display text-2xl font-semibold tracking-tight text-petrol-dark"
          >
            Levká <span className="smile-arc smile-arc-sm" /> Dental
          </Link>
          <Link
            href="/#book"
            className="rounded-full bg-petrol px-4 py-2 text-sm font-semibold text-white transition hover:bg-petrol-dark"
          >
            Κλείστε ραντεβού
          </Link>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-ink/10 bg-white py-8">
        <div className="mx-auto flex max-w-container flex-col gap-3 px-5 text-sm text-ink/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Levká Dental Studio.</p>
          <nav aria-label="Σύνδεσμοι σελίδας" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/" className="hover:text-petrol">Αρχική</Link>
            <Link href="/#services" className="hover:text-petrol">Υπηρεσίες</Link>
            <Link href="/privacy" className="hover:text-petrol">Πολιτική Απορρήτου</Link>
            <Link href="/terms" className="hover:text-petrol">Όροι Χρήσης</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
