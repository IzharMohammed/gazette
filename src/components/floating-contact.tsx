"use client";

import { Phone, MessageCircle } from "lucide-react";
import { siteConfig, telUrl, whatsappUrl } from "@/lib/utils";

export function FloatingContact() {
  return (
    <>
      {/* Floating Call Button - Bottom-Left Corner */}
      <aside aria-label="Quick contact call">
        <a
          href={telUrl()}
          aria-label={`Call us at ${siteConfig.phone}`}
          className="fixed bottom-20 left-4 md:bottom-7 md:left-6 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#FFC400] text-[#111111] p-3 sm:px-4 sm:py-3 md:px-5 md:py-3.5 font-bold shadow-[0_10px_28px_rgba(0,0,0,0.32)] ring-1 ring-[#111111]/15 transition-all duration-300 ease-out hover:scale-105 hover:-translate-y-0.5 hover:bg-[#ffd033] hover:shadow-[0_14px_34px_rgba(255,196,0,0.35)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC400] focus-visible:ring-offset-2"
        >
          <span className="grid size-7 md:size-8 place-items-center rounded-full bg-[#111111]/12 text-[#111111] shrink-0">
            <Phone size={18} strokeWidth={2.4} className="text-[#111111]" />
          </span>
          <span className="hidden sm:inline text-xs md:text-sm font-extrabold tracking-wide text-[#111111]">
            Call Us
          </span>
        </a>
      </aside>

      {/* Floating WhatsApp Button - Bottom-Right Corner */}
      <aside aria-label="Quick contact WhatsApp">
        <a
          href={whatsappUrl("Hi, I visited Gazette360 and would like information about Gazette publication services.")}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="fixed bottom-20 right-4 md:bottom-7 md:right-6 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#1f9d55] text-white p-3 sm:px-4 sm:py-3 md:px-5 md:py-3.5 font-semibold shadow-[0_10px_28px_rgba(0,0,0,0.3)] border border-white/20 transition-all duration-300 ease-out hover:scale-105 hover:-translate-y-0.5 hover:bg-[#178246] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2"
        >
          <span className="grid size-7 md:size-8 place-items-center rounded-full bg-white/20 text-white shrink-0">
            <MessageCircle size={19} className="fill-white" />
          </span>
          <span className="hidden sm:inline text-xs md:text-sm font-bold tracking-wide">
            WhatsApp
          </span>
        </a>
      </aside>
    </>
  );
}
