import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  Eye,
  FileCheck2,
  Globe2,
  HeartHandshake,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Scale,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { siteConfig, telUrl, whatsappUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us | Gazette360 – Gazette Publication Services (A Unit of Vakil360)",
  description:
    "Gazette360 – Gazette Publication Services, a unit of Vakil360. Professionally guided, advocate-supported name change documentation and Gazette publication assistance across India and for NRIs.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Us | Gazette360 – Gazette Publication Services",
    description:
      "Professionally Guided. Advocate-Supported. Documentation Made Simple. Dedicated Gazette publication unit of Vakil360.",
    url: "/about",
  },
};

const ourServicesList = [
  "Gazette Publication for Name Change",
  "Name Change and Surname Change",
  "Name Correction and Spelling Correction",
  "Affidavit Drafting for Name Change",
  "Newspaper Publication Coordination",
  "Preparation of Supporting Documents",
  "Gazette Publication Assistance for NRIs",
  "Guidance on Name Change Documentation for Personal and Official Records",
];

const whyChooseReasons = [
  {
    title: "Advocate-Guided Assistance",
    desc: "Our services are supported by legal professionals who understand the importance of proper documentation and applicable procedures.",
    icon: Scale,
  },
  {
    title: "Professional Documentation",
    desc: "We assist in preparing and organising the required documents with attention to accuracy and completeness.",
    icon: FileCheck2,
  },
  {
    title: "Clear and Transparent Process",
    desc: "We explain the documentation requirements, process steps and applicable service charges before proceeding.",
    icon: Eye,
  },
  {
    title: "Convenient and Accessible",
    desc: "We aim to make the process convenient for clients through organised coordination and remote assistance wherever available.",
    icon: Globe2,
  },
  {
    title: "Personalised Support",
    desc: "Every name-change matter is different. We provide guidance based on the applicant's individual requirements and circumstances.",
    icon: UserCheck,
  },
  {
    title: "Confidentiality and Care",
    desc: "We understand that identity-related documents contain personal information. We handle client information with care and discretion.",
    icon: Lock,
  },
];

export default function AboutPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Gazette360 – Gazette Publication Services",
    description:
      "Gazette360 is a dedicated Gazette Publication Services unit of Vakil360, providing advocate-guided assistance with name-change documentation and Gazette publication procedures.",
    publisher: {
      "@type": "LegalService",
      name: "Gazette360 – Gazette Publication Services (A Unit of Vakil360)",
      url: siteConfig.url,
      telephone: siteConfig.phone,
      email: siteConfig.email,
    },
  };

  return (
    <main>
      {/* Hero Header */}
      <section className="paper-grid bg-[var(--cream)] py-14 md:py-20 border-b border-[var(--line)]">
        <div className="container-shell">
          <Breadcrumbs items={[{ label: "About Us" }]} />

          <div className="max-w-4xl mt-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-[var(--gold)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-black mb-4">
              <Sparkles size={14} />
              <span>A Unit of Vakil360</span>
            </div>

            <h1 className="display text-3xl sm:text-5xl lg:text-6xl font-bold text-black leading-tight">
              Gazette360 – Gazette Publication Services
            </h1>
            <p className="mt-3 font-serif text-lg sm:text-2xl font-bold text-[#8f6a00]">
              Professionally Guided. Advocate-Supported. Documentation Made Simple.
            </p>

            <div className="mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-zinc-700">
              <p>
                At Gazette360, we believe that changing your name or surname is more than just a documentation process — it is an important step in your personal identity.
              </p>
              <p>
                Whether you wish to change your name, adopt a new surname, correct a spelling error or update your personal records, we understand the importance of completing the process with proper documentation and clarity.
              </p>
              <p>
                Gazette360 is a dedicated Gazette Publication Services unit of Vakil360, established to provide professional assistance with name-change documentation and Gazette publication procedures.
              </p>
              <p>
                Our services are guided by legal professionals, including advocates, who understand the importance of accurate documentation and compliance with applicable procedures.
              </p>
              <p>
                We aim to make the name-change process simpler, more organised and accessible for individuals and families across India, including Non-Resident Indians (NRIs).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are & Our Services */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-2 items-start">
          {/* Who We Are */}
          <div className="space-y-5 text-zinc-700 leading-relaxed text-base sm:text-lg">
            <p className="eyebrow">About The Unit</p>
            <h2 className="display text-3xl sm:text-4xl font-bold text-black">
              Who We Are
            </h2>
            <p>
              Gazette360 is a professional documentation service operating under the umbrella of Vakil360.
            </p>
            <p>
              With a focus on legal documentation and procedural assistance, we help individuals navigate the process of name change, surname change, name correction and Gazette publication.
            </p>
            <p>
              We believe that every client deserves clear guidance, transparent communication and professional support when making an important change to their identity.
            </p>
            <p>
              Our approach combines documentation assistance with advocate-guided support to help clients understand the process and proceed with confidence.
            </p>

            <div className="pt-4 flex flex-wrap gap-3">
              <Button asChild variant="gold" size="lg" className="font-bold">
                <Link href="/apply">
                  Apply Now <ArrowRight size={17} />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="font-bold">
                <Link href="/plans">View Plans &amp; Pricing</Link>
              </Button>
            </div>
          </div>

          {/* Our Services Box */}
          <div className="rounded-3xl border-2 border-black bg-[var(--cream)] p-7 sm:p-9 shadow-lg">
            <div className="flex items-center gap-3.5 pb-5 border-b border-black/10">
              <div className="grid size-12 place-items-center rounded-xl bg-black text-[var(--gold)] shrink-0">
                <Scale size={24} />
              </div>
              <div>
                <span className="eyebrow">Scope of Assistance</span>
                <h2 className="font-serif text-2xl font-bold text-black">Our Services</h2>
              </div>
            </div>

            <p className="mt-5 text-sm font-semibold text-black">
              Gazette360 provides assistance with:
            </p>

            <ul className="mt-4 space-y-3">
              {ourServicesList.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-800 font-medium">
                  <CheckCircle2 size={17} className="text-[#8f6a00] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 pt-4 border-t border-black/10 text-xs sm:text-sm text-zinc-600 leading-relaxed">
              The documentation and publication requirements may vary depending on the applicant&apos;s circumstances and the rules of the concerned authority.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Gazette360? */}
      <section className="py-16 md:py-20 bg-zinc-50 border-y border-zinc-200">
        <div className="container-shell">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="eyebrow">Our Approach</p>
            <h2 className="display mt-2 text-3xl sm:text-4xl md:text-5xl font-bold text-black">
              Why Choose Gazette360?
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseReasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <div
                  key={reason.title}
                  className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-7 shadow-xs transition hover:border-[var(--gold)] hover:shadow-md"
                >
                  <div className="grid size-12 place-items-center rounded-xl bg-black text-[var(--gold)] mb-4">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-black">{reason.title}</h3>
                  <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed">{reason.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Mission & Our Vision */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-shell grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-zinc-200 bg-[var(--cream)] p-8 sm:p-10 shadow-sm hover:border-[var(--gold)] transition">
            <div className="grid size-12 place-items-center rounded-xl bg-black text-[var(--gold)] mb-5">
              <Award size={24} />
            </div>
            <p className="eyebrow">Purpose</p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-black mt-1">
              Our Mission
            </h2>
            <p className="mt-4 text-zinc-700 leading-relaxed text-base">
              To simplify Gazette publication and name-change documentation through professional assistance, advocate-guided support and a transparent, client-focused process.
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-[var(--cream)] p-8 sm:p-10 shadow-sm hover:border-[var(--gold)] transition">
            <div className="grid size-12 place-items-center rounded-xl bg-black text-[var(--gold)] mb-5">
              <ShieldCheck size={24} />
            </div>
            <p className="eyebrow">Direction</p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-black mt-1">
              Our Vision
            </h2>
            <p className="mt-4 text-zinc-700 leading-relaxed text-base">
              To become a trusted name in Gazette publication and identity-related documentation services, recognised for professionalism, reliability and client satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Our Commitment & Nationwide Availability */}
      <section className="py-16 md:py-20 bg-black text-white border-y-4 border-[var(--gold)]">
        <div className="container-shell grid gap-10 lg:grid-cols-2 items-center">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-black">
              <HeartHandshake size={14} />
              <span>Our Promise</span>
            </div>
            <h2 className="display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Our Commitment
            </h2>
            <p className="text-zinc-200 leading-relaxed text-base sm:text-lg">
              At Gazette360, we understand that your name represents your identity, your history and your future.
            </p>
            <p className="text-zinc-300 leading-relaxed text-base">
              We are committed to helping you navigate the documentation process with clarity, care and confidence.
            </p>
            <p className="text-zinc-300 leading-relaxed text-base">
              From understanding the requirements to preparing the necessary documents and coordinating publication formalities, we strive to make your journey easier and more organised.
            </p>

            <div className="pt-3 border-t border-white/15">
              <p className="font-serif text-xl font-bold text-[var(--gold)]">
                Gazette360 – A Unit of Vakil360
              </p>
              <p className="text-sm text-zinc-300 mt-1">
                Your Name. Your Identity. Guided by Legal Professionals.
              </p>
            </div>
          </div>

          {/* Office & Pan-India Support Card */}
          <div className="rounded-3xl border border-white/15 bg-zinc-900/90 p-7 sm:p-9 space-y-5">
            <h3 className="font-serif text-2xl font-bold text-[var(--gold)]">
              Nationwide &amp; NRI Support Offices
            </h3>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Serving individuals and families across all Indian states &amp; union territories as well as Non-Resident Indians (NRIs), backed by our offices in New Delhi and Hyderabad.
            </p>

            <div className="space-y-4 text-xs sm:text-sm text-zinc-200">
              <div className="flex items-start gap-3 rounded-xl bg-white/5 p-4 border border-white/10">
                <MapPin size={18} className="text-[var(--gold)] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">{siteConfig.officeAddress.title}</p>
                  <p>{siteConfig.officeAddress.contactPerson}</p>
                  {siteConfig.officeAddress.lines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl bg-white/5 p-4 border border-white/10">
                <MapPin size={18} className="text-[var(--gold)] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">{siteConfig.hyderabadAddress.title}</p>
                  <p>{siteConfig.hyderabadAddress.contactPerson}</p>
                  {siteConfig.hyderabadAddress.lines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Important Information Notice & Contact Channels */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-shell max-w-4xl space-y-10">
          {/* Important Information Block from About Us.docx */}
          <div className="rounded-3xl border-2 border-black bg-[var(--cream)] overflow-hidden shadow-md">
            <div className="bg-[var(--gold)] px-6 py-3.5 border-b-2 border-black flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-lg bg-black text-[var(--gold)]">
                <AlertTriangle size={18} />
              </span>
              <h2 className="font-serif text-xl font-bold text-black">
                Important Information
              </h2>
            </div>
            <div className="p-6 sm:p-8 bg-white text-sm sm:text-base leading-relaxed text-zinc-800">
              <p>
                Gazette360 is a private documentation assistance service and is not a government department or an official Gazette authority. Gazette publication is subject to the applicable rules, requirements and approval of the concerned government authority. Publication timelines and outcomes are determined by the relevant authority.
              </p>
            </div>
          </div>

          {/* Direct Contact Channels */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-zinc-200 p-5 text-center bg-white shadow-xs">
              <Phone className="mx-auto text-[#8f6a00] mb-2" size={24} />
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">Phone</p>
              <a href={telUrl()} className="mt-1 block font-bold text-black hover:underline">
                {siteConfig.phone}
              </a>
            </div>

            <div className="rounded-2xl border border-zinc-200 p-5 text-center bg-white shadow-xs">
              <MessageCircle className="mx-auto text-emerald-600 mb-2" size={24} />
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">WhatsApp</p>
              <a
                href={whatsappUrl("Hi, I would like guidance from Gazette360.")}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block font-bold text-black hover:underline"
              >
                {siteConfig.whatsappDisplay}
              </a>
            </div>

            <div className="rounded-2xl border border-zinc-200 p-5 text-center bg-white shadow-xs">
              <Mail className="mx-auto text-[#8f6a00] mb-2" size={24} />
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">Email</p>
              <a href={`mailto:${siteConfig.email}`} className="mt-1 block font-bold text-black hover:underline break-all">
                {siteConfig.email}
              </a>
            </div>
          </div>

          <div className="text-center pt-2 flex flex-wrap justify-center gap-3">
            <Button asChild variant="gold" size="lg" className="font-bold shadow-md">
              <Link href="/apply">
                Start an Enquiry Today <ArrowRight size={18} />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="font-bold">
              <Link href="/legal-disclaimer">Read Legal Disclaimer</Link>
            </Button>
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
