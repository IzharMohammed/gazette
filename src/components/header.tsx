"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  Phone,
  X,
  FileText,
  Newspaper,
  UserCheck,
  ShieldCheck,
  ArrowRight,
  MessageCircle,
  Clock,
  Compass,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig, telUrl, whatsappUrl } from "@/lib/utils";

const serviceLinks = [
  {
    title: "Name Change Gazette",
    description: "Official Central Gazette notification for legal name change",
    href: "/name-change",
    icon: FileText,
  },
  {
    title: "Surname Change",
    description: "Gazette notification for surname change or addition",
    href: "/services/surname-change-gazette",
    icon: UserCheck,
  },
  {
    title: "Newspaper Publication",
    description: "Mandatory name change ads in national & regional daily papers",
    href: "/newspaper-publication",
    icon: Newspaper,
  },
  {
    title: "Gender Change Gazette",
    description: "Confidential legal name & gender marker gazette assistance",
    href: "/services/gender-change-gazette",
    icon: ShieldCheck,
  },
  {
    title: "Religion Change Gazette",
    description: "Statutory gazette notification after religious conversion",
    href: "/services/religion-change-gazette",
    icon: Compass,
  },
  {
    title: "Minor Name Change",
    description: "School records, passport, and birth certificate name updates",
    href: "/services/minor-name-change-gazette",
    icon: Clock,
  },
];

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-black text-zinc-200 text-xs py-2 border-b border-[var(--gold)]/30 hidden md:block">
        <div className="container-shell flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-block size-2 rounded-full bg-[var(--gold)] animate-pulse" />
            <span className="font-medium">
              <strong className="text-[var(--gold)]">Gazette360</strong> – Gazette Publication Services • A Unit of Vakil360 • PAN India
            </span>
          </div>
          <div className="flex items-center gap-5 font-medium shrink-0">
            <a
              href={telUrl()}
              className="flex items-center gap-1.5 hover:text-[var(--gold)] transition"
            >
              <Phone size={13} className="text-[var(--gold)]" />
              <span>Call: {siteConfig.phone}</span>
            </a>
            <a
              href={whatsappUrl("Hi, I would like information about Gazette360 services.")}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-[var(--gold)] transition"
            >
              <MessageCircle size={13} className="text-emerald-400" />
              <span>WhatsApp: {siteConfig.whatsappDisplay}</span>
            </a>
            <Link href="/track" className="hover:text-[var(--gold)] transition text-zinc-300">
              Track Application
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-50 border-b border-black/10 bg-white/98 backdrop-blur-md shadow-xs">
        <div className="container-shell flex h-20 md:h-24 items-center justify-between gap-4">
          {/* Logo - Prominent Horizontal Gazette360 Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 transition-opacity hover:opacity-90"
            aria-label="Gazette360 – Gazette Publication Services Home"
          >
            <Image
              src="/gazette-logo.png"
              alt="Gazette360 – Gazette Publication Services"
              width={270}
              height={90}
              priority
              className="h-12 sm:h-14 md:h-16 w-auto max-w-[205px] sm:max-w-[245px] md:max-w-[270px] object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-[14px] font-semibold text-zinc-800" aria-label="Main Navigation">
            <Link
              href="/"
              className={`transition hover:text-black ${
                pathname === "/"
                  ? "font-bold text-black border-b-2 border-[var(--gold)] pb-0.5"
                  : ""
              }`}
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                onMouseEnter={() => setServicesDropdownOpen(true)}
                className={`flex items-center gap-1 transition hover:text-black py-2 ${
                  pathname.startsWith("/services") || pathname === "/newspaper-publication"
                    ? "font-bold text-black"
                    : ""
                }`}
                aria-expanded={servicesDropdownOpen}
                aria-haspopup="true"
              >
                <span>Our Services</span>
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-200 ${servicesDropdownOpen ? "rotate-180" : ""}`}
                />
              </button>

              {servicesDropdownOpen && (
                <div
                  onMouseLeave={() => setServicesDropdownOpen(false)}
                  className="absolute left-0 top-full mt-1 w-[480px] rounded-2xl border border-black/15 bg-white p-4 shadow-2xl ring-1 ring-black/5 z-50"
                >
                  <div className="grid grid-cols-2 gap-2">
                    {serviceLinks.map((service) => {
                      const Icon = service.icon;
                      return (
                        <Link
                          key={service.title}
                          href={service.href}
                          onClick={() => setServicesDropdownOpen(false)}
                          className="group flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-[var(--cream)] border border-transparent hover:border-[var(--gold)]/50"
                        >
                          <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-black text-[var(--gold)] group-hover:bg-[var(--gold)] group-hover:text-black transition">
                            <Icon size={18} />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-black group-hover:text-[#8f6a00]">
                              {service.title}
                            </div>
                            <div className="text-[11px] text-zinc-500 line-clamp-2 leading-tight mt-0.5">
                              {service.description}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                  <div className="mt-3 pt-3 border-t border-zinc-100 flex items-center justify-between px-2">
                    <Link
                      href="/services"
                      onClick={() => setServicesDropdownOpen(false)}
                      className="text-xs font-bold text-black hover:text-[#8f6a00] transition flex items-center gap-1"
                    >
                      View All Services <ArrowRight size={13} />
                    </Link>
                    <Link
                      href="/locations"
                      onClick={() => setServicesDropdownOpen(false)}
                      className="text-xs font-medium text-zinc-500 hover:text-black transition"
                    >
                      PAN India States
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/plans"
              className={`transition hover:text-black ${
                pathname === "/plans"
                  ? "font-bold text-black border-b-2 border-[var(--gold)] pb-0.5"
                  : ""
              }`}
            >
              Plans
            </Link>

            <Link
              href="/name-change"
              className={`transition hover:text-black ${
                pathname === "/name-change"
                  ? "font-bold text-black border-b-2 border-[var(--gold)] pb-0.5"
                  : ""
              }`}
            >
              Name Change
            </Link>

            <Link
              href="/services/gender-change-gazette"
              className={`transition hover:text-black ${
                pathname === "/services/gender-change-gazette"
                  ? "font-bold text-black border-b-2 border-[var(--gold)] pb-0.5"
                  : ""
              }`}
            >
              Gender Change
            </Link>

            <Link
              href="/about"
              className={`transition hover:text-black ${
                pathname === "/about"
                  ? "font-bold text-black border-b-2 border-[var(--gold)] pb-0.5"
                  : ""
              }`}
            >
              About Us
            </Link>

            <Link
              href="/contact"
              className={`transition hover:text-black ${
                pathname === "/contact"
                  ? "font-bold text-black border-b-2 border-[var(--gold)] pb-0.5"
                  : ""
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* Action Button & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Button asChild variant="gold" size="default" className="hidden sm:inline-flex font-bold shadow-md">
              <Link href="/apply">
                Apply Now <ArrowRight size={16} />
              </Link>
            </Button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="grid size-11 place-items-center rounded-xl border border-black/15 bg-zinc-50 text-black lg:hidden transition hover:bg-[var(--gold)]/20"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-zinc-200 bg-white px-5 py-6 shadow-xl max-h-[calc(100vh-5rem)] overflow-y-auto">
            <nav className="flex flex-col gap-2.5 font-medium text-zinc-800" aria-label="Mobile Navigation">
              <Link
                href="/"
                className="py-2.5 px-3 rounded-lg hover:bg-[var(--cream)] font-semibold text-black"
              >
                Home
              </Link>

              {/* Collapsible Mobile Services */}
              <div className="rounded-xl border border-zinc-200 bg-[var(--cream)]/70 p-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#8f6a00] mb-2 px-1">
                  Our Services
                </p>
                <div className="grid gap-1">
                  {serviceLinks.map((s) => (
                    <Link
                      key={s.title}
                      href={s.href}
                      className="py-2 px-2 rounded-md hover:bg-white text-sm font-medium text-zinc-800 flex items-center justify-between"
                    >
                      <span>{s.title}</span>
                      <ArrowRight size={14} className="text-zinc-400" />
                    </Link>
                  ))}
                  <Link
                    href="/services"
                    className="py-2 px-2 text-xs font-bold text-black hover:underline"
                  >
                    View All Services →
                  </Link>
                </div>
              </div>

              <Link href="/plans" className="py-2.5 px-3 rounded-lg hover:bg-[var(--cream)] font-semibold">
                Plans & Pricing
              </Link>

              <Link href="/name-change" className="py-2.5 px-3 rounded-lg hover:bg-[var(--cream)] font-semibold">
                Name Change
              </Link>

              <Link href="/services/gender-change-gazette" className="py-2.5 px-3 rounded-lg hover:bg-[var(--cream)] font-semibold">
                Gender Change Gazette
              </Link>

              <Link href="/newspaper-publication" className="py-2.5 px-3 rounded-lg hover:bg-[var(--cream)] font-semibold">
                Newspaper Publication
              </Link>

              <Link href="/about" className="py-2.5 px-3 rounded-lg hover:bg-[var(--cream)] font-semibold">
                About Us
              </Link>

              <Link href="/contact" className="py-2.5 px-3 rounded-lg hover:bg-[var(--cream)] font-semibold">
                Contact Us
              </Link>

              <Link href="/track" className="py-2.5 px-3 rounded-lg hover:bg-[var(--cream)] font-semibold">
                Track Application
              </Link>

              <div className="pt-4 border-t border-zinc-200 space-y-3">
                <Button asChild variant="gold" className="w-full justify-center font-bold">
                  <Link href="/apply">Apply Now</Link>
                </Button>
                <div className="grid grid-cols-2 gap-2 text-center text-xs">
                  <a
                    href={telUrl()}
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-black/15 py-2.5 text-black font-semibold"
                  >
                    <Phone size={14} /> Call Now
                  </a>
                  <a
                    href={whatsappUrl("Hi, I would like information about Gazette360 services.")}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-[#ecf8f0] py-2.5 text-[#176b3a] font-semibold"
                  >
                    <MessageCircle size={14} /> WhatsApp
                  </a>
                </div>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
