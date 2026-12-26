"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Lock,
  MessageCircle,
  Sparkles,
  Zap,
  Award,
  BookOpen,
  ShieldCheck,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/utils";

const SLIDE_DURATION = 6000;

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const totalSlides = 2;
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(nextSlide, SLIDE_DURATION);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [nextSlide, isPaused]);

  return (
    <section
      aria-label="Gazette360 Promotional Carousel"
      className="relative overflow-hidden bg-gradient-to-br from-black via-zinc-950 to-zinc-900 text-white border-b-4 border-[var(--gold)]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Subtle Yellow Accent Grid Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffc400_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="container-shell relative py-10 md:py-16 lg:py-20">
        {/* Slide 1 */}
        <div
          className={`transition-all duration-700 ease-in-out ${
            current === 0
              ? "opacity-100 translate-x-0 relative block"
              : "opacity-0 -translate-x-8 absolute inset-0 pointer-events-none hidden"
          }`}
        >
          <div className="grid items-center gap-8 lg:gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Left Content */}
            <div className="space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/50 bg-[var(--gold)]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--gold)]">
                <Sparkles size={14} className="text-[var(--gold)]" />
                <span>Gazette360 – A Unit of Vakil360</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-white leading-[1.12]">
                INDIA&apos;S MOST TRUSTED{" "}
                <span className="text-[var(--gold)]">
                  GAZETTE NOTIFICATION
                </span>{" "}
                SERVICE
              </h1>

              <p className="text-sm sm:text-lg text-zinc-300 max-w-xl leading-relaxed">
                Advocate-guided documentation assistance for Gazette publication, legal name change, surname modification, name correction, affidavit drafting, and nationwide newspaper advertisements.
              </p>

              {/* Service Highlight Pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "Name Change",
                  "Surname Change",
                  "Gender Change",
                  "Public Notice",
                  "Religion Change",
                  "Other Gazette Services",
                ].map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-100 backdrop-blur-sm"
                  >
                    <CheckCircle2 size={13} className="text-[var(--gold)] shrink-0" />
                    {item}
                  </span>
                ))}
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-y border-white/15 py-4 text-xs sm:text-sm font-semibold text-zinc-100">
                <div className="flex items-center gap-2.5">
                  <div className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--gold)] text-black">
                    <Zap size={15} />
                  </div>
                  <span>100% Online Process</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--gold)] text-black">
                    <Award size={15} />
                  </div>
                  <span>Advocate-Guided Care</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--gold)] text-black">
                    <Lock size={15} />
                  </div>
                  <span>100% Confidential</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3.5 pt-1">
                <Button asChild variant="gold" size="lg" className="font-bold text-black shadow-lg shadow-[#ffc400]/20">
                  <Link href="/apply">
                    APPLY NOW <ArrowRight size={18} />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="bg-[#1f9d55] text-white hover:bg-[#178246] border-0 font-bold shadow-lg"
                >
                  <a
                    href={whatsappUrl("Hi, I want assistance with Gazette360 Notification Service.")}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={18} />
                    CHAT ON WHATSAPP
                  </a>
                </Button>
              </div>
            </div>

            {/* Right Hero Photograph (Person Holding The Gazette of India Document) */}
            <div className="relative mx-auto w-full max-w-[440px] lg:max-w-[460px]">
              <div className="relative overflow-hidden rounded-3xl border-2 border-[var(--gold)]/80 bg-zinc-950 shadow-[0_20px_50px_rgba(255,196,0,0.16)]">
                <div className="relative aspect-square w-full bg-white">
                  <Image
                    src="/images/gazette-hero-representative.jpg"
                    alt="Gazette of India name change publication assistance by Gazette360"
                    fill
                    priority
                    sizes="(max-width: 768px) 92vw, (max-width: 1024px) 440px, 460px"
                    className="object-cover object-top"
                  />
                </div>

                {/* Caption Bar Below Image (Never Obscuring Face or Gazette Document) */}
                <div className="border-t-2 border-[var(--gold)]/60 bg-black px-5 py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--gold)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-black">
                      <FileText size={12} /> The Gazette of India • Part IV
                    </span>
                    <span className="text-[11px] font-semibold text-zinc-300">
                      PAN India Assistance
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slide 2 */}
        <div
          className={`transition-all duration-700 ease-in-out ${
            current === 1
              ? "opacity-100 translate-x-0 relative block"
              : "opacity-0 -translate-x-8 absolute inset-0 pointer-events-none hidden"
          }`}
        >
          <div className="grid items-center gap-8 lg:gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Left Content */}
            <div className="space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/50 bg-[var(--gold)]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--gold)]">
                <BookOpen size={14} />
                <span>Specialized Legal Documentation</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-white leading-[1.12]">
                GAZETTE NOTIFICATION FOR{" "}
                <span className="text-[var(--gold)]">
                  SURNAME CHANGE &amp; CORRECTION
                </span>
              </h2>

              <p className="text-sm sm:text-lg text-zinc-300 max-w-xl leading-relaxed">
                Add, remove, or correct your name or surname seamlessly after marriage, divorce, or personal choice. Prepared by legal professionals with clear process guidance and NRI support.
              </p>

              {/* Key Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-zinc-100 pt-1">
                <div className="flex items-center gap-2.5 rounded-xl bg-white/5 p-3 border border-white/15">
                  <CheckCircle2 size={16} className="text-[var(--gold)] shrink-0" />
                  <span>Post-Marriage Surname Addition</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-white/5 p-3 border border-white/15">
                  <CheckCircle2 size={16} className="text-[var(--gold)] shrink-0" />
                  <span>Maiden Name Reversion Post-Divorce</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-white/5 p-3 border border-white/15">
                  <CheckCircle2 size={16} className="text-[var(--gold)] shrink-0" />
                  <span>Spelling &amp; Initials Rectification</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-white/5 p-3 border border-white/15">
                  <CheckCircle2 size={16} className="text-[var(--gold)] shrink-0" />
                  <span>NRI &amp; Minor Name Change Support</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3.5 pt-2">
                <Button asChild variant="gold" size="lg" className="font-bold text-black shadow-lg shadow-[#ffc400]/20">
                  <Link href="/apply?service=Surname%20Change">
                    GET STARTED <ArrowRight size={18} />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="bg-[#1f9d55] text-white hover:bg-[#178246] border-0 font-bold shadow-lg"
                >
                  <a
                    href={whatsappUrl("Hi, I want Gazette360 assistance for Surname Change.")}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={18} />
                    CHAT ON WHATSAPP
                  </a>
                </Button>
              </div>
            </div>

            {/* Right Hero Photograph (Uploaded Gazette Photo Kept Consistent Across Slides) */}
            <div className="relative mx-auto w-full max-w-[440px] lg:max-w-[460px]">
              <div className="relative overflow-hidden rounded-3xl border-2 border-[var(--gold)]/80 bg-zinc-950 shadow-[0_20px_50px_rgba(255,196,0,0.16)]">
                <div className="relative aspect-square w-full bg-white">
                  <Image
                    src="/images/gazette-hero-representative.jpg"
                    alt="Gazette of India name change publication assistance by Gazette360"
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 92vw, (max-width: 1024px) 440px, 460px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="border-t-2 border-[var(--gold)]/60 bg-black px-5 py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--gold)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-black">
                      <ShieldCheck size={12} /> Advocate-Supported Filing
                    </span>
                    <span className="text-[11px] font-semibold text-zinc-300">
                      Passport • Aadhaar • PAN
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Navigation Controls */}
        <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-4">
          <div className="flex items-center gap-2.5">
            {[0, 1].map((idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrent(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  current === idx
                    ? "w-9 bg-[var(--gold)]"
                    : "w-2.5 bg-white/30 hover:bg-white/60"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              className="grid size-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-[var(--gold)] hover:text-black hover:border-[var(--gold)] cursor-pointer"
              aria-label="Previous Slide"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              className="grid size-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-[var(--gold)] hover:text-black hover:border-[var(--gold)] cursor-pointer"
              aria-label="Next Slide"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
