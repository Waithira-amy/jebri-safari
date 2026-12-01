// src/components/ui/WhatsAppFloat.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

const WHATSAPP_MESSAGE =
  "Hello Jebri Safaris! I'd love to plan a safari.";

const WHATSAPP_CONTACTS = [
  {
    id: "kenya",
    region: "Tanzania Desk",
    displayNumber: "+255 767 877 108",
    href: `https://wa.me/255767877108?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  },
  {
    id: "tanzania",
    region: "Tanzania Desk",
    displayNumber: "+255 787 996 608",
    href: `https://wa.me/255787996608?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  },
] as const;

export default function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6"
    >
      {open && (
        <div
          role="dialog"
          aria-label="Choose a WhatsApp number"
          className="w-64 rounded-2xl border border-black/10 bg-[#18181A] p-3 text-white shadow-[0_18px_40px_-10px_rgba(0,0,0,0.45)]"
        >
          <div className="mb-2 flex items-center justify-between px-1">
            <span className="text-[11px] font-semibold tracking-wider text-neutral-300 uppercase">
              Chat on WhatsApp
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp options"
              className="rounded-full p-1 text-neutral-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-1.5">
            {WHATSAPP_CONTACTS.map((contact) => (
              <a
                key={contact.id}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex flex-col rounded-xl border border-white/10 bg-white/5 px-3 py-2 transition hover:border-[#25D366]/60 hover:bg-[#25D366]/15"
              >
                <span className="text-[10px] font-semibold tracking-wider text-[#25D366] uppercase">
                  {contact.region}
                </span>
                <span className="mt-0.5 font-mono text-xs font-semibold text-white">
                  {contact.displayNumber}
                </span>
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Chat with Jebri Safaris on WhatsApp"
        className="flex items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_12px_30px_-4px_rgba(37,211,102,0.55)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#1EBE5D] sm:px-4 sm:py-3"
      >
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          aria-hidden="true"
          className="h-6 w-6 shrink-0"
        >
          <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.71 6.4L3.1 29.01l6.78-1.78a12.74 12.74 0 006.124 1.56h.005c7.058 0 12.796-5.74 12.796-12.8 0-3.42-1.332-6.636-3.75-9.054A12.715 12.715 0 0016.004 3.2zm0 23.43h-.004a10.6 10.6 0 01-5.404-1.48l-.388-.23-4.024 1.056 1.074-3.924-.252-.402a10.587 10.587 0 01-1.626-5.65c0-5.858 4.766-10.624 10.628-10.624 2.838 0 5.506 1.106 7.512 3.114a10.556 10.556 0 013.11 7.514c0 5.86-4.768 10.626-10.626 10.626zm5.83-7.958c-.32-.16-1.89-.932-2.182-1.038-.292-.106-.506-.16-.718.16-.214.32-.826 1.038-1.012 1.252-.186.214-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.492.14-.652.144-.144.32-.372.48-.558.16-.186.212-.32.32-.532.106-.214.054-.4-.026-.56-.08-.16-.718-1.732-.984-2.372-.26-.622-.524-.538-.718-.548l-.612-.01c-.214 0-.56.08-.852.4-.292.32-1.118 1.092-1.118 2.664s1.144 3.09 1.304 3.304c.16.214 2.252 3.438 5.456 4.822.762.33 1.356.526 1.82.674.766.244 1.462.21 2.012.128.614-.092 1.89-.772 2.156-1.518.266-.746.266-1.386.186-1.518-.08-.134-.292-.214-.612-.374z" />
        </svg>

        <span className="hidden text-xs font-bold tracking-wide sm:inline">
          WhatsApp Us
        </span>
      </button>
    </div>
  );
}