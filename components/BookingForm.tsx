"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { INSURANCES, SERVICES, TIME_SLOTS, tr, type Lang } from "@/lib/dict";
import { bookableSlots, isClosedDay } from "@/lib/availability";
import type { Block } from "@/lib/types";

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9+()\-\s]{7,}$/;

type FieldErrors = Partial<Record<"date" | "time" | "name" | "phone" | "email", string>>;

export default function BookingForm({ lang }: { lang: Lang }) {
  const router = useRouter();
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
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [sending, setSending] = useState(false);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [blocksLoading, setBlocksLoading] = useState(true);

  // load the dentist's blocks so unavailable days/times can't be booked
  useEffect(() => {
    fetch("/api/blocks", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setBlocks(d.blocks ?? []))
      .catch(() => {})
      .finally(() => setBlocksLoading(false));
  }, []);

  // time slots actually bookable for the chosen date (within hours, not blocked)
  const availableSlots = date ? bookableSlots(date, TIME_SLOTS, blocks) : TIME_SLOTS;
  const dayClosed = date ? isClosedDay(date) : false;

  const label = "block text-sm font-medium text-ink/70 mb-1.5";
  const field =
    "w-full rounded-lg border border-ink/15 bg-white px-3.5 py-2.5 text-ink outline-none transition focus:border-petrol focus:ring-2 focus:ring-petrol/20";
  const fieldError = (invalid: boolean) =>
    invalid ? "border-red-400 focus:border-red-500 focus:ring-red-200" : "";

  function validate(): FieldErrors {
    const errs: FieldErrors = {};
    if (!date) errs.date = tr("f_required", lang);
    if (!time) errs.time = tr("f_required", lang);
    else if (dayClosed || !availableSlots.includes(time)) errs.time = tr("f_no_slots", lang);
    if (!name.trim()) errs.name = tr("f_required", lang);
    if (!phone.trim()) errs.phone = tr("f_required", lang);
    else if (!PHONE_RE.test(phone.trim())) errs.phone = tr("f_phone_invalid", lang);
    if (email.trim() && !EMAIL_RE.test(email.trim())) errs.email = tr("f_email_invalid", lang);
    return errs;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) {
      setError(tr("f_required", lang));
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
        setFieldErrors((f) => ({ ...f, time: tr("f_no_slots", lang) }));
        return;
      }
      if (!res.ok) throw new Error("Request failed");
      router.push("/thank-you");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8">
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
            required
            min={todayStr()}
            aria-invalid={!!fieldErrors.date}
            aria-describedby={fieldErrors.date ? "err-date" : undefined}
            className={`${field} ${fieldError(!!fieldErrors.date)}`}
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setTime("");
              setFieldErrors((f) => ({ ...f, date: undefined, time: undefined }));
            }}
          />
          {fieldErrors.date && (
            <p id="err-date" className="mt-1.5 text-xs text-red-600">{fieldErrors.date}</p>
          )}
        </div>
        <div>
          <label className={label}>{tr("f_time", lang)}</label>
          <select
            required
            aria-invalid={!!fieldErrors.time}
            aria-describedby={fieldErrors.time ? "err-time" : undefined}
            className={`${field} ${fieldError(!!fieldErrors.time)}`}
            value={time}
            disabled={!date || dayClosed || availableSlots.length === 0}
            onChange={(e) => {
              setTime(e.target.value);
              setFieldErrors((f) => ({ ...f, time: undefined }));
            }}
          >
            <option value="">{tr("f_pick_time", lang)}</option>
            {availableSlots.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {date && blocksLoading && (
            <p className="mt-1.5 text-xs text-ink/45">
              {lang === "el" ? "Έλεγχος διαθεσιμότητας…" : "Checking availability…"}
            </p>
          )}
          {fieldErrors.time ? (
            <p id="err-time" className="mt-1.5 text-xs text-red-600">{fieldErrors.time}</p>
          ) : (
            date &&
            !blocksLoading &&
            (dayClosed || availableSlots.length === 0) && (
              <p className="mt-1.5 text-xs text-red-600">{tr("f_no_slots", lang)}</p>
            )
          )}
        </div>
        <div>
          <label className={label}>{tr("f_name", lang)}</label>
          <input
            required
            aria-invalid={!!fieldErrors.name}
            aria-describedby={fieldErrors.name ? "err-name" : undefined}
            className={`${field} ${fieldError(!!fieldErrors.name)}`}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setFieldErrors((f) => ({ ...f, name: undefined }));
            }}
          />
          {fieldErrors.name && (
            <p id="err-name" className="mt-1.5 text-xs text-red-600">{fieldErrors.name}</p>
          )}
        </div>
        <div>
          <label className={label}>{tr("f_phone", lang)}</label>
          <input
            required
            type="tel"
            inputMode="tel"
            placeholder="+30 …"
            aria-invalid={!!fieldErrors.phone}
            aria-describedby={fieldErrors.phone ? "err-phone" : undefined}
            className={`${field} ${fieldError(!!fieldErrors.phone)}`}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setFieldErrors((f) => ({ ...f, phone: undefined }));
            }}
          />
          {fieldErrors.phone && (
            <p id="err-phone" className="mt-1.5 text-xs text-red-600">{fieldErrors.phone}</p>
          )}
        </div>
        <div className="sm:col-span-2">
          <label className={label}>{tr("f_email", lang)}</label>
          <input
            className={`${field} ${fieldError(!!fieldErrors.email)}`}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="name@email.com"
            aria-invalid={!!fieldErrors.email}
            aria-describedby={fieldErrors.email ? "err-email" : undefined}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setFieldErrors((f) => ({ ...f, email: undefined }));
            }}
          />
          {fieldErrors.email && (
            <p id="err-email" className="mt-1.5 text-xs text-red-600">{fieldErrors.email}</p>
          )}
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

      {error && (
        <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="mt-5 w-full rounded-full bg-petrol px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-petrol-dark disabled:opacity-60"
      >
        {sending ? "…" : tr("f_submit", lang)}
      </button>
    </form>
  );
}
