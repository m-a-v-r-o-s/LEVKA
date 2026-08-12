"use client";

import { useEffect, useState } from "react";
import { INSURANCES, SERVICES, TIME_SLOTS } from "@/lib/dict";
import { bookableSlots, isClosedDay } from "@/lib/availability";
import type { Appointment, Block, BookingStatus } from "@/lib/types";
import Calendar from "./Calendar";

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

function matchesQuery(a: Appointment, q: string) {
  const s = q.trim().toLowerCase();
  if (!s) return true;
  const digits = s.replace(/\D/g, "");
  return (
    a.name.toLowerCase().includes(s) ||
    (a.email?.toLowerCase().includes(s) ?? false) ||
    a.phone.toLowerCase().includes(s) ||
    (digits.length > 0 && a.phone.replace(/\D/g, "").includes(digits))
  );
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [items, setItems] = useState<Appointment[]>([]);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [filter, setFilter] = useState<"all" | BookingStatus>("all");
  const [query, setQuery] = useState("");
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    const [aRes, bRes] = await Promise.all([
      fetch("/api/bookings", { cache: "no-store" }),
      fetch("/api/blocks", { cache: "no-store" }),
    ]);
    const [aData, bData] = await Promise.all([aRes.json(), bRes.json()]);
    setItems(aData.appointments ?? []);
    setBlocks(bData.blocks ?? []);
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

  const shown = items.filter(
    (a) =>
      (filter === "all" || a.status === filter) &&
      (!selectedDate || a.date === selectedDate) &&
      matchesQuery(a, query)
  );
  const counts = {
    all: items.length,
    pending: items.filter((a) => a.status === "pending").length,
    confirmed: items.filter((a) => a.status === "confirmed").length,
    cancelled: items.filter((a) => a.status === "cancelled").length,
  };
  const detail = items.find((a) => a.id === detailId) ?? null;

  return (
    <div className="min-h-screen bg-bone">
      <header className="border-b border-ink/10 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <div>
            <p className="font-display text-2xl text-petrol-dark">Levká · Διαχείριση</p>
            <p className="text-xs text-ink/50">Ραντεβού · ζωντανός πίνακας</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setAddOpen(true)} className="rounded-full bg-petrol px-4 py-2 text-sm font-semibold text-white hover:bg-petrol-dark">
              + Νέο ραντεβού
            </button>
            <button onClick={load} className="rounded-full border border-petrol px-4 py-2 text-sm font-semibold text-petrol hover:bg-petrol hover:text-white">
              {loading ? "…" : "Ανανέωση"}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-8">
        <Calendar items={items} blocks={blocks} selected={selectedDate} onSelect={setSelectedDate} onChanged={load} />

        {/* Search */}
        <div className="mb-4 mt-8">
          <div className="relative">
            <svg className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" strokeLinecap="round" />
            </svg>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Αναζήτηση με όνομα, email ή τηλέφωνο…"
              className="w-full rounded-full border border-ink/15 bg-white py-2.5 pl-11 pr-10 text-sm outline-none focus:border-petrol focus:ring-2 focus:ring-petrol/20"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                aria-label="Καθαρισμός αναζήτησης"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/40 hover:text-ink/70"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        <div className="mb-5 flex flex-wrap items-center gap-2">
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
          {selectedDate && (
            <button
              onClick={() => setSelectedDate(null)}
              className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-petrol-soft px-3 py-1.5 text-sm font-medium text-petrol-dark hover:bg-petrol-soft/70"
            >
              Ημέρα: {selectedDate} <span className="text-petrol-dark/60">✕</span>
            </button>
          )}
        </div>

        <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-white">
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
              {loading && items.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-ink/40">
                    <span className="inline-flex items-center gap-2">
                      <span className="size-3.5 animate-spin rounded-full border-2 border-petrol/30 border-t-petrol" />
                      Φόρτωση ραντεβού…
                    </span>
                  </td>
                </tr>
              ) : (
                shown.map((a) => (
                <tr key={a.id} className="align-top">
                  <td className="px-4 py-3 font-medium text-petrol-dark">
                    {a.date}
                    <span className="block text-ink/50">{a.time}</span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => setDetailId(a.id)}
                      className="font-medium text-petrol-dark hover:text-petrol hover:underline"
                    >
                      {a.name}
                    </button>
                    <span className="block text-ink/55">
                      {a.phone} {a.viber && <span title="Viber" className="text-[#7360F2]">· Viber</span>}
                    </span>
                    {a.email && <span className="block text-xs text-ink/45">{a.email}</span>}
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
                ))
              )}
              {!loading && shown.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-ink/50">
                    {query || selectedDate
                      ? "Κανένα ραντεβού δεν ταιριάζει με τα κριτήρια αναζήτησης."
                      : "Δεν υπάρχουν ραντεβού εδώ. Κλείστε ένα από την αρχική σελίδα για να εμφανιστεί."}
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

      {detail && (
        <BookingModal appt={detail} onClose={() => setDetailId(null)} onSetStatus={setStatus} />
      )}
      {addOpen && (
        <AddBookingModal blocks={blocks} onClose={() => setAddOpen(false)} onCreated={load} />
      )}
    </div>
  );
}

function BookingModal({
  appt,
  onClose,
  onSetStatus,
}: {
  appt: Appointment;
  onClose: () => void;
  onSetStatus: (id: string, status: BookingStatus) => void;
}) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div className="flex justify-between gap-4 border-b border-ink/8 py-2.5 last:border-0">
      <span className="shrink-0 text-sm text-ink/50">{label}</span>
      <span className="text-right text-sm font-medium text-ink/80">{children}</span>
    </div>
  );

  return (
    <div
      onMouseDown={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/40 px-4 py-6 backdrop-blur-sm"
    >
      <div
        onMouseDown={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        className="max-h-full w-full max-w-md overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-ink/10 px-6 py-4">
          <div>
            <p className="font-display text-2xl text-petrol-dark">{appt.name}</p>
            <span className={`mt-1 inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLE[appt.status]}`}>
              {STATUS_LABEL[appt.status]}
            </span>
          </div>
          <button onClick={onClose} aria-label="Κλείσιμο" className="text-xl leading-none text-ink/40 hover:text-ink/70">
            ✕
          </button>
        </div>

        <div className="px-6 py-2">
          <Row label="Υπηρεσία">{serviceLabel(appt.service)}</Row>
          <Row label="Ημερομηνία">{appt.date}</Row>
          <Row label="Ώρα">{appt.time}</Row>
          <Row label="Τηλέφωνο">
            <a href={`tel:${appt.phone}`} className="text-petrol hover:underline">{appt.phone}</a>
          </Row>
          <Row label="Email">
            {appt.email ? (
              <a href={`mailto:${appt.email}`} className="text-petrol hover:underline">{appt.email}</a>
            ) : (
              <span className="text-ink/40">χωρίς email</span>
            )}
          </Row>
          <Row label="Ταμείο / Ασφάλεια">{insuranceLabel(appt.insurance)}</Row>
          <Row label="Viber">{appt.viber ? "Ναι" : "Όχι"}</Row>
          {appt.notes && <Row label="Σημειώσεις">{appt.notes}</Row>}
          <Row label="Καταχωρήθηκε">{new Date(appt.createdAt).toLocaleString("el-GR")}</Row>
          <Row label="Κωδικός">{appt.id}</Row>
        </div>

        <div className="flex flex-wrap justify-end gap-2 border-t border-ink/10 px-6 py-4">
          {appt.status !== "confirmed" && (
            <button onClick={() => onSetStatus(appt.id, "confirmed")} className="rounded-md bg-petrol px-3.5 py-2 text-xs font-semibold text-white hover:bg-petrol-dark">
              Επιβεβαίωση
            </button>
          )}
          {appt.status !== "cancelled" && (
            <button onClick={() => onSetStatus(appt.id, "cancelled")} className="rounded-md border border-ink/15 px-3.5 py-2 text-xs font-semibold text-ink/60 hover:border-red-400 hover:text-red-600">
              Ακύρωση
            </button>
          )}
          <button onClick={onClose} className="rounded-md border border-ink/15 px-3.5 py-2 text-xs font-semibold text-ink/70 hover:bg-ink/5">
            Κλείσιμο
          </button>
        </div>
      </div>
    </div>
  );
}

function AddBookingModal({
  blocks,
  onClose,
  onCreated,
}: {
  blocks: Block[];
  onClose: () => void;
  onCreated: () => void;
}) {
  const [service, setService] = useState<string>(SERVICES[5].key);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [insurance, setInsurance] = useState<string>(INSURANCES[0].key);
  const [viber, setViber] = useState(false);
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<BookingStatus>("confirmed");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const availableSlots = date ? bookableSlots(date, TIME_SLOTS, blocks) : TIME_SLOTS;
  const dayClosed = date ? isClosedDay(date) : false;
  const todayStr = new Date().toISOString().slice(0, 10);

  const label = "block text-sm font-medium text-ink/70 mb-1.5";
  const field =
    "w-full rounded-lg border border-ink/15 bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-petrol focus:ring-2 focus:ring-petrol/20";

  async function submit() {
    if (!date || !time || !name.trim() || !phone.trim()) {
      setError("Συμπληρώστε υπηρεσία, ημερομηνία, ώρα, όνομα και τηλέφωνο.");
      return;
    }
    if (dayClosed || !availableSlots.includes(time)) {
      setError("Αυτή η ώρα δεν είναι διαθέσιμη (κλειστά ή μπλοκαρισμένα).");
      return;
    }
    setError("");
    setSaving(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service, date, time, name, phone, email, insurance, viber, notes, status }),
      });
      if (res.status === 409) {
        setError("Αυτή η ώρα δεν είναι διαθέσιμη.");
        return;
      }
      if (!res.ok) throw new Error("Request failed");
      onCreated();
      onClose();
    } catch {
      setError("Σφάλμα δικτύου. Δοκιμάστε ξανά.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div onMouseDown={onClose} className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/40 px-4 py-6 backdrop-blur-sm">
      <div onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-modal="true" className="max-h-full w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-4">
          <p className="font-display text-2xl text-petrol-dark">Νέο ραντεβού</p>
          <button onClick={onClose} aria-label="Κλείσιμο" className="text-xl leading-none text-ink/40 hover:text-ink/70">✕</button>
        </div>

        <div className="grid gap-4 px-6 py-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={label}>Υπηρεσία</label>
            <select className={field} value={service} onChange={(e) => setService(e.target.value)}>
              {SERVICES.map((s) => (
                <option key={s.key} value={s.key}>{s.el}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={label}>Ημερομηνία</label>
            <input type="date" min={todayStr} className={field} value={date} onChange={(e) => { setDate(e.target.value); setTime(""); }} />
          </div>
          <div>
            <label className={label}>Ώρα</label>
            <select className={field} value={time} disabled={!date || dayClosed || availableSlots.length === 0} onChange={(e) => setTime(e.target.value)}>
              <option value="">Επιλέξτε ώρα</option>
              {availableSlots.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            {date && (dayClosed || availableSlots.length === 0) && (
              <p className="mt-1.5 text-xs text-red-600">Δεν υπάρχουν διαθέσιμες ώρες αυτή την ημέρα.</p>
            )}
          </div>
          <div>
            <label className={label}>Ονοματεπώνυμο</label>
            <input className={field} value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label className={label}>Τηλέφωνο</label>
            <input className={field} inputMode="tel" placeholder="+30 …" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label className={label}>Email (προαιρετικά)</label>
            <input className={field} type="email" inputMode="email" placeholder="name@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label className={label}>Ταμείο / Ασφάλεια</label>
            <select className={field} value={insurance} onChange={(e) => setInsurance(e.target.value)}>
              {INSURANCES.map((i) => (
                <option key={i.key} value={i.key}>{i.el}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={label}>Κατάσταση</label>
            <select className={field} value={status} onChange={(e) => setStatus(e.target.value as BookingStatus)}>
              <option value="confirmed">Επιβεβαιωμένο</option>
              <option value="pending">Σε αναμονή</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className={label}>Σχόλια (προαιρετικά)</label>
            <textarea rows={2} className={field} value={notes} onChange={(e) => setNotes(e.target.value)} />
          </div>
          <label className="flex items-center gap-2.5 text-sm text-ink/80 sm:col-span-2">
            <input type="checkbox" checked={viber} onChange={(e) => setViber(e.target.checked)} className="h-4 w-4 rounded border-ink/30 text-petrol focus:ring-petrol" />
            Προτιμά επικοινωνία στο Viber
          </label>
        </div>

        {error && <p className="px-6 text-sm text-red-600">{error}</p>}

        <div className="flex justify-end gap-2 border-t border-ink/10 px-6 py-4">
          <button onClick={onClose} className="rounded-md border border-ink/15 px-3.5 py-2 text-xs font-semibold text-ink/70 hover:bg-ink/5">
            Άκυρο
          </button>
          <button onClick={submit} disabled={saving} className="rounded-md bg-petrol px-4 py-2 text-xs font-semibold text-white hover:bg-petrol-dark disabled:opacity-60">
            {saving ? "…" : "Καταχώρηση"}
          </button>
        </div>
      </div>
    </div>
  );
}

