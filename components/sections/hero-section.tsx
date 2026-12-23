"use client";

import Image from "next/image";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LocaleLink } from "@/components/locale-link";
import type { Locale, HeroDict } from "@/lib/i18n";

interface HeroSectionProps {
  lang: Locale;
  dict: HeroDict;
  bgVideoSrc?: string;
}

export function HeroSection({ lang, dict, bgVideoSrc }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-slate-50 mt-14 min-h-[calc(100vh-3.5rem)] pt-12 md:pt-16 pb-12 md:pb-16 flex flex-col justify-center">
      {/* Background Image / Video Layer */}
      {bgVideoSrc ? (
        <video
          src={bgVideoSrc}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none"
        />
      ) : (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <Image
            src="/images/hero/hero-field-topcon.jpg"
            alt="Megagis Field Surveying"
            fill
            priority
            fetchPriority="high"
            quality={75}
            sizes="100vw"
            className="object-cover object-[center_22%]"
          />
        </div>
      )}

      {/* Desktop Translucent Directional Veil */}
      <div
        className="hidden lg:block absolute inset-0 pointer-events-none bg-[linear-gradient(90deg,rgba(248,250,252,0.78)_0%,rgba(248,250,252,0.62)_34%,rgba(248,250,252,0.22)_54%,rgba(248,250,252,0.04)_76%,transparent_100%)]"
        aria-hidden="true"
      />

      {/* Mobile Readability Wash */}
      <div
        className="lg:hidden absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,rgba(248,250,252,0.80)_0%,rgba(248,250,252,0.66)_55%,rgba(248,250,252,0.86)_100%)]"
        aria-hidden="true"
      />

      {/* Top Navbar Blend & Bottom Grounding Fade */}
      <div
        className="absolute top-0 inset-x-0 h-20 pointer-events-none bg-gradient-to-b from-white/55 via-white/10 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 inset-x-0 h-24 pointer-events-none bg-gradient-to-t from-slate-50/75 via-slate-50/20 to-transparent"
        aria-hidden="true"
      />

      {/* Square Grid Background */}
      <div className="absolute inset-0 bg-grid-slate-thin opacity-25 pointer-events-none mix-blend-multiply" />

      {/* Noise Texture */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
        }}
      />

      <div className="container relative z-10 mx-auto px-4 md:px-6 flex flex-col justify-center h-full">
        {/* Main Content Area */}
        <div className="max-w-2xl lg:max-w-3xl text-flush-left">
          {/* Subtle Overline badge */}
          <div className="flex items-center gap-2 mb-4 md:mb-6 text-sm font-medium text-slate-600">
            <ShieldCheck className="h-4 w-4 text-primary-600" />
            <span className="text-slate-800 font-semibold">
              {dict.ancpiBadge ?? "ANCPI Clasa I"}
            </span>
          </div>

          {/* Massive Swiss Typography Heading */}
          <h1 className="heading-massive text-slate-900 mb-6 md:mb-7 tracking-tight leading-[0.96] max-w-3xl">
            {dict.title}
          </h1>

          {/* Description */}
          <p className="text-base md:text-lg lg:text-xl text-slate-800 leading-relaxed max-w-xl mb-8 md:mb-9">
            {dict.description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-row flex-wrap items-center gap-3 md:gap-4">
            <LocaleLink href="/contact" lang={lang}>
              <Button
                variant="accent"
                size="default"
                className="group text-sm md:text-base md:px-7 md:py-6"
              >
                {dict.primaryCta}
                <ArrowRight className="h-4 w-4 md:h-5 md:w-5 transition-transform duration-150 group-hover:translate-x-1" />
              </Button>
            </LocaleLink>

            <LocaleLink href="/servicii" lang={lang}>
              <Button
                variant="outline"
                size="default"
                className="group text-sm md:text-base md:px-7 md:py-6 border-slate-200 bg-white/90 backdrop-blur-sm text-slate-700 hover:bg-white hover:border-slate-300 hover:text-slate-900"
              >
                {dict.secondaryCta}
                <ArrowRight className="h-4 w-4 md:h-5 md:w-5 transition-transform duration-150 group-hover:translate-x-1" />
              </Button>
            </LocaleLink>
          </div>
        </div>

        {/* Glassmorphic Key Authority Indicators / Trust Bar */}
        <div className="mt-10 md:mt-14">
          <div className="rounded-xl border border-slate-200/90 bg-white/85 backdrop-blur-md p-5 md:p-6 shadow-card-subtle grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            <div className="flex flex-col">
              <span className="text-2xl md:text-4xl font-bold text-slate-900 tracking-tight tabular-nums">
                {dict.trustCards?.ancpi.value ?? "Clasa I"}
              </span>
              <span className="text-xs md:text-sm font-medium text-slate-500 mt-1">
                {dict.trustCards?.ancpi.label ?? "Autorizat ANCPI (RO-B-J 2489/2022)"}
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-2xl md:text-4xl font-bold text-slate-900 tracking-tight tabular-nums">
                {dict.trustCards?.projects.value ?? "50+"}
              </span>
              <span className="text-xs md:text-sm font-medium text-slate-500 mt-1">
                {dict.trustCards?.projects.label ?? "Proiecte Cadastru Sistematic & RSV"}
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-2xl md:text-4xl font-bold text-primary-600 tracking-tight tabular-nums">
                {dict.trustCards?.anre.value ?? "ANRE"}
              </span>
              <span className="text-xs md:text-sm font-medium text-slate-500 mt-1">
                {dict.trustCards?.anre.label ?? "Conformitate Rețele Utilități"}
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-2xl md:text-4xl font-bold text-slate-900 tracking-tight tabular-nums">
                {dict.trustCards?.pnccf?.value ?? dict.trustCards?.precision?.value ?? "100.000+"}
              </span>
              <span className="text-xs md:text-sm font-medium text-slate-500 mt-1">
                {dict.trustCards?.pnccf?.label ?? dict.trustCards?.precision?.label ?? "Imobile & UAT-uri Înregistrate (PNCCF)"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
