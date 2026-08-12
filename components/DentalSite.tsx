"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { SERVICES, tr, type Lang } from "@/lib/dict";
import { BUSINESS } from "@/lib/config";
import BookingForm from "./BookingForm";
import FloatingContacts from "./FloatingContacts";

// Curated dental/clinic photography (Unsplash). Keyed by the seeds used below.
const PHOTOS: Record<string, string> = {
  "levka-hero": "photo-1606811841689-23dfddce3e95", // modern dental clinic
  "dr-eleni": "photo-1594824476967-48c8b964273f", // dentist portrait
};

const img = (seed: string, w = 800, h = 600) => {
  const photo = PHOTOS[seed];
  // auto=format,compress => Unsplash serves WebP/AVIF when the browser supports it
  return photo
    ? `https://images.unsplash.com/${photo}?auto=format%2Ccompress&fit=crop&w=${w}&h=${h}&q=70`
    : `https://picsum.photos/seed/${seed}/${w}/${h}.webp`;
};

const REVIEWS = [
  {
    el: "Το πιο όμορφο οδοντιατρείο που έχω επισκεφθεί. Ένιωσα σαν σε spa και το αποτέλεσμα ήταν τέλειο.",
    en: "The most beautiful dental office I've visited. It felt like a spa and the result was perfect.",
    name: "Δήμητρα Σ.",
  },
  {
    el: "Έκλεισα ραντεβού online μέσα σε ένα λεπτό και με ενημέρωσαν στο Viber. Άψογη εξυπηρέτηση.",
    en: "Booked online in a minute and they confirmed on Viber. Flawless service.",
    name: "Νίκος Π.",
  },
  {
    el: "Φοβόμουν τον οδοντίατρο για χρόνια. Εδώ ένιωσα απόλυτα άνετα. Ευχαριστώ την ομάδα!",
    en: "I'd feared the dentist for years. Here I felt completely at ease. Thank you, team!",
    name: "Κατερίνα Μ.",
  },
];

const SERVICE_BLURB: Record<string, { el: string; en: string }> = {
  cleaning: { el: "Επαγγελματικός καθαρισμός & έλεγχος πρόληψης.", en: "Professional cleaning & preventive checkup." },
  whitening: { el: "Ασφαλής λεύκανση για ένα λαμπερό χαμόγελο.", en: "Safe whitening for a brighter smile." },
  implants: { el: "Μόνιμη αποκατάσταση με σύγχρονα εμφυτεύματα.", en: "Permanent restoration with modern implants." },
  invisalign: { el: "Αόρατη ορθοδοντική, χωρίς σιδεράκια.", en: "Invisible orthodontics, no metal braces." },
  veneers: { el: "Όψεις πορσελάνης για τέλεια αρμονία.", en: "Porcelain veneers for perfect harmony." },
  checkup: { el: "Δωρεάν πρώτη εκτίμηση & σχέδιο θεραπείας.", en: "Free first assessment & treatment plan." },
};

export default function DentalSite() {
  const [lang, setLang] = useState<Lang>("el");
  const addr = lang === "el" ? BUSINESS.addressEl : BUSINESS.addressEn;
  const mobileNavRef = useRef<HTMLDetailsElement>(null);
  const closeMobileNav = () => {
    if (mobileNavRef.current) mobileNavRef.current.open = false;
  };

  return (
    <div>
      {/* NAV */}
      <header className="sticky top-0 z-40 border-b border-ink/5 bg-bone/85 backdrop-blur">
        <nav className="mx-auto flex max-w-container items-center justify-between px-5 py-4">
          <a href="#top" className="inline-flex items-center gap-2 font-display text-2xl font-semibold tracking-tight text-petrol-dark">
            Levká <span className="smile-arc smile-arc-sm" /> Dental
          </a>
          <div className="hidden items-center gap-7 text-sm font-medium text-ink/70 md:flex">
            <a href="#services" className="hover:text-petrol">{tr("nav_services", lang)}</a>
            <a href="#insurance" className="hover:text-petrol">{tr("nav_insurance", lang)}</a>
            <a href="#results" className="hover:text-petrol">{tr("nav_results", lang)}</a>
            <a href="#about" className="hover:text-petrol">{tr("nav_about", lang)}</a>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === "el" ? "en" : "el")}
              className="rounded-full border border-ink/15 px-3 py-1.5 text-xs font-semibold text-ink/70 transition hover:border-petrol hover:text-petrol"
              aria-label="Change language"
            >
              {lang === "el" ? "EN" : "ΕΛ"}
            </button>
            <a
              href="#book"
              className="hidden rounded-full bg-petrol px-4 py-2 text-sm font-semibold text-white transition hover:bg-petrol-dark md:inline-block"
            >
              {tr("nav_book", lang)}
            </a>
            {/* Mobile menu: native <details> gives a working nav + CTA below md
                without any extra JS state or dependency. */}
            <details ref={mobileNavRef} className="relative md:hidden">
              <summary
                className="flex size-9 cursor-pointer list-none items-center justify-center rounded-full border border-ink/15 text-ink/70 [&::-webkit-details-marker]:hidden"
                aria-label={lang === "el" ? "Μενού" : "Menu"}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
                </svg>
              </summary>
              <div className="absolute right-0 top-11 z-50 w-56 rounded-2xl border border-ink/10 bg-white p-2 text-sm font-medium text-ink/70 shadow-xl">
                <a href="#services" onClick={closeMobileNav} className="block rounded-lg px-3 py-2 hover:bg-bone hover:text-petrol">{tr("nav_services", lang)}</a>
                <a href="#insurance" onClick={closeMobileNav} className="block rounded-lg px-3 py-2 hover:bg-bone hover:text-petrol">{tr("nav_insurance", lang)}</a>
                <a href="#results" onClick={closeMobileNav} className="block rounded-lg px-3 py-2 hover:bg-bone hover:text-petrol">{tr("nav_results", lang)}</a>
                <a href="#about" onClick={closeMobileNav} className="block rounded-lg px-3 py-2 hover:bg-bone hover:text-petrol">{tr("nav_about", lang)}</a>
                <a
                  href="#book"
                  onClick={closeMobileNav}
                  className="mt-1 block rounded-lg bg-petrol px-3 py-2 text-center font-semibold text-white hover:bg-petrol-dark"
                >
                  {tr("nav_book", lang)}
                </a>
              </div>
            </details>
          </div>
        </nav>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="mx-auto grid max-w-container items-center gap-10 px-5 pt-14 pb-16 md:grid-cols-2 md:pt-20 md:pb-24">
          <div>
            <span className="eyebrow inline-flex items-center gap-2.5">
              {tr("hero_eyebrow", lang).split("|")[0].trim()}
              <span className="smile-arc smile-arc-sm" />
              {tr("hero_eyebrow", lang).split("|")[1].trim()}
            </span>
            <h1 className="mt-4 font-display text-5xl leading-[1.05] text-petrol-dark sm:text-6xl">
              {tr("hero_title_a", lang)}
              <br />
              <span className="italic text-gold">{tr("hero_title_b", lang)}</span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-ink/70">{tr("hero_sub", lang)}</p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#book"
                className="rounded-full bg-petrol px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-petrol-dark"
              >
                {tr("hero_cta", lang)}
              </a>
              <a href={`tel:${BUSINESS.phoneHref}`} className="text-sm font-medium text-ink/70 hover:text-petrol">
                {tr("hero_call", lang)} <span className="font-semibold text-petrol">{BUSINESS.phoneDisplay}</span>
              </a>
            </div>
            <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-petrol-soft px-4 py-2 text-sm font-medium text-petrol-dark">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3Z"/></svg>
              {tr("hero_badge", lang)}
            </div>
          </div>
          <div className="relative">
            <Image
              src={img("levka-hero", 900, 1100)}
              alt={
                lang === "el"
                  ? "Εσωτερικό του οδοντιατρείου Levká Dental Studio στη Γλυφάδα"
                  : "Interior of the Levká Dental Studio dental clinic in Glyfada"
              }
              width={900}
              height={1100}
              priority
              sizes="(min-width: 768px) 45vw, 90vw"
              className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-xl shadow-petrol/10"
            />
            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl bg-white px-5 py-4 shadow-lg sm:block">
              <p className="font-display text-3xl text-petrol-dark">15+</p>
              <p className="text-xs text-ink/60">{lang === "el" ? "χρόνια εμπειρίας" : "years of experience"}</p>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="border-y border-ink/5 bg-white py-20">
          <div className="mx-auto max-w-container px-5">
            <span className="eyebrow">{tr("services_eyebrow", lang)}</span>
            <h2 className="mt-2 font-display text-4xl text-petrol-dark">{tr("services_title", lang)}</h2>
            <p className="mt-3 max-w-xl text-ink/65">{tr("services_sub", lang)}</p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((s) => (
                <div
                  key={s.key}
                  className="group rounded-2xl border border-ink/8 bg-bone p-6 transition hover:border-petrol/30 hover:shadow-md"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-petrol-soft text-petrol-dark transition group-hover:bg-petrol group-hover:text-white">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 4c-2 0-3 1-5 1S4 4 3 5c-1 2 0 6 1 9s2 5 3 5 1-3 2-3 1 3 2 3 2-2 3-5 2-7 1-9c-1-1-2-1-3 0s-2 0-4 0Z" strokeLinejoin="round"/></svg>
                  </div>
                  <h3 className="font-display text-2xl text-petrol-dark">{s[lang]}</h3>
                  <p className="mt-1.5 text-sm text-ink/65">{SERVICE_BLURB[s.key][lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INSURANCE */}
        <section id="insurance" className="py-20">
          <div className="mx-auto max-w-container px-5">
            <div className="grid items-center gap-10 md:grid-cols-2">
              <div>
                <span className="eyebrow">{tr("insurance_eyebrow", lang)}</span>
                <h2 className="mt-2 font-display text-4xl leading-tight text-petrol-dark">
                  {tr("insurance_title", lang)}
                </h2>
                <p className="mt-4 text-ink/65">{tr("insurance_sub", lang)}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <span className="rounded-xl bg-petrol px-5 py-3 text-sm font-bold text-white">ΕΟΠΥΥ</span>
                {["Εθνική Ασφαλιστική", "Interamerican", "NN Hellas", "Generali", "Allianz", "MetLife", "Eurolife"].map(
                  (n) => (
                    <span
                      key={n}
                      className="rounded-xl border border-ink/12 bg-white px-5 py-3 text-sm font-semibold text-ink/70"
                    >
                      {n}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* BEFORE / AFTER */}
        <section id="results" className="border-y border-ink/5 bg-white py-20">
          <div className="mx-auto max-w-container px-5">
            <span className="eyebrow">{tr("results_eyebrow", lang)}</span>
            <h2 className="mt-2 font-display text-4xl text-petrol-dark">{tr("results_title", lang)}</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {["a", "b", "c"].map((k) => (
                <div key={k} className="overflow-hidden rounded-2xl border border-ink/8">
                  <div className="grid grid-cols-2">
                    <figure className="relative">
                      <div className="aspect-square w-full bg-ink/5" aria-label={tr("results_before", lang)} />
                      <figcaption className="absolute left-2 top-2 rounded-md bg-ink/70 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                        {tr("results_before", lang)}
                      </figcaption>
                    </figure>
                    <figure className="relative">
                      <div className="aspect-square w-full bg-ink/5" aria-label={tr("results_after", lang)} />
                      <figcaption className="absolute left-2 top-2 rounded-md bg-petrol px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                        {tr("results_after", lang)}
                      </figcaption>
                    </figure>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs text-ink/50">{tr("results_note", lang)}</p>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="py-20">
          <div className="mx-auto max-w-container px-5">
            <span className="eyebrow">{tr("reviews_eyebrow", lang)}</span>
            <h2 className="mt-2 font-display text-4xl text-petrol-dark">{tr("reviews_title", lang)}</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {REVIEWS.map((r, i) => (
                <figure key={i} className="rounded-2xl border border-ink/8 bg-white p-6">
                  <div className="mb-3 flex gap-0.5 text-gold">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3 6.3 6.9.9-5 4.8 1.2 6.8L12 17.8 5.9 20.8 7.1 14l-5-4.8 6.9-.9L12 2Z"/></svg>
                    ))}
                  </div>
                  <blockquote className="font-display text-xl italic leading-snug text-ink/80">“{r[lang]}”</blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-petrol-dark">{r.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="border-t border-ink/5 bg-petrol-dark py-20 text-bone">
          <div className="mx-auto grid max-w-container items-center gap-10 px-5 md:grid-cols-[0.8fr_1.2fr]">
            <Image
              src={img("dr-eleni", 700, 800)}
              alt={
                lang === "el"
                  ? "Πορτρέτο της Δρ. Ελένης Παπαδοπούλου, οδοντιάτρου του Levká Dental Studio"
                  : "Portrait of Dr. Eleni Papadopoulou, dentist at Levká Dental Studio"
              }
              width={700}
              height={800}
              loading="lazy"
              sizes="(min-width: 768px) 38vw, 90vw"
              className="aspect-[4/5] w-full rounded-[2rem] object-cover"
            />
            <div>
              <span className="eyebrow text-gold">{tr("about_eyebrow", lang)}</span>
              <h2 className="mt-2 font-display text-5xl">{tr("about_title", lang)}</h2>
              <p className="mt-1 text-sm uppercase tracking-widest text-bone/60">{tr("about_role", lang)}</p>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-bone/80">{tr("about_body", lang)}</p>
            </div>
          </div>
        </section>

        {/* BOOKING */}
        <section id="book" className="py-20">
          <div className="mx-auto grid max-w-container gap-10 px-5 md:grid-cols-2">
            <div>
              <span className="eyebrow">{tr("book_eyebrow", lang)}</span>
              <h2 className="mt-2 font-display text-4xl text-petrol-dark">{tr("book_title", lang)}</h2>
              <p className="mt-3 text-ink/65">{tr("book_sub", lang)}</p>
              <dl className="mt-8 space-y-4 text-sm">
                <div>
                  <dt className="font-semibold text-petrol-dark">{tr("footer_hours", lang)}</dt>
                  <dd className="text-ink/65">{tr("footer_hours_val", lang)}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-petrol-dark">{tr("footer_address", lang)}</dt>
                  <dd className="text-ink/65">{addr}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-petrol-dark">{tr("contact_call", lang)}</dt>
                  <dd>
                    <a href={`tel:${BUSINESS.phoneHref}`} className="text-petrol hover:underline">{BUSINESS.phoneDisplay}</a>
                  </dd>
                </div>
              </dl>
            </div>
            <BookingForm lang={lang} />
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-ink/10 bg-white py-10">
        <div className="mx-auto max-w-container px-5">
          <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
            <div>
              <p className="font-display text-xl text-petrol-dark">Levká Dental Studio</p>
              <p className="mt-1 text-sm text-ink/55">{addr}</p>
            </div>
            <nav aria-label={lang === "el" ? "Σύνδεσμοι σελίδας" : "Page links"} className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/60">
              <a href="#services" className="hover:text-petrol">{tr("nav_services", lang)}</a>
              <a href="#insurance" className="hover:text-petrol">{tr("nav_insurance", lang)}</a>
              <a href="#results" className="hover:text-petrol">{tr("nav_results", lang)}</a>
              <a href="#about" className="hover:text-petrol">{tr("nav_about", lang)}</a>
              <a href="#book" className="hover:text-petrol">{tr("nav_book", lang)}</a>
            </nav>
            <nav aria-label={lang === "el" ? "Νομικά" : "Legal"} className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/60">
              <a href="/privacy" className="hover:text-petrol">{tr("footer_privacy", lang)}</a>
              <a href="/terms" className="hover:text-petrol">{tr("footer_terms", lang)}</a>
            </nav>
          </div>
          <div className="mt-8 flex flex-col gap-1 border-t border-ink/8 pt-6 text-sm text-ink/55 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} Levká Dental Studio. {tr("footer_rights", lang)}
            </p>
            <p className="text-xs text-ink/40">{tr("footer_demo", lang)}</p>
          </div>
        </div>
      </footer>

      <FloatingContacts lang={lang} />
    </div>
  );
}
