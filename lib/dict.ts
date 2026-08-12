export type Lang = "el" | "en";

export const SERVICES = [
  { key: "cleaning", el: "Καθαρισμός & Πρόληψη", en: "Cleaning & Prevention" },
  { key: "whitening", el: "Λεύκανση Δοντιών", en: "Teeth Whitening" },
  { key: "implants", el: "Εμφυτεύματα", en: "Dental Implants" },
  { key: "invisalign", el: "Invisalign / Ορθοδοντική", en: "Invisalign / Orthodontics" },
  { key: "veneers", el: "Όψεις Πορσελάνης", en: "Porcelain Veneers" },
  { key: "checkup", el: "Πρώτη Εξέταση (δωρεάν)", en: "First Visit (free)" },
] as const;

// ΕΟΠΥΥ + major Greek private health insurers (display labels)
export const INSURANCES = [
  { key: "none", el: "Χωρίς ασφάλεια / Ιδιωτικά", en: "No insurance / Private" },
  { key: "eopyy", el: "ΕΟΠΥΥ", en: "EOPYY (public)" },
  { key: "ethniki", el: "Εθνική Ασφαλιστική", en: "Ethniki Asfalistiki" },
  { key: "interamerican", el: "Interamerican", en: "Interamerican" },
  { key: "nn", el: "NN Hellas", en: "NN Hellas" },
  { key: "generali", el: "Generali", en: "Generali" },
  { key: "allianz", el: "Allianz", en: "Allianz" },
  { key: "metlife", el: "MetLife", en: "MetLife" },
] as const;

export const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "16:30", "17:00", "17:30", "18:00", "18:30",
];

type Dict = Record<string, { el: string; en: string }>;

export const t: Dict = {
  nav_services: { el: "Υπηρεσίες", en: "Services" },
  nav_insurance: { el: "Ασφάλειες", en: "Insurance" },
  nav_results: { el: "Αποτελέσματα", en: "Results" },
  nav_about: { el: "Η ιατρός", en: "About" },
  nav_book: { el: "Κλείστε ραντεβού", en: "Book appointment" },

  hero_eyebrow: { el: "Οδοντιατρείο | Γλυφάδα", en: "Dental Studio | Glyfada" },
  hero_title_a: { el: "Οδοντιατρική φροντίδα", en: "Care that feels" },
  hero_title_b: { el: "που ξεχωρίζει.", en: "different." },
  hero_sub: {
    el: "Σύγχρονη, ανώδυνη οδοντιατρική σε ένα ήρεμο, φιλόξενο περιβάλλον, με σύγχρονη τεχνολογία και προσωποποιημένη φροντίδα.",
    en: "Modern, pain-free dentistry in a calm, welcoming space, with up-to-date technology and personalized care.",
  },
  hero_cta: { el: "Κλείστε online ραντεβού", en: "Book online" },
  hero_call: { el: "ή τηλεφωνήστε μας", en: "or call us" },
  hero_badge: { el: "Συμβεβλημένο με ΕΟΠΥΥ", en: "Contracted with EOPYY" },

  services_eyebrow: { el: "Τι προσφέρουμε", en: "What we offer" },
  services_title: { el: "Υπηρεσίες", en: "Our services" },
  services_sub: {
    el: "Από την πρόληψη έως την πλήρη αισθητική αποκατάσταση του χαμόγελού σας.",
    en: "From prevention to a full aesthetic transformation of your smile.",
  },

  insurance_eyebrow: { el: "Συμβεβλημένα ταμεία & ασφάλειες", en: "Accepted insurance" },
  insurance_title: { el: "Συνεργαζόμαστε με τον ΕΟΠΥΥ και τις μεγαλύτερες ασφάλειες", en: "We work with EOPYY and the major insurers" },
  insurance_sub: {
    el: "Αναλαμβάνουμε τη γραφειοκρατία για εσάς. Ρωτήστε μας τι καλύπτει το ταμείο ή η ασφάλειά σας.",
    en: "We handle the paperwork for you. Ask us what your fund or insurer covers.",
  },

  results_eyebrow: { el: "Πραγματικά περιστατικά", en: "Real cases" },
  results_title: { el: "Πριν & Μετά", en: "Before & After" },
  results_note: {
    el: "Όλες οι φωτογραφίες δημοσιεύονται με τη γραπτή συγκατάθεση των ασθενών.",
    en: "All photos are published with the patients' written consent.",
  },
  results_before: { el: "Πριν", en: "Before" },
  results_after: { el: "Μετά", en: "After" },

  reviews_eyebrow: { el: "Οι ασθενείς μας", en: "Our patients" },
  reviews_title: { el: "Τι λένε για εμάς", en: "What people say" },

  about_eyebrow: { el: "Γνωρίστε μας", en: "Meet us" },
  about_title: { el: "Δρ. Ελένη Παπαδοπούλου", en: "Dr. Eleni Papadopoulou" },
  about_role: { el: "Χειρουργός Οδοντίατρος, DDS · Ιδρύτρια", en: "DDS, Cosmetic Dentist · Founder" },
  about_body: {
    el: "Με πάνω από 15 χρόνια εμπειρίας στην αισθητική και αποκαταστατική οδοντιατρική, η Δρ. Παπαδοπούλου και η ομάδα της σχεδιάζουν κάθε χαμόγελο ξεχωριστά. Στόχος μας είναι μια εμπειρία πιο κοντά σε επίσκεψη σε spa παρά σε κλασικό οδοντιατρείο.",
    en: "With over 15 years in aesthetic and restorative dentistry, Dr. Papadopoulou and her team design every smile individually. We aim for an experience closer to a spa visit than a traditional dental office.",
  },

  book_eyebrow: { el: "Κλείστε ραντεβού", en: "Book your visit" },
  book_title: { el: "Διαθέσιμα ραντεβού online", en: "Online appointments" },
  book_sub: {
    el: "Επιλέξτε υπηρεσία, ημέρα και ώρα. Θα επιβεβαιώσουμε μέσω Viber ή τηλεφώνου.",
    en: "Pick a service, day and time. We'll confirm by Viber or phone.",
  },
  f_service: { el: "Υπηρεσία", en: "Service" },
  f_date: { el: "Ημερομηνία", en: "Date" },
  f_time: { el: "Ώρα", en: "Time" },
  f_name: { el: "Ονοματεπώνυμο", en: "Full name" },
  f_phone: { el: "Τηλέφωνο", en: "Phone" },
  f_email: { el: "Email (προαιρετικά)", en: "Email (optional)" },
  f_insurance: { el: "Ταμείο / Ασφάλεια", en: "Fund / Insurance" },
  f_viber: { el: "Επικοινωνήστε μαζί μου στο Viber", en: "Contact me on Viber" },
  f_notes: { el: "Σχόλια (προαιρετικά)", en: "Notes (optional)" },
  f_submit: { el: "Ζητήστε το ραντεβού", en: "Request appointment" },
  f_pick_time: { el: "Επιλέξτε ώρα", en: "Select a time" },
  f_no_slots: {
    el: "Δεν υπάρχουν διαθέσιμες ώρες αυτή την ημέρα. Επιλέξτε άλλη ημερομηνία.",
    en: "No available times on this day. Please pick another date.",
  },
  f_success_title: { el: "Το αίτημά σας στάλθηκε!", en: "Your request was sent!" },
  f_success_body: {
    el: "Θα επικοινωνήσουμε σύντομα για επιβεβαίωση. (Demo: τα στοιχεία αποθηκεύονται προσωρινά και εμφανίζονται στο /admin.)",
    en: "We'll contact you shortly to confirm. (Demo: data is stored temporarily and shows in /admin.)",
  },
  f_another: { el: "Νέο ραντεβού", en: "New appointment" },
  f_required: { el: "Συμπληρώστε τα υποχρεωτικά πεδία.", en: "Please fill in the required fields." },
  f_email_invalid: { el: "Το email δεν φαίνεται έγκυρο.", en: "This email doesn't look valid." },
  f_phone_invalid: { el: "Το τηλέφωνο δεν φαίνεται έγκυρο.", en: "This phone number doesn't look valid." },

  cookie_text: {
    el: "Αυτός ο ιστότοπος χρησιμοποιεί απαραίτητα cookies για να λειτουργεί. Με τη συγκατάθεσή σας, προαιρετικά cookies όπως analytics μάς βοηθούν να τον βελτιώσουμε. Έχετε τον έλεγχο: αποδοχή, απόρριψη ή διαχείριση προτιμήσεων.",
    en: "This website uses essential cookies to function. With your consent, optional cookies like analytics help us improve it. You're in control: accept, reject or manage preferences.",
  },
  cookie_accept_all: { el: "Αποδοχή όλων", en: "Accept all" },
  cookie_reject_all: { el: "Απόρριψη όλων", en: "Reject all" },
  cookie_manage: { el: "Διαχείριση προτιμήσεων", en: "Manage preferences" },
  cookie_save: { el: "Αποθήκευση προτιμήσεων", en: "Save preferences" },
  cookie_back: { el: "Πίσω", en: "Back" },
  cookie_necessary_title: { el: "Απολύτως απαραίτητα", en: "Strictly necessary" },
  cookie_always_on: { el: "Πάντα ενεργά", en: "Always active" },
  cookie_necessary_desc: {
    el: "Απαραίτητα για τη λειτουργία του ιστότοπου, όπως η ασφάλεια και η αποθήκευση αυτής της επιλογής.",
    en: "Required for the website to work, such as security and saving this choice.",
  },
  cookie_analytics_title: { el: "Analytics", en: "Analytics" },
  cookie_analytics_desc: {
    el: "Ανώνυμα στατιστικά που μας βοηθούν να καταλάβουμε πώς χρησιμοποιείται ο ιστότοπος.",
    en: "Anonymous statistics that help us understand how the website is used.",
  },

  contact_call: { el: "Κλήση", en: "Call" },
  footer_hours: { el: "Ωράριο", en: "Hours" },
  footer_hours_val: { el: "Δευτ–Παρ 09:00–19:00 · Σάβ 09:00–14:00", en: "Mon–Fri 9:00–19:00 · Sat 9:00–14:00" },
  footer_address: { el: "Διεύθυνση", en: "Address" },
  footer_rights: { el: "Με επιφύλαξη παντός δικαιώματος.", en: "All rights reserved." },
  footer_privacy: { el: "Πολιτική Απορρήτου", en: "Privacy Policy" },
  footer_terms: { el: "Όροι Χρήσης", en: "Terms of Service" },
  footer_demo: {
    el: "Akos Digital · Δείγμα ιστοσελίδας. Εικόνες & κείμενα ενδεικτικά.",
    en: "Akos Digital Sample Website. Images & text are placeholders.",
  },
};

export function tr(key: keyof typeof t, lang: Lang): string {
  return t[key]?.[lang] ?? (key as string);
}
