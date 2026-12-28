import Link from "next/link";
import { Mail, MessageCircle, Phone, Globe } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { siteConfig, telUrl, whatsappUrl } from "@/lib/utils";

export type LegalSubGroup = {
  subheading?: string;
  paragraphs?: string[];
  bullets?: string[];
  afterBullets?: string[];
};

export type LegalSection = {
  number: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  afterBullets?: string[];
  subGroups?: LegalSubGroup[];
};

export function LegalDocumentPage({
  breadcrumbLabel,
  title,
  lastUpdated,
  sections,
  showContactAddresses = false,
}: {
  breadcrumbLabel: string;
  title: string;
  lastUpdated?: string;
  sections: LegalSection[];
  showContactAddresses?: boolean;
}) {
  return (
    <main>
      {/* Document Hero Header */}
      <section className="paper-grid bg-[var(--cream)] py-12 md:py-16 border-b border-[var(--line)]">
        <div className="container-shell max-w-4xl">
          <Breadcrumbs items={[{ label: breadcrumbLabel }]} />
          <div className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-[var(--gold)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-black mt-3">
            <span>{siteConfig.unit}</span>
          </div>
          <h1 className="display mt-3 text-3xl sm:text-5xl font-bold text-black leading-tight">
            {title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-zinc-700 font-medium">
            <span>
              <strong>Entity:</strong> Gazette360 – Gazette Publication Services ({siteConfig.unit})
            </span>
            <span>
              <strong>Website:</strong>{" "}
              <a
                href={`https://${siteConfig.websiteDisplay}`}
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-black"
              >
                {siteConfig.websiteDisplay}
              </a>
            </span>
            {lastUpdated && (
              <span>
                <strong>Last Updated:</strong> {lastUpdated}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Document Body */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container-shell max-w-4xl space-y-6">
          {sections.map((section) => (
            <article
              key={section.number}
              id={`section-${section.number}`}
              className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-xs hover:border-[var(--gold)]/60 transition"
            >
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-black flex items-baseline gap-2.5 pb-3 border-b border-zinc-100">
                <span className="inline-grid min-w-8 h-8 px-2 place-items-center rounded-lg bg-black text-[var(--gold)] text-sm font-sans font-bold shrink-0">
                  {section.number}
                </span>
                <span>{section.title}</span>
              </h2>

              <div className="mt-4 space-y-3.5 text-sm sm:text-[15px] leading-relaxed text-zinc-700">
                {section.paragraphs?.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc pl-5 space-y-2 text-zinc-700 marker:text-[#8f6a00]">
                    {section.bullets.map((b, idx) => (
                      <li key={idx}>{b}</li>
                    ))}
                  </ul>
                )}

                {section.afterBullets?.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}

                {section.subGroups?.map((grp, gIdx) => (
                  <div key={gIdx} className="pt-2 space-y-2.5">
                    {grp.subheading && (
                      <h3 className="font-serif text-base sm:text-lg font-bold text-black">
                        {grp.subheading}
                      </h3>
                    )}
                    {grp.paragraphs?.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                    {grp.bullets && grp.bullets.length > 0 && (
                      <ul className="list-disc pl-5 space-y-1.5 text-zinc-700 marker:text-[#8f6a00]">
                        {grp.bullets.map((b, idx) => (
                          <li key={idx}>{b}</li>
                        ))}
                      </ul>
                    )}
                    {grp.afterBullets?.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                ))}
              </div>
            </article>
          ))}

          {/* Official Contact Card at Bottom */}
          <div className="rounded-3xl border-2 border-black bg-[var(--cream)] p-6 sm:p-8 space-y-5 mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#8f6a00]">
                  Official Contact Details
                </p>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-black">
                  Gazette360 – Gazette Publication Services
                </h2>
                <p className="text-xs font-semibold text-zinc-600">{siteConfig.unit}</p>
              </div>
              <span className="rounded-full bg-[var(--gold)] px-3.5 py-1 text-xs font-bold text-black">
                {siteConfig.tagline}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 text-xs sm:text-sm">
              <a
                href={telUrl()}
                className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-3.5 hover:border-[var(--gold)] transition"
              >
                <Phone size={18} className="text-[#8f6a00] shrink-0" />
                <div>
                  <span className="block text-[11px] font-bold uppercase text-zinc-500">Phone / Grievance</span>
                  <span className="font-bold text-black">{siteConfig.phone}</span>
                </div>
              </a>

              <a
                href={whatsappUrl("Hi, I have a query regarding Gazette360 legal terms/policies.")}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-3.5 hover:border-emerald-500 transition"
              >
                <MessageCircle size={18} className="text-emerald-600 shrink-0" />
                <div>
                  <span className="block text-[11px] font-bold uppercase text-zinc-500">WhatsApp</span>
                  <span className="font-bold text-black">{siteConfig.whatsappDisplay}</span>
                </div>
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-3.5 hover:border-[var(--gold)] transition sm:col-span-2 lg:col-span-1"
              >
                <Mail size={18} className="text-[#8f6a00] shrink-0" />
                <div className="min-w-0">
                  <span className="block text-[11px] font-bold uppercase text-zinc-500">Email</span>
                  <span className="font-bold text-black break-all">{siteConfig.email}</span>
                </div>
              </a>
            </div>

            {showContactAddresses && (
              <div className="grid gap-4 sm:grid-cols-2 pt-2 text-xs text-zinc-700 leading-relaxed">
                <div className="rounded-xl border border-zinc-200 bg-white p-4">
                  <p className="font-bold text-black mb-1">Office Address (New Delhi)</p>
                  <p>{siteConfig.officeAddress.contactPerson}</p>
                  {siteConfig.officeAddress.lines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
                <div className="rounded-xl border border-zinc-200 bg-white p-4">
                  <p className="font-bold text-black mb-1">Hyderabad Address</p>
                  <p>{siteConfig.hyderabadAddress.contactPerson}</p>
                  {siteConfig.hyderabadAddress.lines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-black/10 text-xs text-zinc-600">
              <span className="flex items-center gap-1.5">
                <Globe size={14} className="text-[#8f6a00]" />
                Website:{" "}
                <a
                  href={`https://${siteConfig.websiteDisplay}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-black hover:underline"
                >
                  {siteConfig.websiteDisplay}
                </a>
              </span>
              <div className="flex flex-wrap gap-4 font-semibold text-black">
                <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
                <Link href="/terms" className="hover:underline">Terms &amp; Conditions</Link>
                <Link href="/legal-disclaimer" className="hover:underline">Legal Disclaimer</Link>
                <Link href="/contact" className="hover:underline">Contact Us</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
