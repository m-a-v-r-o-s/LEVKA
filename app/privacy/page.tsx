import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { BUSINESS, SITE_URL } from "@/lib/config";

const title = "Πολιτική Απορρήτου";
const description = "Πολιτική απορρήτου και προστασίας προσωπικών δεδομένων του Levká Dental Studio.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  // openGraph must be redefined here: Next.js does not deep-merge this object
  // across route segments, so without it this page would show the homepage's
  // og:title/og:description/og:url instead of its own.
  openGraph: { title, description, url: `${SITE_URL}/privacy`, type: "website" },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="font-display text-2xl text-petrol-dark">{title}</h2>
      <div className="mt-2 space-y-3 text-sm leading-relaxed text-ink/70">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <PageShell>
      <article className="mx-auto max-w-3xl px-5 py-16">
        <span className="eyebrow">Levká Dental Studio</span>
        <h1 className="mt-2 font-display text-4xl text-petrol-dark">Πολιτική Απορρήτου</h1>
        <p className="mt-2 text-sm text-ink/50">Τελευταία ενημέρωση: κατά τη δημοσίευση του ιστότοπου.</p>

        <div className="mt-6 rounded-2xl border border-gold/30 bg-sand/30 p-4 text-sm text-ink/70">
          <strong className="text-petrol-dark">Σημείωση προτύπου:</strong> Το παρόν κείμενο είναι ένα
          γενικό, καλόπιστο προσχέδιο πολιτικής απορρήτου συνταγμένο με βάση τα στοιχεία που
          εμφανίζονται σε αυτόν τον ιστότοπο. Δεν αποτελεί νομική συμβουλή. Πριν τη δημοσίευση σε
          πραγματική λειτουργία, χρειάζεται έλεγχος από δικηγόρο ή σύμβουλο προστασίας δεδομένων,
          και συμπλήρωση στοιχείων που λείπουν (π.χ. ΑΦΜ/στοιχεία επιχείρησης, τυχόν Υπεύθυνος
          Προστασίας Δεδομένων, ακριβείς πάροχοι/επεξεργαστές δεδομένων που θα χρησιμοποιηθούν).
        </div>

        <Section title="1. Ποιοι είμαστε">
          <p>
            Η παρούσα πολιτική απορρήτου αφορά τον ιστότοπο του {BUSINESS.name}, οδοντιατρείου με
            έδρα στη διεύθυνση {BUSINESS.addressEl}. Ως υπεύθυνος επεξεργασίας των προσωπικών σας
            δεδομένων που συλλέγονται μέσω αυτού του ιστότοπου, ενεργούμε σύμφωνα με τον Γενικό
            Κανονισμό Προστασίας Δεδομένων (ΕΕ) 2016/679 («ΓΚΠΔ») και την ελληνική νομοθεσία περί
            προστασίας δεδομένων.
          </p>
        </Section>

        <Section title="2. Ποια δεδομένα συλλέγουμε">
          <p>Συλλέγουμε δεδομένα που μας παρέχετε οι ίδιοι, ιδίως όταν:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Συμπληρώνετε τη φόρμα online ραντεβού (ονοματεπώνυμο, τηλέφωνο, email, ημερομηνία/ώρα, επιλεγμένη υπηρεσία, ασφαλιστικό ταμείο, τυχόν σχόλια).</li>
            <li>Επικοινωνείτε μαζί μας τηλεφωνικά, μέσω Viber/Messenger ή email.</li>
            <li>Επισκέπτεστε τον ιστότοπο (τεχνικά δεδομένα και, εφόσον συναινέσετε, στατιστικά επισκεψιμότητας — βλ. ενότητα Cookies).</li>
          </ul>
          <p>
            Σημειώνουμε ότι σχόλια/παρατηρήσεις που καταχωρείτε στη φόρμα ραντεβού ενδέχεται να
            περιλαμβάνουν πληροφορίες σχετικές με την υγεία σας, οι οποίες αποτελούν ειδική
            κατηγορία δεδομένων κατά το άρθρο 9 ΓΚΠΔ και τυγχάνουν αυξημένης προστασίας.
          </p>
        </Section>

        <Section title="3. Για ποιο σκοπό και σε ποια νομική βάση">
          <ul className="list-disc space-y-1 pl-5">
            <li>Για τη διαχείριση και επιβεβαίωση του ραντεβού σας — βάσει της εκτέλεσης προσυμβατικών μέτρων κατόπιν αιτήματός σας (άρθρο 6§1β ΓΚΠΔ).</li>
            <li>Για επικοινωνία μαζί σας σχετικά με το ραντεβού (τηλέφωνο/Viber, εφόσον το επιλέξατε) — βάσει της συγκατάθεσής σας (άρθρο 6§1α ΓΚΠΔ).</li>
            <li>Για τη διατήρηση ιατρικού/διοικητικού φακέλου, όπου απαιτείται από τη νομοθεσία περί άσκησης οδοντιατρικού επαγγέλματος — βάσει νομικής υποχρέωσης (άρθρο 6§1γ ΓΚΠΔ).</li>
            <li>Για προαιρετική ανάλυση επισκεψιμότητας του ιστότοπου — μόνο κατόπιν συγκατάθεσής σας μέσω του banner cookies.</li>
          </ul>
        </Section>

        <Section title="4. Με ποιους μοιραζόμαστε δεδομένα">
          <p>
            Δεν πουλάμε προσωπικά δεδομένα. Ενδέχεται να μοιραστούμε τα απολύτως απαραίτητα
            στοιχεία με: (α) παρόχους τεχνικής υποδομής/φιλοξενίας του ιστότοπου, (β) υπηρεσίες
            επικοινωνίας που επιλέγετε εσείς οι ίδιοι (π.χ. Viber, Messenger), και (γ) όταν
            ενεργοποιηθεί, εργαλείο στατιστικής ανάλυσης επισκεψιμότητας. Κάθε τέτοιος πάροχος
            ενεργεί ως εκτελών την επεξεργασία για λογαριασμό μας, βάσει σχετικής συμφωνίας.
          </p>
        </Section>

        <Section title="5. Χρόνος διατήρησης">
          <p>
            Τα στοιχεία αιτήματος ραντεβού διατηρούνται για όσο διάστημα είναι απαραίτητο για την
            εξυπηρέτησή σας και, εφόσον καταστείτε ασθενής μας, σύμφωνα με τις νόμιμες υποχρεώσεις
            τήρησης ιατρικού φακέλου. Αιτήματα που δεν καταλήγουν σε επίσκεψη διαγράφονται εντός
            εύλογου διαστήματος.
          </p>
        </Section>

        <Section title="6. Cookies">
          <p>
            Ο ιστότοπος χρησιμοποιεί απαραίτητα cookies για τη λειτουργία του (π.χ. αποθήκευση της
            επιλογής σας στο banner συναίνεσης) και, μόνο κατόπιν συγκατάθεσής σας, προαιρετικά
            cookies analytics. Μπορείτε να αλλάξετε τις προτιμήσεις σας ανά πάσα στιγμή μέσω του
            banner cookies στο κάτω μέρος της οθόνης.
          </p>
        </Section>

        <Section title="7. Τα δικαιώματά σας">
          <p>Σύμφωνα με τον ΓΚΠΔ, έχετε δικαίωμα:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Πρόσβασης στα δεδομένα σας.</li>
            <li>Διόρθωσης ανακριβών δεδομένων.</li>
            <li>Διαγραφής («δικαίωμα στη λήθη»), όπου δεν υπάρχει αντίθετη νομική υποχρέωση.</li>
            <li>Περιορισμού ή εναντίωσης στην επεξεργασία.</li>
            <li>Φορητότητας των δεδομένων.</li>
            <li>Ανάκλησης της συγκατάθεσής σας ανά πάσα στιγμή, χωρίς να θίγεται η νομιμότητα προγενέστερης επεξεργασίας.</li>
            <li>Υποβολής καταγγελίας στην Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα (www.dpa.gr).</li>
          </ul>
          <p>
            Για την άσκηση των παραπάνω δικαιωμάτων, επικοινωνήστε μαζί μας στο{" "}
            <a href={`mailto:${BUSINESS.email}`} className="text-petrol hover:underline">{BUSINESS.email}</a>{" "}
            ή στο τηλέφωνο <a href={`tel:${BUSINESS.phoneHref}`} className="text-petrol hover:underline">{BUSINESS.phoneDisplay}</a>.
          </p>
        </Section>

        <Section title="8. Ασφάλεια δεδομένων">
          <p>
            Λαμβάνουμε εύλογα τεχνικά και οργανωτικά μέτρα για την προστασία των δεδομένων σας από
            μη εξουσιοδοτημένη πρόσβαση, απώλεια ή κακή χρήση.
          </p>
        </Section>

        <Section title="9. Αλλαγές στην παρούσα πολιτική">
          <p>
            Ενδέχεται να ενημερώνουμε κατά καιρούς την παρούσα πολιτική. Η ημερομηνία τελευταίας
            ενημέρωσης αναγράφεται στην κορυφή της σελίδας.
          </p>
        </Section>

        <Section title="10. Επικοινωνία">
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
