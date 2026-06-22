"use client";

import { useEffect, useRef, useState } from "react";
import type { Appointment, Block } from "@/lib/types";
import {
  isClosedDay,
  isDayFullyBlocked,
  openWindow,
  toHHMM,
  toMinutes,
} from "@/lib/availability";

const WEEKDAYS = ["Δε", "Τρ", "Τε", "Πε", "Πα", "Σά", "Κυ"];
const MONTHS = [
  "Ιανουάριος", "Φεβρουάριος", "Μάρτιος", "Απρίλιος", "Μάιος", "Ιούνιος",
  "Ιούλιος", "Αύγουστος", "Σεπτέμβριος", "Οκτώβριος", "Νοέμβριος", "Δεκέμβριος",
];

const ymd = (y: number, m: number, d: number) =>
  `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

const CLOSED_BG = {
  backgroundImage:
    "repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(15,42,52,0.05) 4px, rgba(15,42,52,0.05) 8px)",
} as const;

type Stat = { confirmed: number; pending: number };

export default function Calendar({
  items,
  blocks,
  selected,
  onSelect,
  onChanged,
}: {
  items: Appointment[];
  blocks: Block[];
  selected: string | null;
  onSelect: (d: string | null) => void;
  onChanged: () => void;
}) {
  const now = new Date();
  const [view, setView] = useState({ y: now.getFullYear(), m: now.getMonth() });
  const [menu, setMenu] = useState<{ date: string; x: number; y: number } | null>(null);
  const todayStr = ymd(now.getFullYear(), now.getMonth(), now.getDate());
  const rootRef = useRef<HTMLDivElement>(null);

  // clicking outside the calendar clears the selected day
  useEffect(() => {
    if (!selected) return;
    function onDown(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        onSelect(null);
      }
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [selected, onSelect]);

  // active bookings per day, split by status
  const statsByDate: Record<string, Stat> = {};
  for (const a of items) {
    if (a.status === "cancelled") continue;
    const s = (statsByDate[a.date] ??= { confirmed: 0, pending: 0 });
    if (a.status === "confirmed") s.confirmed++;
    else s.pending++;
  }

  const startOffset = (new Date(view.y, view.m, 1).getDay() + 6) % 7; // Monday-first
  const daysInMonth = new Date(view.y, view.m + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(startOffset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const shift = (delta: number) => {
    const d = new Date(view.y, view.m + delta, 1);
    setView({ y: d.getFullYear(), m: d.getMonth() });
  };

  return (
    <div ref={rootRef} className="rounded-2xl border border-ink/10 bg-white p-5">
      <div className="mb-1 flex items-center justify-between">
        <h2 className="font-display text-xl text-petrol-dark">
          {MONTHS[view.m]} {view.y}
        </h2>
        <div className="flex items-center gap-1.5">
          <button onClick={() => setView({ y: now.getFullYear(), m: now.getMonth() })} className="rounded-full px-3 py-1.5 text-xs font-semibold text-petrol hover:bg-petrol-soft/60">
            Σήμερα
          </button>
          <button onClick={() => shift(-1)} aria-label="Προηγούμενος μήνας" className="flex size-8 items-center justify-center rounded-full text-ink/60 hover:bg-ink/5">‹</button>
          <button onClick={() => shift(1)} aria-label="Επόμενος μήνας" className="flex size-8 items-center justify-center rounded-full text-ink/60 hover:bg-ink/5">›</button>
        </div>
      </div>
      <p className="mb-3 text-xs text-ink/45">Δεξί κλικ ή παρατεταμένο πάτημα σε μια ημέρα για μπλοκάρισμα.</p>

      <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold uppercase tracking-wide text-ink/40">
        {WEEKDAYS.map((w) => (
          <div key={w} className="py-1">{w}</div>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (day === null) return <div key={`b${i}`} />;
          const ds = ymd(view.y, view.m, day);
          const stat = statsByDate[ds];
          const total = (stat?.confirmed ?? 0) + (stat?.pending ?? 0);
          const onlyPending = total > 0 && (stat?.confirmed ?? 0) === 0;
          const closed = isClosedDay(ds);
          const fullBlocked = !closed && isDayFullyBlocked(ds, blocks);
          const partialBlocked =
            !closed && !fullBlocked && blocks.some((b) => b.date === ds && !b.allDay);
          return (
            <DayCell
              key={ds}
              date={ds}
              day={day}
              isSelected={selected === ds}
              isToday={ds === todayStr}
              closed={closed}
              fullBlocked={fullBlocked}
              partialBlocked={partialBlocked}
              total={total}
              onlyPending={onlyPending}
              onSelect={() => onSelect(selected === ds ? null : ds)}
              onMenu={(x, y) => setMenu({ date: ds, x, y })}
            />
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ink/55">
        <Legend cls="bg-petrol-soft">Επιβεβαιωμένα</Legend>
        <Legend cls="bg-amber-100">Μόνο σε αναμονή</Legend>
        <Legend cls="bg-red-100">Μπλοκαρισμένη</Legend>
        <Legend cls="bg-ink/5" striped>Κλειστά / ελεύθερη</Legend>
      </div>

      {menu && (
        <DayMenu
          date={menu.date}
          x={menu.x}
          y={menu.y}
          blocks={blocks.filter((b) => b.date === menu.date)}
          onClose={() => setMenu(null)}
          onChanged={onChanged}
        />
      )}
    </div>
  );
}

function Legend({ cls, striped, children }: { cls: string; striped?: boolean; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`inline-block size-3 rounded ${cls}`} style={striped ? CLOSED_BG : undefined} />
      {children}
    </span>
  );
}

function DayCell({
  date,
  day,
  isSelected,
  isToday,
  closed,
  fullBlocked,
  partialBlocked,
  total,
  onlyPending,
  onSelect,
  onMenu,
}: {
  date: string;
  day: number;
  isSelected: boolean;
  isToday: boolean;
  closed: boolean;
  fullBlocked: boolean;
  partialBlocked: boolean;
  total: number;
  onlyPending: boolean;
  onSelect: () => void;
  onMenu: (x: number, y: number) => void;
}) {
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const longFired = useRef(false);

  const startPress = (x: number, y: number) => {
    longFired.current = false;
    timer.current = setTimeout(() => {
      longFired.current = true;
      onMenu(x, y);
    }, 500);
  };
  const cancelPress = () => timer.current && clearTimeout(timer.current);

  const bg = isSelected
    ? "bg-petrol text-white"
    : fullBlocked
      ? "bg-red-100 text-red-700"
      : total > 0 && onlyPending
        ? "bg-amber-100 font-semibold text-amber-800 hover:bg-amber-100/70"
        : total > 0
          ? "bg-petrol-soft font-semibold text-petrol-dark hover:bg-petrol-soft/70"
          : closed
            ? "text-ink/35"
            : "text-ink/55 hover:bg-ink/5";

  const badgeCls = isSelected
    ? "bg-white/25 text-white"
    : onlyPending
      ? "bg-amber-500 text-white"
      : "bg-petrol text-white";

  return (
    <button
      onClick={() => {
        if (longFired.current) {
          longFired.current = false;
          return;
        }
        onSelect();
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        onMenu(e.clientX, e.clientY);
      }}
      onTouchStart={(e) => startPress(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchEnd={cancelPress}
      onTouchMove={cancelPress}
      style={closed && !isSelected ? CLOSED_BG : undefined}
      title={closed ? "Κλειστά (εκτός ωραρίου)" : undefined}
      className={`relative flex h-12 flex-col items-center justify-center rounded-lg text-sm transition ${bg} ${
        isToday && !isSelected ? "ring-1 ring-petrol/50" : ""
      }`}
    >
      {day}
      {total > 0 && (
        <span className={`mt-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold ${badgeCls}`}>
          {total}
        </span>
      )}
      {fullBlocked && <span className="absolute right-1 top-1 text-[10px]">🔒</span>}
      {partialBlocked && <span className="absolute right-1 top-1 size-1.5 rounded-full bg-red-500" />}
    </button>
  );
}

function DayMenu({
  date,
  x,
  y,
  blocks,
  onClose,
  onChanged,
}: {
  date: string;
  x: number;
  y: number;
  blocks: Block[];
  onClose: () => void;
  onChanged: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const closed = isClosedDay(date);
  const win = openWindow(date);
  const [step, setStep] = useState<"ask" | "scope" | "time">("ask");
  const [busy, setBusy] = useState(false);

  const openMin = win ? toMinutes(win.open) : 0;
  const closeMin = win ? toMinutes(win.close) : 0;
  const [startMin, setStartMin] = useState(openMin);
  const [endMin, setEndMin] = useState(Math.min(openMin + 60, closeMin));

  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  async function block(payload: { allDay: boolean; start?: string; end?: string }) {
    setBusy(true);
    await fetch("/api/blocks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date, ...payload }),
    });
    setBusy(false);
    onChanged();
    onClose();
  }

  async function unblock(id: string) {
    setBusy(true);
    await fetch(`/api/blocks/${id}`, { method: "DELETE" });
    setBusy(false);
    onChanged();
  }

  // keep end after start within the open window
  const setStart = (v: number) => {
    setStartMin(v);
    if (endMin <= v) setEndMin(Math.min(v + 30, closeMin));
  };

  const dateLabel = date.split("-").reverse().join("/");
  const style: React.CSSProperties = {
    left: Math.min(x, (typeof window !== "undefined" ? window.innerWidth : 9999) - 280),
    top: y,
  };

  return (
    <div ref={ref} style={style} className="fixed z-[80] w-64 rounded-xl border border-ink/10 bg-white p-3 shadow-2xl">
      <p className="mb-2 text-sm font-semibold text-petrol-dark">{dateLabel}</p>

      {blocks.length > 0 && (
        <div className="mb-2 space-y-1.5 border-b border-ink/10 pb-2">
          <p className="text-xs font-medium text-ink/50">Ενεργά μπλοκ</p>
          {blocks.map((b) => (
            <div key={b.id} className="flex items-center justify-between gap-2 text-sm">
              <span className="text-ink/75">
                {b.allDay ? "Όλη η ημέρα" : `${b.start}–${b.end}`}
              </span>
              <button onClick={() => unblock(b.id)} disabled={busy} className="text-xs font-semibold text-red-600 hover:underline disabled:opacity-50">
                Ξεμπλοκάρισμα
              </button>
            </div>
          ))}
        </div>
      )}

      {closed ? (
        <p className="text-sm text-ink/60">Κλειστά (εκτός ωραρίου). Αυτόματο μπλοκ.</p>
      ) : step === "ask" ? (
        <div className="space-y-2">
          <p className="text-sm text-ink/70">Μπλοκάρισμα αυτής της ημέρας;</p>
          <div className="flex gap-2">
            <button onClick={() => setStep("scope")} className="flex-1 rounded-md bg-petrol px-3 py-2 text-xs font-semibold text-white hover:bg-petrol-dark">
              Ναι
            </button>
            <button onClick={onClose} className="flex-1 rounded-md border border-ink/15 px-3 py-2 text-xs font-semibold text-ink/60 hover:bg-ink/5">
              Άκυρο
            </button>
          </div>
        </div>
      ) : step === "scope" ? (
        <div className="space-y-2">
          <p className="text-sm text-ink/70">Όλη την ημέρα;</p>
          <div className="flex flex-col gap-2">
            <button onClick={() => block({ allDay: true })} disabled={busy} className="rounded-md bg-petrol px-3 py-2 text-xs font-semibold text-white hover:bg-petrol-dark disabled:opacity-50">
              Ναι, όλη η ημέρα
            </button>
            <button onClick={() => setStep("time")} className="rounded-md border border-petrol px-3 py-2 text-xs font-semibold text-petrol hover:bg-petrol-soft/60">
              Όχι, επιλογή ώρας
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="text-center text-sm font-semibold text-petrol-dark">
            {toHHMM(startMin)} – {toHHMM(endMin)}
          </div>
          <div className="relative h-6">
            <div className="absolute top-1/2 h-1.5 w-full -translate-y-1/2 rounded-full bg-ink/15" />
            <div
              className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-petrol"
              style={{
                left: `${((startMin - openMin) / (closeMin - openMin)) * 100}%`,
                right: `${((closeMin - endMin) / (closeMin - openMin)) * 100}%`,
              }}
            />
            <input
              type="range"
              aria-label="Από"
              min={openMin}
              max={closeMin}
              step={30}
              value={startMin}
              onChange={(e) => setStart(Math.min(Number(e.target.value), endMin - 30))}
              className="range-dual"
            />
            <input
              type="range"
              aria-label="Έως"
              min={openMin}
              max={closeMin}
              step={30}
              value={endMin}
              onChange={(e) => setEndMin(Math.max(Number(e.target.value), startMin + 30))}
              className="range-dual"
            />
          </div>
          <div className="flex justify-between text-[11px] text-ink/45">
            <span>{toHHMM(openMin)}</span>
            <span>{toHHMM(closeMin)}</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => block({ allDay: false, start: toHHMM(startMin), end: toHHMM(endMin) })}
              disabled={busy || endMin <= startMin}
              className="flex-1 rounded-md bg-petrol px-3 py-2 text-xs font-semibold text-white hover:bg-petrol-dark disabled:opacity-50"
            >
              Μπλοκάρισμα
            </button>
            <button onClick={() => setStep("scope")} className="rounded-md border border-ink/15 px-3 py-2 text-xs font-semibold text-ink/60 hover:bg-ink/5">
              Πίσω
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
