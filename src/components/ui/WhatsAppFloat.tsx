// src/components/ui/WhatsAppFloat.tsx
"use client";

import React from "react";

const WHATSAPP_URL =
  "https://wa.me/255657253723?text=Hello%20Jebri%20Safaris!%20I'd%20love%20to%20plan%20a%20safari.";

export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Jebri Safaris on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_12px_30px_-4px_rgba(37,211,102,0.55)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#1EBE5D] sm:bottom-6 sm:right-6 sm:px-4 sm:py-3"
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
    </a>
  );
}