"use client";

import { useEffect, useState } from "react";
import { INSURANCES, SERVICES, TIME_SLOTS, tr, type Lang } from "@/lib/dict";
import { bookableSlots, isClosedDay } from "@/lib/availability";
import type { Block } from "@/lib/types";

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export default function BookingForm({ lang }: { lang: Lang }) {
  const [service, setService] = useState<string>(SERVICES[5].key); // first visit (free)
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [insurance, setInsurance] = useState<string>(INSURANCES[0].key);
  const [viber, setViber] = useState(true);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [blocks, setBlocks] = useState<Block[]>([]);

  // load the dentist's blocks so unavailable days/times can't be booked
  useEffect(() => {
    fetch("/api/blocks", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setBlocks(d.blocks ?? []))
      .catch(() => {});
  }, []);

  // time slots actually bookable for the chosen date (within hours, not blocked)
  const availableSlots = date ? bookableSlots(date, TIME_SLOTS, blocks) : TIME_SLOTS;
  const dayClosed = date ? isClosedDay(date) : false;

  const label = "block text-sm font-medium text-ink/70 mb-1.5";
  const field =
    "w-full rounded-lg border border-ink/15 bg-white px-3.5 py-2.5 text-ink outline-none transition focus:border-petrol focus:ring-2 focus:ring-petrol/20";

  async function submit() {
    if (!date || !time || !name.trim() || !phone.trim()) {
      setError(tr("f_required", lang));
      return;
    }
    if (dayClosed || !availableSlots.includes(time)) {
      setError(tr("f_no_slots", lang));
      return;
    }
    setError("");
    setSending(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service,
          date,
          time,
          name,
          phone,
          email,
          insurance,
          viber,
          notes,
        }),
      });
      if (res.status === 409) {
        setError(tr("f_no_slots", lang));
        return;
      }
      if (!res.ok) throw new Error("Request failed");
      setDone(true);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSending(false);
    }
  }

  function reset() {
    setDone(false);
    setDate("");
    setTime("");
    setName("");
    setPhone("");
    setEmail("");
    setNotes("");
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-petrol/20 bg-petrol-soft/60 p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-petrol text-white">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="font-display text-2xl text-petrol-dark">
          {tr("f_success_title", lang)}
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-sm text-ink/70">
          {tr("f_success_body", lang)}
        </p>
        <button
          onClick={reset}
          className="mt-5 rounded-full border border-petrol px-5 py-2 text-sm font-semibold text-petrol transition hover:bg-petrol hover:text-white"
        >
          {tr("f_another", lang)}
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className={label}>{tr("f_service", lang)}</label>
          <select className={field} value={service} onChange={(e) => setService(e.target.value)}>
            {SERVICES.map((s) => (
              <option key={s.key} value={s.key}>
                {s[lang]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={label}>{tr("f_date", lang)}</label>
          <input
            type="date"
            min={todayStr()}
            className={field}
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setTime("");
            }}
          />
        </div>
        <div>
          <label className={label}>{tr("f_time", lang)}</label>
          <select
            className={field}
            value={time}
            disabled={!date || dayClosed || availableSlots.length === 0}
            onChange={(e) => setTime(e.target.value)}
          >
            <option value="">{tr("f_pick_time", lang)}</option>
            {availableSlots.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {date && (dayClosed || availableSlots.length === 0) && (
            <p className="mt-1.5 text-xs text-red-600">{tr("f_no_slots", lang)}</p>
          )}
        </div>
        <div>
          <label className={label}>{tr("f_name", lang)}</label>
          <input className={field} value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label className={label}>{tr("f_phone", lang)}</label>
          <input
            className={field}
            inputMode="tel"
            placeholder="+30 …"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div className="sm:col-span-2">
          <label className={label}>{tr("f_email", lang)}</label>
          <input
            className={field}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="name@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="sm:col-span-2">
          <label className={label}>{tr("f_insurance", lang)}</label>
          <select className={field} value={insurance} onChange={(e) => setInsurance(e.target.value)}>
            {INSURANCES.map((i) => (
              <option key={i.key} value={i.key}>
                {i[lang]}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={label}>{tr("f_notes", lang)}</label>
          <textarea
            rows={2}
            className={field}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
        <label className="sm:col-span-2 flex items-center gap-2.5 text-sm text-ink/80">
          <input
            type="checkbox"
            checked={viber}
            onChange={(e) => setViber(e.target.checked)}
            className="h-4 w-4 rounded border-ink/30 text-petrol focus:ring-petrol"
          />
          {tr("f_viber", lang)}
        </label>
      </div>

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      <button
        onClick={submit}
        disabled={sending}
        className="mt-5 w-full rounded-full bg-petrol px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-petrol-dark disabled:opacity-60"
      >
        {sending ? "…" : tr("f_submit", lang)}
      </button>
    </div>
  );
}
