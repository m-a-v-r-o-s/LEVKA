"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/dict";
import { tr } from "@/lib/dict";

export const STORAGE_KEY = "levka-cookie-consent";

export default function CookieConsent({ lang }: { lang: Lang }) {
  const [visible, setVisible] = useState(false);
  const [managing, setManaging] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
  }, []);

  const save = (opts: { analytics: boolean }) => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ necessary: true, analytics: opts.analytics, at: Date.now() })
    );
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookies"
      // left/right-20 (not inset-x) keeps the banner clear of the floating
      // contact buttons in the bottom-right corner on narrow phones.
      className="fixed bottom-3 left-3 right-20 z-[60] max-w-md rounded-2xl border border-ink/10 bg-white/95 p-5 shadow-xl shadow-black/10 backdrop-blur sm:right-auto sm:bottom-6 sm:left-6"
    >
      <span className="eyebrow">Cookies</span>

      {!managing ? (
        <>
          <p className="mt-2 text-sm text-ink/70">
            {tr("cookie_text", lang)}{" "}
            <a href="/privacy" className="font-semibold text-petrol underline-offset-2 hover:underline">
              {tr("footer_privacy", lang)}
            </a>
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              onClick={() => save({ analytics: true })}
              className="rounded-full bg-petrol px-4 py-2 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              {tr("cookie_accept_all", lang)}
            </button>
            <button
              onClick={() => save({ analytics: false })}
              className="rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold text-ink/70 transition-colors hover:bg-ink/5"
            >
              {tr("cookie_reject_all", lang)}
            </button>
            <button
              onClick={() => setManaging(true)}
              className="px-1 text-sm font-semibold text-petrol underline-offset-2 hover:underline"
            >
              {tr("cookie_manage", lang)}
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="mt-3 space-y-3">
            {/* Strictly necessary — always on */}
            <label className="flex gap-3">
              <input
                type="checkbox"
                checked
                disabled
                className="mt-0.5 h-4 w-4 rounded border-ink/30 text-petrol focus:ring-petrol"
              />
              <span>
                <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                  {tr("cookie_necessary_title", lang)}
                  <span className="rounded-full bg-petrol-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-petrol-dark">
                    {tr("cookie_always_on", lang)}
                  </span>
                </span>
                <span className="mt-0.5 block text-xs text-ink/60">{tr("cookie_necessary_desc", lang)}</span>
              </span>
            </label>

            {/* Analytics — optional */}
            <label className="flex gap-3">
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-ink/30 text-petrol focus:ring-petrol"
              />
              <span>
                <span className="block text-sm font-semibold text-ink">{tr("cookie_analytics_title", lang)}</span>
                <span className="mt-0.5 block text-xs text-ink/60">{tr("cookie_analytics_desc", lang)}</span>
              </span>
            </label>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              onClick={() => save({ analytics })}
              className="rounded-full bg-petrol px-4 py-2 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              {tr("cookie_save", lang)}
            </button>
            <button
              onClick={() => save({ analytics: true })}
              className="rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold text-ink/70 transition-colors hover:bg-ink/5"
            >
              {tr("cookie_accept_all", lang)}
            </button>
            <button
              onClick={() => setManaging(false)}
              className="px-1 text-sm font-semibold text-petrol underline-offset-2 hover:underline"
            >
              {tr("cookie_back", lang)}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
