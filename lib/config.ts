// Production domain used for canonical URLs, sitemap.xml, robots.txt and Open Graph tags.
// Placeholder inferred from BUSINESS.email's domain below; confirm the real production
// domain before launch and set NEXT_PUBLIC_SITE_URL in the environment to override.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.levkadental.gr";

// Central place to edit the practice's real details before going live.
export const BUSINESS = {
  name: "Levká Dental Studio",
  phoneDisplay: "+30 210 123 4567",
  phoneHref: "+302101234567",
  // Viber deep link uses the number in international format without the +
  viberNumber: "302101234567",
  // Facebook page username for Messenger (m.me/<handle>)
  messenger: "levkadental",
  email: "info@levkadental.gr",
  addressEl: "Λεωφ. Γρηγορίου Λαμπράκη 12, Γλυφάδα 166 74",
  addressEn: "12 Grigoriou Lampraki Ave., Glyfada 166 74, Athens",
  mapsQuery: "Glyfada Athens dentist",
};

// Opening hours by weekday (0 = Sunday … 6 = Saturday). `null` means closed.
// Matches the footer hours: Mon–Fri 09:00–19:00 · Sat 09:00–14:00 · Sun closed.
// Times outside these windows are treated as automatically blocked.
export const OPENING_HOURS: Record<number, { open: string; close: string } | null> = {
  0: null,
  1: { open: "09:00", close: "19:00" },
  2: { open: "09:00", close: "19:00" },
  3: { open: "09:00", close: "19:00" },
  4: { open: "09:00", close: "19:00" },
  5: { open: "09:00", close: "19:00" },
  6: { open: "09:00", close: "14:00" },
};
