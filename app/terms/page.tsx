import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { BUSINESS, SITE_URL } from "@/lib/config";

const title = "Όροι Χρήσης";
const description = "Όροι χρήσης του ιστότοπου και των υπηρεσιών ραντεβού του Levká Dental Studio.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/terms" },
  // See app/privacy/page.tsx: openGraph doesn't inherit-merge across segments,
  // so it must be set explicitly per page or this page shows the homepage's OG tags.
  openGraph: { title, description, url: `${SITE_URL}/terms`, type: "website" },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="font-display text-2xl text-petrol-dark">{title}</h2>
      <div className="mt-2 space-y-3 text-sm leading-relaxed text-ink/70">{children}</div>
    </section>
  );
}

export default function TermsPage() {
  return (
    <PageShell>
      <article className="mx-auto max-w-3xl px-5 py-16">
        <span className="eyebrow">Levká Dental Studio</span>
        <h1 className="mt-2 font-display text-4xl text-petrol-dark">Όροι Χρήσης</h1>
        <p className="mt-2 text-sm text-ink/50">Τελευταία ενημέρωση: κατά τη δημοσίευση του ιστότοπου.</p>

        <div className="mt-6 rounded-2xl border border-gold/30 bg-sand/30 p-4 text-sm text-ink/70">
          <strong className="text-petrol-dark">Σημείωση προτύπου:</strong> Το παρόν κείμενο είναι ένα
          γενικό προσχέδιο όρων χρήσης και δεν αποτελεί νομική συμβουλή. Πριν τη δημοσίευση σε
          πραγματική λειτουργία χρειάζεται έλεγχος από δικηγόρο, καθώς και συμπλήρωση επίσημων
          στοιχείων της επιχείρησης (π.χ. νομική μορφή, ΑΦΜ/ΔΟΥ, αριθμός μητρώου) που δεν
          εμφανίζονται προς το παρόν στον ιστότοπο.
        </div>

        <Section title="1. Αποδοχή των όρων">
          <p>
            Η πρόσβαση και χρήση του ιστότοπου του {BUSINESS.name} («εμείς», «ο ιστότοπος»)
            συνεπάγεται την ανεπιφύλακτη αποδοχή των παρόντων όρων χρήσης. Εάν δεν συμφωνείτε,
            παρακαλούμε μην κάνετε χρήση του ιστότοπου.
          </p>
        </Section>

        <Section title="2. Αντικείμενο του ιστότοπου">
          <p>
            Ο ιστότοπος παρέχει πληροφορίες για τις υπηρεσίες του οδοντιατρείου και μια online
            φόρμα αιτήματος ραντεβού. Η υποβολή αιτήματος μέσω της φόρμας δεν συνιστά
            επιβεβαιωμένο ραντεβού· κάθε αίτημα επιβεβαιώνεται εκ των υστέρων τηλεφωνικά ή μέσω
            Viber από το ιατρείο, με βάση την πραγματική διαθεσιμότητα.
          </p>
        </Section>

        <Section title="3. Όχι ιατρική συμβουλή">
          <p>
            Το περιεχόμενο του ιστότοπου έχει ενημερωτικό/διαφημιστικό χαρακτήρα και δεν
            υποκαθιστά την κλινική εξέταση, διάγνωση ή γνωμάτευση οδοντιάτρου. Για οποιοδήποτε
            ιατρικό ζήτημα ή έκτακτο περιστατικό, επικοινωνήστε απευθείας μαζί μας τηλεφωνικά ή
            απευθυνθείτε σε υπηρεσία επειγόντων περιστατικών.
          </p>
        </Section>

        <Section title="4. Ακρίβεια περιεχομένου">
          <p>
            Καταβάλλουμε εύλογη προσπάθεια ώστε οι πληροφορίες του ιστότοπου (ωράριο, υπηρεσίες,
            συνεργαζόμενα ταμεία/ασφάλειες) να είναι ακριβείς και ενημερωμένες, χωρίς όμως να
            εγγυόμαστε την πληρότητά τους ανά πάσα στιγμή. Σε περίπτωση αμφιβολίας, επιβεβαιώστε
            τηλεφωνικά πριν την επίσκεψή σας.
          </p>
        </Section>

        <Section title="5. Ακύρωση / αλλαγή ραντεβού">
          <p>
            Παρακαλούμε ενημερώνετέ μας το συντομότερο δυνατό για τυχόν ακύρωση ή αλλαγή
            ραντεβού, ώστε η ώρα να διατεθεί σε άλλον ασθενή. Το ιατρείο διατηρεί το δικαίωμα να
            επικοινωνήσει εκ νέου για επιβεβαίωση ή αναπρογραμματισμό όταν αυτό απαιτείται.
          </p>
        </Section>

        <Section title="6. Πνευματική ιδιοκτησία">
          <p>
            Το περιεχόμενο του ιστότοπου (κείμενα, σχεδιασμός, λογότυπο) προστατεύεται από
            δικαιώματα πνευματικής ιδιοκτησίας. Απαγορεύεται η αναπαραγωγή ή εμπορική χρήση χωρίς
            προηγούμενη έγγραφη άδεια, με εξαίρεση τη συνήθη προσωπική/μη εμπορική περιήγηση.
          </p>
        </Section>

        <Section title="7. Περιορισμός ευθύνης">
          <p>
            Στο μέγιστο βαθμό που επιτρέπει ο νόμος, δεν φέρουμε ευθύνη για έμμεσες ή παρεπόμενες
            ζημίες που προκύπτουν από τη χρήση ή αδυναμία χρήσης του ιστότοπου, συμπεριλαμβανομένων
            τεχνικών διακοπών λειτουργίας.
          </p>
        </Section>

        <Section title="8. Εξωτερικοί σύνδεσμοι">
          <p>
            Ο ιστότοπος ενδέχεται να περιέχει συνδέσμους προς υπηρεσίες τρίτων (π.χ. Viber,
            Messenger). Δεν φέρουμε ευθύνη για το περιεχόμενο ή τις πρακτικές απορρήτου τρίτων
            ιστότοπων.
          </p>
        </Section>

        <Section title="9. Εφαρμοστέο δίκαιο">
          <p>
            Οι παρόντες όροι διέπονται από το ελληνικό δίκαιο. Αρμόδια για κάθε διαφορά είναι τα
            δικαστήρια της έδρας του ιατρείου, με την επιφύλαξη τυχόν αναγκαστικού δικαίου περί
            προστασίας καταναλωτή.
          </p>
        </Section>

        <Section title="10. Τροποποιήσεις">
          <p>
            Διατηρούμε το δικαίωμα να τροποποιούμε τους παρόντες όρους. Η ισχύουσα έκδοση είναι
            πάντα αυτή που είναι δημοσιευμένη στη σελίδα αυτή.
          </p>
        </Section>

        <Section title="11. Επικοινωνία">
          <p>
            {BUSINESS.name}, {BUSINESS.addressEl} ·{" "}
            <a href={`mailto:${BUSINESS.email}`} className="text-petrol hover:underline">{BUSINESS.email}</a> ·{" "}
            <a href={`tel:${BUSINESS.phoneHref}`} className="text-petrol hover:underline">{BUSINESS.phoneDisplay}</a>
          </p>
        </Section>
      </article>
    </PageShell>
  );
}
