"use client";

import { BUSINESS } from "@/lib/config";
import type { Lang } from "@/lib/dict";
import { tr } from "@/lib/dict";

export default function FloatingContacts({ lang }: { lang: Lang }) {
  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      {/* the main button anchors the orbit; secondaries are placed around its center */}
      <div className="relative size-16">
        <a
          href={`viber://chat?number=%2B${BUSINESS.viberNumber}`}
          className="fab fab-sm bg-[#7360F2]"
          style={{ left: "50%", top: "-40px" }}
          aria-label="Viber"
        >
          <IconViber />
        </a>
        <a
          href={`https://m.me/${BUSINESS.messenger}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fab fab-sm bg-[#0A7CFF]"
          style={{ left: "-19px", top: "-19px" }}
          aria-label="Messenger"
        >
          <IconMessenger />
        </a>
        <a
          href={`tel:${BUSINESS.phoneHref}`}
          className="fab bg-petrol"
          style={{ left: "50%", top: "50%" }}
          aria-label={tr("contact_call", lang)}
        >
          <IconPhone />
        </a>
      </div>
    </div>
  );
}

function IconViber() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 1C6.5 1 2 4.9 2 9.7c0 2.6 1.3 4.9 3.4 6.4v3.7l3.3-1.9c1 .2 2.1.4 3.3.4 5.5 0 10-3.9 10-8.6S17.5 1 12 1Zm0 2c4.4 0 8 3 8 6.7s-3.6 6.6-8 6.6c-1.1 0-2.1-.1-3-.4l-.5-.2-1.6.9v-1.8l-.5-.3C4.3 13.9 3.3 12 3.3 9.7 3.3 6 6.9 3 12 3Z" />
    </svg>
  );
}
function IconMessenger() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2C6.4 2 2 6.1 2 11.3c0 2.9 1.4 5.5 3.6 7.2V22l3.3-1.8c.9.2 1.9.4 3.1.4 5.6 0 10-4.1 10-9.3S17.6 2 12 2Zm.9 11.7-2.4-2.6-4.7 2.6 5.2-5.5 2.5 2.6 4.6-2.6-5.2 5.5Z" />
    </svg>
  );
}
function IconPhone() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.3 1.1l-2.1 2.1Z" />
    </svg>
  );
}
