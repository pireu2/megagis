"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { LocaleLink } from "@/components/locale-link";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/sections/cta-section";
import { SectionSeparator } from "@/components/sections/section-separator";
import type {
  Locale,
  ServiceDetailItem,
  ServicesPageDict,
  CtaSectionDict,
  FooterDict,
} from "@/lib/i18n";

interface ServiceDetailViewProps {
  lang: Locale;
  canonicalSlug: string;
  item: ServiceDetailItem;
  allCategories: ServicesPageDict["categories"];
  ctaDict: CtaSectionDict;
  contactInfo: FooterDict["contactInfo"];
}

const serviceCategoryToSlugMap: Record<string, string> = {
  cadastral: "cadastru-sistematic",
  topography: "topografie-geodezie",
  gis: "gis-cartografie",
  rsv: "registrul-spatiilor-verzi",
  consulting: "consultanta-tehnica",
};

const heroImagePositionMap: Record<string, string> = {
  "cadastru-sistematic": "object-[38%_22%]",
  "topografie-geodezie": "object-[55%_25%]",
  "gis-cartografie": "object-[50%_30%]",
  "registrul-spatiilor-verzi": "object-[48%_25%]",
  "consultanta-tehnica": "object-[42%_22%]",
};

const uiCopy: Record<
  Locale,
  {
    home: string;
    services: string;
    qualityDescription: string;
    keyFeaturesHeading: string;
    workflowFallbackHeading: string;
    useCasesFallbackHeading: string;
    b2gLabel: string;
    b2bLabel: string;
    otherServicesHeading: string;
    learnMore: string;
  }
> = {
  ro: {
    home: "Acasă",
    services: "Servicii",
    qualityDescription:
      "Executat de ingineri autorizați ANCPI Clasa I, în conformitate cu normele DocCad, e-Terra și ISO 9001/27001.",
    keyFeaturesHeading: "Capabilități cheie",
    workflowFallbackHeading: "Flux Tehnologic Ingineresc",
    useCasesFallbackHeading: "Beneficiari & Domenii de Aplicare",
    b2gLabel: "B2G · Sector Public",
    b2bLabel: "B2B · Sector Privat",
    otherServicesHeading: "Alte servicii Megagis",
    learnMore: "Află detalii",
  },
  en: {
    home: "Home",
    services: "Services",
    qualityDescription:
      "Executed by ANCPI Class I authorized engineers in strict compliance with DocCad, e-Terra, and ISO 9001/27001.",
    keyFeaturesHeading: "Key capabilities",
    workflowFallbackHeading: "Engineering Workflow",
    useCasesFallbackHeading: "Target Audience & Use Cases",
    b2gLabel: "B2G · Public Sector",
    b2bLabel: "B2B · Private Sector",
    otherServicesHeading: "Other Megagis Services",
    learnMore: "Learn more",
  },
  de: {
    home: "Startseite",
    services: "Dienstleistungen",
    qualityDescription:
      "Ausgeführt von ANCPI-Klasse-I-zertifizierten Ingenieuren gemäß DocCad-, e-Terra- und ISO-9001/27001-Standards.",
    keyFeaturesHeading: "Kernkompetenzen",
    workflowFallbackHeading: "Technischer Arbeitsablauf",
    useCasesFallbackHeading: "Zielgruppen & Anwendungsbereiche",
    b2gLabel: "B2G · Öffentlicher Sektor",
    b2bLabel: "B2B · Privatsektor",
    otherServicesHeading: "Weitere Megagis-Dienstleistungen",
    learnMore: "Mehr erfahren",
  },
};

export function ServiceDetailView({
  lang,
  canonicalSlug,
  item,
  allCategories,
  ctaDict,
  contactInfo,
}: ServiceDetailViewProps) {
  const copy = uiCopy[lang] ?? uiCopy.ro;
  const imagePosition =
    heroImagePositionMap[canonicalSlug] ?? "object-center";

  const otherServicesKeys = (
    Object.keys(allCategories) as Array<keyof ServicesPageDict["categories"]>
  ).filter((key) => allCategories[key].id !== item.id);

  const bentoItems = item.bentoFeatures ?? [];

  return (
    <div className="flex min-h-screen flex-col bg-white selection:bg-primary-200 selection:text-primary-900">
      {/* 1. FULL-BLEED PHOTOGRAPHIC HERO + GLASSMORPHIC KPI BAR */}
      <section className="relative overflow-hidden bg-slate-50 pt-24 md:pt-32 pb-12 md:pb-16">
        {/* Background Field Photograph */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <Image
            src={item.imagePath}
            alt={item.title}
            fill
            priority
            quality={75}
            sizes="100vw"
            className={`object-cover ${imagePosition}`}
          />
        </div>

        {/* Desktop Translucent Directional Veil */}
        <div
          className="hidden lg:block absolute inset-0 pointer-events-none bg-[linear-gradient(90deg,rgba(248,250,252,0.80)_0%,rgba(248,250,252,0.66)_36%,rgba(248,250,252,0.24)_56%,rgba(248,250,252,0.05)_78%,transparent_100%)]"
          aria-hidden="true"
        />

        {/* Mobile Readability Wash */}
        <div
          className="lg:hidden absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,rgba(248,250,252,0.82)_0%,rgba(248,250,252,0.68)_55%,rgba(248,250,252,0.88)_100%)]"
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

        {/* Subtle Swiss Grid Texture */}
        <div
          className="absolute inset-0 bg-grid-slate-thin opacity-25 pointer-events-none mix-blend-multiply"
          aria-hidden="true"
        />

        <div className="container relative z-10 mx-auto px-4 md:px-6">
          {/* Plain Breadcrumbs */}
          <nav
            className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 mb-6 overflow-x-auto no-scrollbar"
            aria-label="Breadcrumb"
          >
            <LocaleLink
              href="/"
              lang={lang}
              className="hover:text-primary-700 transition-colors duration-150 shrink-0"
            >
              {copy.home}
            </LocaleLink>
            <span className="text-slate-400 shrink-0" aria-hidden="true">
              /
            </span>
            <LocaleLink
              href="/servicii"
              lang={lang}
              className="hover:text-primary-700 transition-colors duration-150 shrink-0"
            >
              {copy.services}
            </LocaleLink>
            <span className="text-slate-400 shrink-0" aria-hidden="true">
              /
            </span>
            <span className="text-slate-900 font-medium truncate">
              {item.title}
            </span>
          </nav>

          {/* Left-Anchored Dominant Typography & CTAs */}
          <div className="max-w-2xl text-flush-left">
            <h1
              className="heading-dominant text-slate-900 mb-5 text-3xl sm:text-5xl md:text-[3.25rem] lg:text-6xl font-bold tracking-tight leading-[1.06]"
              data-testid="service-hero-title"
            >
              {item.title}
            </h1>

            <p className="text-base md:text-lg lg:text-xl text-slate-800 leading-relaxed max-w-xl mb-7">
              {item.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <Button
                asChild
                variant="accent"
                size="lg"
                className="h-auto min-h-[44px] py-3 px-6 whitespace-normal text-left leading-snug max-w-full"
              >
                <LocaleLink
                  href={`/contact?service=${canonicalSlug}`}
                  lang={lang}
                  data-testid="service-quote-btn"
                >
                  <span>{item.ctaText}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </LocaleLink>
              </Button>
            </div>
          </div>

          {/* Glassmorphic Typographic KPI Bar */}
          {item.heroStats && item.heroStats.length > 0 && (
            <div className="mt-10 md:mt-12 rounded-xl border border-slate-200/90 bg-white/85 backdrop-blur-md p-5 md:p-6 shadow-card-subtle grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {item.heroStats.map((stat, idx) => (
                <div key={idx} className="min-w-0">
                  <div
                    className={`text-2xl md:text-3xl font-bold leading-tight tracking-tight break-words tabular-nums ${
                      idx === 1 ? "text-primary-600" : "text-slate-900"
                    }`}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600 mt-1 leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <SectionSeparator />

      {/* 2. CAPABILITIES & ASYMMETRIC FEATURE GRID */}
      <section className="relative py-16 md:py-24 bg-white">
        <div className="absolute inset-0 bg-grid-slate-thin opacity-40 pointer-events-none" />

        <div className="container relative mx-auto px-4 md:px-6">
          <div className="max-w-3xl text-flush-left mb-10 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              {item.subtitle}
            </h2>
          </div>

          <div
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
            data-testid="service-bento-grid"
          >
            {/* Left: Featured Single-Level Capabilities Card */}
            <div className="lg:col-span-5 rounded-xl border border-primary-600/30 bg-white p-6 md:p-8 shadow-card-subtle relative overflow-hidden flex flex-col">
              <div className="absolute top-0 inset-x-0 h-0.5 bg-primary-600" />
              <h3 className="text-lg font-bold text-slate-900 mb-5">
                {copy.keyFeaturesHeading}
              </h3>

              <ul className="space-y-3.5">
                {item.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-primary-600 mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-auto pt-6 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
                {copy.qualityDescription}
              </p>
            </div>

            {/* Right: 2x2 Single-Level Cards */}
            {bentoItems.length > 0 && (
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {bentoItems.map((bento, bIdx) => (
                  <div
                    key={bIdx}
                    className="rounded-xl border border-slate-200 bg-white p-6 shadow-card-subtle flex flex-col"
                  >
                    <div className="text-xs font-semibold text-primary-700 tabular-nums mb-2">
                      {String(bIdx + 1).padStart(2, "0")}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mb-2">
                      {bento.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {bento.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <SectionSeparator />

      {/* 3. CONNECTED WORKFLOW TIMELINE + B2G/B2B USE CASES */}
      {((item.workflow && item.workflow.length > 0) || item.useCases) && (
        <>
          <section id="flux" className="relative py-16 md:py-24 bg-slate-50">
            <div className="absolute inset-0 bg-grid-slate-thin opacity-60 pointer-events-none" />

            <div className="container relative mx-auto px-4 md:px-6">
              {item.workflow && item.workflow.length > 0 && (
                <div>
                  <div className="max-w-3xl text-flush-left mb-10 md:mb-12">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                      {item.workflowHeading || copy.workflowFallbackHeading}
                    </h2>
                  </div>

                  <div className="relative">
                    <div
                      className="hidden lg:block absolute top-4 left-0 right-0 h-px bg-slate-200 pointer-events-none"
                      aria-hidden="true"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
                      {item.workflow.map((wf, idx) => (
                        <div key={idx} className="relative">
                          <div className="w-8 h-8 rounded-full border-2 border-primary-600 bg-white text-primary-700 text-xs font-bold tabular-nums flex items-center justify-center relative z-10 mb-4">
                            {wf.step}
                          </div>
                          <h3 className="text-base font-bold text-slate-900 mb-2">
                            {wf.title}
                          </h3>
                          <p className="text-sm text-slate-600 leading-relaxed">
                            {wf.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {item.useCases && (
                <div
                  className={
                    item.workflow && item.workflow.length > 0
                      ? "mt-16 pt-16 border-t border-slate-200"
                      : ""
                  }
                >
                  <div className="max-w-3xl text-flush-left mb-10">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                      {item.useCasesHeading || copy.useCasesFallbackHeading}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* B2G */}
                    <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 shadow-card-subtle relative overflow-hidden">
                      <div className="absolute top-0 inset-x-0 h-0.5 bg-primary-600" />
                      <div className="text-xs font-semibold text-primary-700 mb-2">
                        {copy.b2gLabel}
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-5">
                        {item.useCases.b2gTitle}
                      </h3>
                      <ul className="divide-y divide-slate-100">
                        {item.useCases.b2gItems.map((b2g, idx) => (
                          <li
                            key={idx}
                            className="py-3 text-sm text-slate-700 leading-relaxed"
                          >
                            {b2g}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* B2B */}
                    <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 shadow-card-subtle relative overflow-hidden">
                      <div className="absolute top-0 inset-x-0 h-0.5 bg-slate-400" />
                      <div className="text-xs font-semibold text-slate-500 mb-2">
                        {copy.b2bLabel}
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-5">
                        {item.useCases.b2bTitle}
                      </h3>
                      <ul className="divide-y divide-slate-100">
                        {item.useCases.b2bItems.map((b2b, idx) => (
                          <li
                            key={idx}
                            className="py-3 text-sm text-slate-700 leading-relaxed"
                          >
                            {b2b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>

          <SectionSeparator />
        </>
      )}

      {/* 5. OTHER SERVICES GRID */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-8">
            {copy.otherServicesHeading}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherServicesKeys.map((key) => {
              const cat = allCategories[key];
              const slug = serviceCategoryToSlugMap[key] || "cadastru-sistematic";
              const cardPhotoPosition =
                heroImagePositionMap[slug] ?? "object-center";
              return (
                <LocaleLink
                  key={cat.id}
                  href={`/servicii/${slug}`}
                  lang={lang}
                  className="group rounded-xl border border-slate-200 bg-white overflow-hidden shadow-card-subtle hover:border-primary-600/50 transition-colors duration-150 flex flex-col"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-100">
                    <Image
                      src={cat.imagePath}
                      alt={cat.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className={`object-cover ${cardPhotoPosition} transition-transform duration-300 group-hover:scale-[1.03]`}
                    />
                  </div>

                  <div className="p-5 md:p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-primary-700 transition-colors duration-150 mb-2">
                        {cat.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {cat.description}
                      </p>
                    </div>

                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary-700">
                      <span>{copy.learnMore}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                    </span>
                  </div>
                </LocaleLink>
              );
            })}
          </div>
        </div>
      </section>

      <SectionSeparator />

      {/* 6. SHARED LIGHT CTA SECTION */}
      <CtaSection
        lang={lang}
        dict={ctaDict}
        contactInfo={contactInfo}
        serviceSlug={canonicalSlug}
      />
    </div>
  );
}
