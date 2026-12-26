import Link from "next/link";
import { FileText, MessageCircle, Phone } from "lucide-react";
import { telUrl, whatsappUrl } from "@/lib/utils";

export function MobileActions() {
  return (
    <nav
      aria-label="Mobile Bottom Actions"
      className="fixed inset-x-0 bottom-0 z-50 grid h-16 grid-cols-3 border-t border-black/15 bg-white/98 backdrop-blur-md shadow-[0_-8px_30px_rgba(0,0,0,.12)] md:hidden"
    >
      <a
        href={telUrl()}
        className="flex flex-col items-center justify-center gap-1 text-[11px] font-bold text-black hover:bg-zinc-50 transition active:scale-95"
      >
        <Phone size={18} className="text-[#8f6a00]" />
        <span>Call Now</span>
      </a>

      <a
        href={whatsappUrl("Hi, I would like information about Gazette360 publication assistance.")}
        target="_blank"
        rel="noreferrer"
        className="flex flex-col items-center justify-center gap-1 bg-[#ecf8f0] text-[11px] font-bold text-[#176b3a] hover:bg-emerald-100/70 transition active:scale-95 border-x border-emerald-100"
      >
        <MessageCircle size={18} className="fill-[#176b3a] text-white" />
        <span>WhatsApp</span>
      </a>

      <Link
        href="/apply"
        className="flex flex-col items-center justify-center gap-1 bg-[var(--gold)] text-[11px] font-bold text-black hover:bg-[var(--gold-light)] transition active:scale-95 shadow-inner"
      >
        <FileText size={18} />
        <span>Apply Now</span>
      </Link>
    </nav>
  );
}
