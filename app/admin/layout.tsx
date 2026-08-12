import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Διαχείριση",
  description: "Εσωτερικός πίνακας διαχείρισης ραντεβού.",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
