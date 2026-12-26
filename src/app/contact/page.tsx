import type { Metadata } from "next";
import { Mail, MessageCircle, Phone, Clock, MapPin, Globe } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { LeadForm } from "@/components/lead-form";
import { getSettings } from "@/lib/db";
import { siteConfig, telUrl, whatsappUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact Us | Gazette360 – Gazette Publication Services (A Unit of Vakil360)",
  description:
    "Contact Gazette360 – Gazette Publication Services (A Unit of Vakil360) in New Delhi or Hyderabad for Gazette Name Change, Surname Modification, and Newspaper Publication assistance.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Us | Gazette360 – Gazette Publication Services",
    description:
      "Connect with Advocate Shaik Mohammad Shafi and our legal documentation desk via Phone, WhatsApp, or Email.",
    url: "/contact",
  },
};

export const revalidate = 3600;

export default async function ContactPage() {
  let integrations: Record<string, unknown> = {};
  try {
    integrations = (await getSettings()).integrations || {};
  } catch {}
  const query = String(integrations.map_query || "");

  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${siteConfig.shortName}`,
    description: "Contact Gazette360 – Gazette Publication Services (A Unit of Vakil360) for Gazette publication assistance.",
    mainEntity: {
      "@type": "LegalService",
      name: "Gazette360 – Gazette Publication Services (A Unit of Vakil360)",
      telephone: siteConfig.phone,
      email: siteConfig.email,
      url: siteConfig.url,
      openingHours: "Mo-Sa 09:00-19:00",
    },
  };

  return (
    <main>
      <section className="paper-grid bg-[var(--cream)] py-14 md:py-20 border-b border-[var(--line)]">
        <div className="container-shell max-w-4xl">
          <Breadcrumbs items={[{ label: "Contact Us" }]} />
          <div className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-[var(--gold)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-black mt-3">
            <span>{siteConfig.unit}</span>
          </div>
          <h1 className="display text-4xl sm:text-5xl font-bold text-black leading-tight mt-3">
            Contact Gazette360
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--muted)]">
            Have questions about Gazette notification, name change, surname modification, or newspaper publication requirements? Connect directly with our New Delhi or Hyderabad office.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-22 bg-white">
        <div className="container-shell grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          {/* Contact Details Column */}
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-2xl font-bold text-black">
                Direct Contact Channels
              </h2>
              <p className="text-xs font-semibold text-[#8f6a00] mt-1">
                Gazette360 – Gazette Publication Services ({siteConfig.unit})
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={telUrl()}
                className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-[var(--cream)] p-5 transition hover:border-[var(--gold)] hover:bg-white hover:shadow-md"
              >
                <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-black text-[var(--gold)]">
                  <Phone size={22} />
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                    Mobile / Helpline
                  </span>
                  <span className="text-base sm:text-lg font-bold text-black">
                    {siteConfig.phone}
                  </span>
                  <span className="block text-xs text-zinc-500">Mon – Sat (9:00 AM – 7:00 PM IST)</span>
                </div>
              </a>

              <a
                href={whatsappUrl("Hi, I would like information about Gazette360 publication assistance.")}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-[var(--cream)] p-5 transition hover:border-emerald-500 hover:bg-white hover:shadow-md"
              >
                <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#1f9d55] text-white">
                  <MessageCircle size={22} />
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                    WhatsApp Desk
                  </span>
                  <span className="text-base sm:text-lg font-bold text-black">
                    {siteConfig.whatsappDisplay}
                  </span>
                  <span className="block text-xs text-emerald-700 font-medium">Direct WhatsApp click-to-chat</span>
                </div>
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-[var(--cream)] p-5 transition hover:border-[var(--gold)] hover:bg-white hover:shadow-md"
              >
                <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-black text-[var(--gold)]">
                  <Mail size={22} />
                </div>
                <div className="min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                    Official Email
                  </span>
                  <span className="text-sm sm:text-base font-bold text-black break-all block">
                    {siteConfig.email}
                  </span>
                  <span className="block text-xs text-zinc-500">Document verifications &amp; enquiries</span>
                </div>
              </a>

              <a
                href={`https://${siteConfig.websiteDisplay}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-[var(--cream)] p-5 transition hover:border-[var(--gold)] hover:bg-white hover:shadow-md"
              >
                <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-black text-[var(--gold)]">
                  <Globe size={22} />
                </div>
                <div className="min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                    Website
                  </span>
                  <span className="text-sm sm:text-base font-bold text-black break-all block">
                    {siteConfig.websiteDisplay}
                  </span>
                </div>
              </a>
            </div>

            {/* Office Addresses */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 text-xs text-zinc-700 space-y-1.5 leading-relaxed">
                <div className="flex items-center gap-2 font-bold text-black text-sm mb-1">
                  <MapPin size={16} className="text-[#8f6a00] shrink-0" />
                  <span>Office Address</span>
                </div>
                <p className="font-semibold text-black">{siteConfig.officeAddress.contactPerson}</p>
                {siteConfig.officeAddress.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 text-xs text-zinc-700 space-y-1.5 leading-relaxed">
                <div className="flex items-center gap-2 font-bold text-black text-sm mb-1">
                  <MapPin size={16} className="text-[#8f6a00] shrink-0" />
                  <span>Hyderabad Address</span>
                </div>
                <p className="font-semibold text-black">{siteConfig.hyderabadAddress.contactPerson}</p>
                {siteConfig.hyderabadAddress.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 text-xs text-zinc-600 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-black">
                <Clock size={15} className="text-[#8f6a00]" />
                Operating Hours
              </div>
              <p>Monday to Saturday: 9:00 AM – 7:00 PM IST</p>
              <p>Sunday: Online WhatsApp Support available for queries.</p>
            </div>

            {query && (
              <div className="rounded-2xl border border-zinc-200 overflow-hidden shadow-xs">
                <iframe
                  title="Office location map"
                  loading="lazy"
                  className="h-64 w-full"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`}
                />
              </div>
            )}
          </div>

          {/* Form Column */}
          <div className="legal-shadow rounded-3xl border border-zinc-200 bg-white p-7 sm:p-9 h-fit">
            <span className="eyebrow">Message Us</span>
            <h2 className="font-serif text-2xl font-bold text-black mt-1 mb-2">
              Send an Enquiry
            </h2>
            <p className="text-xs text-[var(--muted)] mb-5">
              Fill in your details and requirement. Our team will contact you promptly.
            </p>
            <LeadForm />
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
    </main>
  );
}
