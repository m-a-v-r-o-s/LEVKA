"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/dict";
import { tr } from "@/lib/dict";

const STORAGE_KEY = "levka-cookie-consent";

export default function CookieConsent({ lang }: { lang: Lang }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
  }, []);

  const decide = (choice: "accepted" | "declined") => {
    localStorage.setItem(STORAGE_KEY, choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookies"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-2xl border border-ink/10 bg-white/95 p-4 shadow-xl shadow-black/10 backdrop-blur sm:inset-x-auto sm:left-6 sm:bottom-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink/70">{tr("cookie_text", lang)}</p>
        <div className="flex shrink-0 gap-2">
          <button
            onClick={() => decide("declined")}
            className="rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold text-ink/70 transition-colors hover:bg-ink/5"
          >
            {tr("cookie_decline", lang)}
          </button>
          <button
            onClick={() => decide("accepted")}
            className="rounded-full bg-petrol px-4 py-2 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            {tr("cookie_accept", lang)}
          </button>
        </div>
      </div>
    </div>
  );
}
