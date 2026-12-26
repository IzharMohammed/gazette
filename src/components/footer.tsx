import Image from "next/image";
import Link from "next/link";
import {
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { locations } from "@/data/locations";
import { siteConfig, telUrl, whatsappUrl } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="bg-black pb-12 pt-16 text-white border-t-4 border-[var(--gold)]">
      <div className="container-shell grid gap-10 lg:grid-cols-[1.35fr_0.9fr_0.9fr_0.9fr]">
        {/* Brand & Contact Column */}
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-block rounded-2xl bg-white px-3.5 py-2 shadow-sm transition hover:opacity-95"
            aria-label="Gazette360 Home"
          >
            <Image
              src="/gazette-logo.png"
              alt="Gazette360 – Gazette Publication Services"
              width={210}
              height={70}
              className="h-11 w-auto object-contain"
            />
          </Link>

          <div>
            <p className="font-serif text-base font-bold text-white">
              Gazette360 – Gazette Publication Services
            </p>
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--gold)] mt-0.5">
              A Unit of Vakil360
            </p>
          </div>

          <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-zinc-300">
            Professional, advocate-guided documentation assistance for Gazette publication, name change, surname modification, name correction, affidavit drafting, and newspaper notices across India.
          </p>

          <div className="pt-1 space-y-2.5 text-xs text-zinc-200">
            <a
              href={telUrl()}
              className="flex items-center gap-2.5 hover:text-[var(--gold)] transition"
            >
              <Phone size={14} className="text-[var(--gold)] shrink-0" />
              <span>Phone: {siteConfig.phone}</span>
            </a>
            <a
              href={whatsappUrl("Hi, I would like information about Gazette360 services.")}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 hover:text-[var(--gold)] transition"
            >
              <MessageCircle size={14} className="text-emerald-400 shrink-0" />
              <span>WhatsApp: {siteConfig.whatsappDisplay}</span>
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-2.5 hover:text-[var(--gold)] transition break-all"
            >
              <Mail size={14} className="text-[var(--gold)] shrink-0" />
              <span>{siteConfig.email}</span>
            </a>
            <a
              href={`https://${siteConfig.websiteDisplay}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 hover:text-[var(--gold)] transition"
            >
              <Globe size={14} className="text-[var(--gold)] shrink-0" />
              <span>{siteConfig.websiteDisplay}</span>
            </a>
          </div>
        </div>

        {/* Core Services Column */}
        <div>
          <h2 className="mb-4 font-serif text-base font-bold text-[var(--gold)] uppercase tracking-wider">
            Our Services
          </h2>
          <div className="space-y-2.5 text-xs sm:text-sm text-zinc-300">
            <Link className="block hover:text-[var(--gold)] transition" href="/name-change">
              Name Change Gazette
            </Link>
            <Link className="block hover:text-[var(--gold)] transition" href="/newspaper-publication">
              Newspaper Publication
            </Link>
            <Link className="block hover:text-[var(--gold)] transition" href="/services/gender-change-gazette">
              Gender Change Gazette
            </Link>
            <Link className="block hover:text-[var(--gold)] transition" href="/services/surname-change-gazette">
              Surname Change Gazette
            </Link>
            <Link className="block hover:text-[var(--gold)] transition" href="/services/religion-change-gazette">
              Religion Change Gazette
            </Link>
            <Link className="block hover:text-[var(--gold)] transition" href="/services/minor-name-change-gazette">
              Minor Child Name Change
            </Link>
            <Link className="block hover:text-white transition font-semibold text-[var(--gold)]" href="/services">
              View All Services →
            </Link>
          </div>
        </div>

        {/* Quick Links & Legal Pages Column */}
        <div>
          <h2 className="mb-4 font-serif text-base font-bold text-[var(--gold)] uppercase tracking-wider">
            Quick Links &amp; Legal
          </h2>
          <div className="space-y-2.5 text-xs sm:text-sm text-zinc-300">
            <Link className="block hover:text-[var(--gold)] transition" href="/about">
              About Us
            </Link>
            <Link className="block hover:text-[var(--gold)] transition" href="/contact">
              Contact Us
            </Link>
            <Link className="block hover:text-[var(--gold)] transition" href="/plans">
              Plans &amp; Pricing
            </Link>
            <Link className="block hover:text-[var(--gold)] transition" href="/privacy">
              Privacy Policy
            </Link>
            <Link className="block hover:text-[var(--gold)] transition" href="/terms">
              Terms and Conditions
            </Link>
            <Link className="block hover:text-[var(--gold)] transition" href="/legal-disclaimer">
              Legal Disclaimer
            </Link>
            <Link className="block hover:text-[var(--gold)] transition" href="/track">
              Track Application
            </Link>
            <Link className="block hover:text-[var(--gold)] transition" href="/blog">
              Guidance Blog &amp; FAQs
            </Link>
            <Link className="block hover:text-zinc-300 transition text-zinc-500 text-xs" href="/admin/login">
              Portal Login
            </Link>
          </div>
        </div>

        {/* Office Addresses & Locations Column */}
        <div>
          <h2 className="mb-4 font-serif text-base font-bold text-[var(--gold)] uppercase tracking-wider">
            Office Addresses
          </h2>
          <div className="space-y-4 text-xs text-zinc-300 leading-relaxed">
            <div className="flex items-start gap-2">
              <MapPin size={14} className="text-[var(--gold)] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">New Delhi Office</p>
                <p>Advocate Shaik Mohammad Shafi</p>
                <p>Chamber No. 619, Gate No. 7,</p>
                <p>Patiala House Court, New Delhi – 110001.</p>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <MapPin size={14} className="text-[var(--gold)] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">Hyderabad Office</p>
                <p>Advocate Shaik Mohammad Shafi</p>
                <p>#5-9-13/26, Shop No. 26, Ground Floor,</p>
                <p>Taramandal Complex, Khairtabad, Saifabad,</p>
                <p>Hyderabad, Telangana – 500004, India.</p>
              </div>
            </div>

            <div className="pt-1 border-t border-white/10">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--gold)] mb-1.5">
                PAN India Service
              </p>
              <div className="flex flex-wrap gap-x-2 gap-y-1 text-[11px] text-zinc-400">
                {locations.slice(0, 4).map((loc) => (
                  <Link key={loc.slug} href={`/locations/${loc.slug}`} className="hover:text-white">
                    {loc.name}
                  </Link>
                ))}
                <Link href="/locations" className="text-[var(--gold)] font-semibold hover:underline">
                  All States →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Statutory Disclaimer & Copyright */}
      <div className="container-shell mt-12 border-t border-white/15 pt-6 space-y-3">
        <p className="text-[11px] leading-relaxed text-zinc-400">
          <strong className="text-[var(--gold)]">Legal Disclaimer:</strong> Gazette360.in is a private documentation and application assistance service. We are not a government department or an official Gazette office. Gazette notification, publication and approval are subject to the applicable government authority&apos;s rules and processing. We do not guarantee approval or a specific publication date.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-400 gap-2">
          <span>
            © {new Date().getFullYear()} Gazette360 – Gazette Publication Services (A Unit of Vakil360). All rights reserved.
          </span>
          <span className="text-zinc-300">
            Your Name. Your Identity. Guided by Legal Professionals.
          </span>
        </div>
      </div>
    </footer>
  );
}
