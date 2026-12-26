import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";

export function ImportantNotice({ compact = false }: { compact?: boolean }) {
  return (
    <section
      aria-label="Important Legal Disclaimer"
      className={compact ? "py-10 bg-zinc-50 border-t border-zinc-200" : "py-10 md:py-14 bg-white border-b border-zinc-200"}
    >
      <div className="container-shell">
        <div className="rounded-3xl border-2 border-black bg-[var(--cream)] shadow-lg overflow-hidden">
          {/* Top Yellow Header Bar */}
          <div className="bg-[var(--gold)] px-6 py-3.5 border-b-2 border-black flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-black">
              <span className="grid size-8 place-items-center rounded-lg bg-black text-[var(--gold)] shrink-0">
                <AlertTriangle size={18} />
              </span>
              <h2 className="font-serif text-lg sm:text-xl font-bold tracking-tight">
                Important Notice &amp; Legal Disclaimer
              </h2>
            </div>
            <span className="rounded-full bg-black px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--gold)]">
              Private Assistance Service
            </span>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-7 bg-white flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-2 text-xs sm:text-sm leading-relaxed text-zinc-700 max-w-4xl">
              <p className="font-semibold text-black">
                Gazette360.in is a private documentation and application assistance service. We are not a government department or an official Gazette office.
              </p>
              <p>
                Gazette notification, publication and approval are subject to the applicable government authority&apos;s rules and processing. We do not guarantee approval or a specific publication date.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="/legal-disclaimer"
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-[var(--gold)]/20 px-4 py-2 text-xs font-bold text-black transition hover:bg-[var(--gold)]"
              >
                Read Full Legal Disclaimer <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
