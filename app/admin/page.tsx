"use client";

import { useEffect, useState } from "react";
import { INSURANCES, SERVICES } from "@/lib/dict";
import type { Appointment, BookingStatus } from "@/lib/types";

const PW = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "levka2025";

const serviceLabel = (k: string) => SERVICES.find((s) => s.key === k)?.el ?? k;
const insuranceLabel = (k: string) => INSURANCES.find((i) => i.key === k)?.el ?? k;

const STATUS_STYLE: Record<BookingStatus, string> = {
  pending: "bg-amber-100 text-amber-800",
  confirmed: "bg-petrol-soft text-petrol-dark",
  cancelled: "bg-red-100 text-red-700 line-through",
};
const STATUS_LABEL: Record<BookingStatus, string> = {
  pending: "Σε αναμονή",
  confirmed: "Επιβεβαιωμένο",
  cancelled: "Ακυρωμένο",
};

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [items, setItems] = useState<Appointment[]>([]);
  const [filter, setFilter] = useState<"all" | BookingStatus>("all");
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/bookings", { cache: "no-store" });
    const data = await res.json();
    setItems(data.appointments ?? []);
    setLoading(false);
  }

  useEffect(() => {
    if (authed) load();
  }, [authed]);

  async function setStatus(id: string, status: BookingStatus) {
    setItems((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    await fetch(`/api/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
  }

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-petrol-dark px-5">
        <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl">
          <p className="font-display text-3xl text-petrol-dark">Levká · Διαχείριση</p>
          <p className="mt-1 text-sm text-ink/60">Πίνακας ραντεβού</p>
          <input
            type="password"
            placeholder="Κωδικός"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && pw === PW && setAuthed(true)}
            className="mt-5 w-full rounded-lg border border-ink/15 px-3.5 py-2.5 outline-none focus:border-petrol focus:ring-2 focus:ring-petrol/20"
          />
          <button
            onClick={() => pw === PW && setAuthed(true)}
            className="mt-3 w-full rounded-full bg-petrol px-6 py-3 text-sm font-semibold text-white hover:bg-petrol-dark"
          >
            Είσοδος
          </button>
          <p className="mt-3 text-center text-xs text-ink/40">Demo κωδικός: {PW}</p>
        </div>
      </div>
    );
  }

  const shown = items.filter((a) => filter === "all" || a.status === filter);
  const counts = {
    all: items.length,
    pending: items.filter((a) => a.status === "pending").length,
    confirmed: items.filter((a) => a.status === "confirmed").length,
    cancelled: items.filter((a) => a.status === "cancelled").length,
  };

  return (
    <div className="min-h-screen bg-bone">
      <header className="border-b border-ink/10 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <div>
            <p className="font-display text-2xl text-petrol-dark">Levká · Διαχείριση</p>
            <p className="text-xs text-ink/50">Ραντεβού · ζωντανός πίνακας</p>
          </div>
          <button onClick={load} className="rounded-full border border-petrol px-4 py-2 text-sm font-semibold text-petrol hover:bg-petrol hover:text-white">
            {loading ? "…" : "Ανανέωση"}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-8">
        <div className="mb-5 flex flex-wrap gap-2">
          {(["all", "pending", "confirmed", "cancelled"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                filter === f ? "bg-petrol text-white" : "bg-white text-ink/60 hover:text-petrol"
              }`}
            >
              {f === "all" ? "Όλα" : STATUS_LABEL[f]} ({counts[f]})
            </button>
          ))}
        </div>

        <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-petrol-soft/50 text-xs uppercase tracking-wide text-petrol-dark">
              <tr>
                <th className="px-4 py-3">Ημ/νία · Ώρα</th>
                <th className="px-4 py-3">Ασθενής</th>
                <th className="px-4 py-3 hidden sm:table-cell">Υπηρεσία</th>
                <th className="px-4 py-3 hidden md:table-cell">Ταμείο</th>
                <th className="px-4 py-3">Κατάσταση</th>
                <th className="px-4 py-3 text-right">Ενέργειες</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/8">
              {shown.map((a) => (
                <tr key={a.id} className="align-top">
                  <td className="px-4 py-3 font-medium text-petrol-dark">
                    {a.date}
                    <span className="block text-ink/50">{a.time}</span>
                  </td>
                  <td className="px-4 py-3">
                    {a.name}
                    <span className="block text-ink/55">
                      {a.phone} {a.viber && <span title="Viber" className="text-[#7360F2]">· Viber</span>}
                    </span>
                    {a.notes && <span className="mt-1 block text-xs italic text-ink/45">“{a.notes}”</span>}
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell text-ink/70">{serviceLabel(a.service)}</td>
                  <td className="px-4 py-3 hidden md:table-cell text-ink/70">{insuranceLabel(a.insurance)}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLE[a.status]}`}>
                      {STATUS_LABEL[a.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-2">
                      {a.status !== "confirmed" && (
                        <button onClick={() => setStatus(a.id, "confirmed")} className="rounded-md bg-petrol px-3 py-1.5 text-xs font-semibold text-white hover:bg-petrol-dark">
                          Επιβεβαίωση
                        </button>
                      )}
                      {a.status !== "cancelled" && (
                        <button onClick={() => setStatus(a.id, "cancelled")} className="rounded-md border border-ink/15 px-3 py-1.5 text-xs font-semibold text-ink/60 hover:border-red-400 hover:text-red-600">
                          Ακύρωση
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {shown.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-ink/50">
                    Δεν υπάρχουν ραντεβού εδώ. Κλείστε ένα από την αρχική σελίδα για να εμφανιστεί.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-ink/40">
          Demo: τα δεδομένα είναι προσωρινά (μνήμη server) και μηδενίζονται σε κάθε επανεκκίνηση.
        </p>
      </main>
    </div>
  );
}
