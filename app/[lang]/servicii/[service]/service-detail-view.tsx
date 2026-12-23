"use client";

import Image from "next/image";
import { track } from "@vercel/analytics";
import {
  Map,
  Compass,
  Globe,
  Trees,
  Briefcase,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  FileText,
  Layers,
  ChevronRight,
  Phone,
} from "lucide-react";
import { LocaleLink } from "@/components/locale-link";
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

const serviceIcons: Record<string, typeof Map> = {
  "cadastru-sistematic": Map,
  "topografie-geodezie": Compass,
  "gis-cartografie": Globe,
  "registrul-spatiilor-verzi": Trees,
  "consultanta-tehnica": Briefcase,
};

const serviceCategoryToSlugMap: Record<string, string> = {
  cadastral: "cadastru-sistematic",
  topography: "topografie-geodezie",
  gis: "gis-cartografie",
  rsv: "registrul-spatiilor-verzi",
  consulting: "consultanta-tehnica",
};

const uiCopy: Record<
  Locale,
  {
    home: string;
    services: string;
    techSpecsBtn: string;
    keyFeaturesHeading: string;
    qualityTitle: string;
    qualityDescription: string;
    workflowFallbackHeading: string;
    useCasesFallbackHeading: string;
    b2gLabel: string;
    b2bLabel: string;
    ctaBadge: string;
    ctaTitlePrefix: string;
    otherServicesHeading: string;
    learnMore: string;
  }
> = {
  ro: {
    home: "Acasă",
    services: "Servicii",
    techSpecsBtn: "Specificații Tehnice",
    keyFeaturesHeading: "Caracteristici Tehnice Principale",
    qualityTitle: "ANCPI Clasa I & Standarde ISO",
    qualityDescription:
      "Executat de ingineri autorizați ANCPI Clasa I, în conformitate cu normele DocCad, e-Terra și ISO 9001/27001.",
    workflowFallbackHeading: "Flux Tehnologic Ingineresc",
    useCasesFallbackHeading: "Beneficiari & Domenii de Aplicare",
    b2gLabel: "B2G · Sector Public",
    b2bLabel: "B2B · Sector Privat",
    ctaBadge: "Consultare Tehnică Gratuită",
    ctaTitlePrefix: "Solicită o ofertă pentru",
    otherServicesHeading: "Explorează și celelalte servicii Megagis",
    learnMore: "Află detalii",
  },
  en: {
    home: "Home",
    services: "Services",
    techSpecsBtn: "Technical Specifications",
    keyFeaturesHeading: "Key Technical Features",
    qualityTitle: "ANCPI Class I & ISO Standards",
    qualityDescription:
      "Executed by ANCPI Class I authorized engineers in strict compliance with DocCad, e-Terra, and ISO 9001/27001.",
    workflowFallbackHeading: "Engineering Workflow",
    useCasesFallbackHeading: "Target Audience & Use Cases",
    b2gLabel: "B2G · Public Sector",
    b2bLabel: "B2B · Private Sector",
    ctaBadge: "Free Technical Consultation",
    ctaTitlePrefix: "Request a Proposal for",
    otherServicesHeading: "Explore Other Megagis Services",
    learnMore: "Learn more",
  },
  de: {
    home: "Startseite",
    services: "Dienstleistungen",
    techSpecsBtn: "Technische Spezifikationen",
    keyFeaturesHeading: "Technische Hauptmerkmale",
    qualityTitle: "ANCPI Klasse I & ISO-Standards",
    qualityDescription:
      "Ausgeführt von ANCPI-Klasse-I-zertifizierten Ingenieuren gemäß DocCad-, e-Terra- und ISO-9001/27001-Standards.",
    workflowFallbackHeading: "Technischer Arbeitsablauf",
    useCasesFallbackHeading: "Zielgruppen & Anwendungsbereiche",
    b2gLabel: "B2G · Öffentlicher Sektor",
    b2bLabel: "B2B · Privatsektor",
    ctaBadge: "Kostenlose Fachberatung",
    ctaTitlePrefix: "Angebot anfordern für",
    otherServicesHeading: "Weitere Megagis-Dienstleistungen entdecken",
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
  const IconComponent = serviceIcons[canonicalSlug] || Map;

  const otherServicesKeys = (
    Object.keys(allCategories) as Array<keyof ServicesPageDict["categories"]>
  ).filter((key) => allCategories[key].id !== item.id);

  const bentoItems = item.bentoFeatures ?? [];
  const hasOddBentoRemainder = bentoItems.length % 2 === 1;

  return (
    <div className="flex min-h-screen flex-col bg-white selection:bg-primary-200 selection:text-primary-900">
      {/* 1. HERO & BREADCRUMB SECTION */}
      <section className="relative pt-28 md:pt-36 pb-16 md:pb-24 bg-slate-50 border-b border-slate-200/80">
        <div className="absolute inset-0 bg-grid-slate-thin opacity-50 pointer-events-none" />

        <div className="container relative mx-auto px-4 md:px-6">
          {/* Breadcrumbs */}
          <nav
            className="flex items-center gap-2 text-xs md:text-sm font-medium text-slate-500 mb-8 overflow-x-auto no-scrollbar"
            aria-label="Breadcrumb"
          >
            <LocaleLink
              href="/"
              lang={lang}
              className="hover:text-primary-600 transition-colors duration-150 shrink-0"
            >
              {copy.home}
            </LocaleLink>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <LocaleLink
              href="/servicii"
              lang={lang}
              className="hover:text-primary-600 transition-colors duration-150 shrink-0"
            >
              {copy.services}
            </LocaleLink>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-slate-900 font-semibold truncate">
              {item.title}
            </span>
          </nav>

          <div className="max-w-4xl text-flush-left mb-10">
            {/* Credential / Category line */}
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-primary-700 mb-4">
              <ShieldCheck className="w-4 h-4 text-primary-600 shrink-0" />
              <span>{item.badge}</span>
            </div>

            {/* Dominant Title */}
            <h1
              className="heading-dominant text-slate-900 mb-6 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08]"
              data-testid="service-hero-title"
            >
              {item.title}
            </h1>

            {/* Description */}
            <p className="text-base md:text-lg lg:text-xl text-slate-600 leading-relaxed max-w-3xl mb-8">
              {item.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 md:gap-4">
              <LocaleLink
                href={`/contact?service=${canonicalSlug}`}
                lang={lang}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-accent hover:bg-[var(--accent-amber-hover)] text-accent-foreground font-semibold text-sm md:text-base shadow-sm transition-colors duration-150 active:scale-[0.98]"
                data-testid="service-quote-btn"
              >
                <span>{item.ctaText}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </LocaleLink>
              <a
                href="#specificatii"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-white hover:bg-slate-100 text-slate-700 font-semibold text-sm md:text-base border border-slate-300 transition-colors duration-150 active:scale-[0.98]"
              >
                <FileText className="w-4 h-4 text-slate-500 shrink-0" />
                <span>{copy.techSpecsBtn}</span>
              </a>
            </div>
          </div>

          {/* Hero Stats Grid */}
          {item.heroStats && item.heroStats.length > 0 && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mt-10">
              {item.heroStats.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-4 md:p-5 rounded-xl border border-slate-200 bg-white shadow-card-subtle min-w-0"
                >
                  <div className="text-lg sm:text-xl md:text-2xl font-bold text-primary-600 leading-tight tracking-tight break-words tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm font-medium text-slate-500 mt-1.5 leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <SectionSeparator />

      {/* 2. FEATURE SHOWCASE + 12-COLUMN BENTO GRID */}
      <section className="py-16 md:py-24 bg-white relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl text-flush-left mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              {item.subtitle}
            </h2>
          </div>

          {/* Main Split Showcase Card */}
          <div data-testid="service-bento-grid">
            <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-card-subtle grid grid-cols-1 lg:grid-cols-12">
              {/* Left: Clean uninterrupted field/equipment photo */}
              <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] bg-slate-100">
                <Image
                  src={item.imagePath}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-slate-900/10 pointer-events-none" />
              </div>

              {/* Right: Technical Features + Quality Certification Footer */}
              <div className="lg:col-span-6 p-6 md:p-8 flex flex-col justify-between bg-white">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-5">
                    {copy.keyFeaturesHeading}
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    {item.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0 mt-1" />
                        <span className="text-sm text-slate-700 leading-snug">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Integrated Quality Guarantee Strip */}
                <div className="mt-8 pt-6 border-t border-slate-100 flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-primary-50 border border-primary-100 flex items-center justify-center shrink-0">
                    <IconComponent className="w-4 h-4 text-primary-700" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      {copy.qualityTitle}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                      {copy.qualityDescription}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Balanced 12-Column Bento Feature Cards */}
            {bentoItems.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mt-6">
                {bentoItems.map((bento, bIdx) => {
                  const isLastOdd =
                    hasOddBentoRemainder && bIdx === bentoItems.length - 1;
                  const colSpanClass = isLastOdd
                    ? "md:col-span-12"
                    : bIdx % 4 === 0 || bIdx % 4 === 3
                      ? "md:col-span-7"
                      : "md:col-span-5";

                  return (
                    <div
                      key={bIdx}
                      className={`${colSpanClass} rounded-xl border border-slate-200 bg-white p-6 shadow-card-subtle flex flex-col`}
                    >
                      {bento.badge && (
                        <span className="inline-block w-fit px-2.5 py-0.5 rounded-md text-xs font-semibold bg-primary-50 text-primary-700 mb-3 border border-primary-200/60">
                          {bento.badge}
                        </span>
                      )}
                      <h3 className="text-lg font-bold text-slate-900 mb-2">
                        {bento.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {bento.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      <SectionSeparator />

      {/* 3. TECHNICAL SPECIFICATIONS & DELIVERABLES */}
      <section
        id="specificatii"
        className="py-16 md:py-24 bg-slate-50 scroll-mt-24"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
            {/* Left: Specs Table */}
            <div className="h-full rounded-xl border border-slate-200 bg-white p-6 md:p-8 shadow-card-subtle flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary-50 border border-primary-100 flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5 text-primary-700" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
                  {item.specsHeading}
                </h3>
              </div>

              <div className="divide-y divide-slate-100 flex-1">
                {item.specs.map((spec, idx) => (
                  <div
                    key={idx}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4 text-sm"
                  >
                    <span className="font-medium text-slate-500">
                      {spec.label}
                    </span>
                    <span className="font-semibold text-slate-900 tabular-nums sm:text-right">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Deliverables List */}
            <div className="h-full rounded-xl border border-slate-200 bg-white p-6 md:p-8 shadow-card-subtle flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary-50 border border-primary-100 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-primary-700" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
                  {item.deliverablesHeading}
                </h3>
              </div>

              <div className="space-y-3 flex-1">
                {item.deliverables.map((deliv, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/80 flex items-start gap-3"
                  >
                    <div className="w-6 h-6 rounded-md bg-primary-600 text-white flex items-center justify-center text-xs font-semibold shrink-0 mt-0.5 tabular-nums">
                      {idx + 1}
                    </div>
                    <span className="text-sm font-medium text-slate-800 leading-snug">
                      {deliv}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PROCESS WORKFLOW */}
      {item.workflow && item.workflow.length > 0 && (
        <>
          <SectionSeparator />
          <section id="flux" className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6">
              <div className="max-w-3xl text-flush-left mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                  {item.workflowHeading || copy.workflowFallbackHeading}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
                {item.workflow.map((wf, idx) => (
                  <div
                    key={idx}
                    className="h-full rounded-xl border border-slate-200 bg-slate-50 p-5 flex flex-col"
                  >
                    <div className="w-9 h-9 rounded-lg bg-primary-600 text-white text-sm font-semibold flex items-center justify-center mb-4 tabular-nums">
                      {wf.step}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mb-2">
                      {wf.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {wf.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* 5. TARGET AUDIENCE & USE CASES */}
      {item.useCases && (
        <>
          <SectionSeparator />
          <section className="py-16 md:py-24 bg-slate-50">
            <div className="container mx-auto px-4 md:px-6">
              <div className="max-w-3xl text-flush-left mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                  {item.useCasesHeading || copy.useCasesFallbackHeading}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {/* B2G Box */}
                <div className="h-full rounded-xl border border-slate-200 bg-white p-6 md:p-8 shadow-card-subtle flex flex-col">
                  <span className="inline-block w-fit px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70 mb-4">
                    {copy.b2gLabel}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 mb-6">
                    {item.useCases.b2gTitle}
                  </h3>
                  <ul className="space-y-4">
                    {item.useCases.b2gItems.map((b2g, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{b2g}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* B2B Box */}
                <div className="h-full rounded-xl border border-slate-200 bg-white p-6 md:p-8 shadow-card-subtle flex flex-col">
                  <span className="inline-block w-fit px-2.5 py-1 rounded-md text-xs font-semibold bg-primary-50 text-primary-700 border border-primary-200/70 mb-4">
                    {copy.b2bLabel}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 mb-6">
                    {item.useCases.b2bTitle}
                  </h3>
                  <ul className="space-y-4">
                    {item.useCases.b2bItems.map((b2b, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                        <span>{b2b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      <SectionSeparator />

      {/* 6. CTA BANNER */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="rounded-xl bg-slate-900 text-white p-8 md:p-12 shadow-card-subtle">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary-300 mb-4">
                <ShieldCheck className="w-4 h-4 text-primary-400" />
                <span>{copy.ctaBadge}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
                {`${copy.ctaTitlePrefix} ${item.title}`}
              </h2>

              <p className="text-base md:text-lg text-slate-300 mb-8 leading-relaxed">
                {ctaDict.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 md:gap-4">
                <LocaleLink
                  href={`/contact?service=${canonicalSlug}`}
                  lang={lang}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[44px] rounded-lg bg-accent hover:bg-[var(--accent-amber-hover)] text-accent-foreground font-semibold text-base transition-colors duration-150 active:scale-[0.98]"
                  data-testid="contact-cta-btn"
                >
                  <span>{ctaDict.primaryButton}</span>
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </LocaleLink>

                <a
                  href={`tel:${contactInfo.phone.replace(/\s+/g, "")}`}
                  onClick={() =>
                    track("phone_click", { location: "service_detail" })
                  }
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] rounded-lg bg-white/10 hover:bg-white/15 text-white font-semibold text-base border border-white/20 transition-colors duration-150 tabular-nums"
                >
                  <Phone className="w-4 h-4 text-primary-400 shrink-0" />
                  <span>{contactInfo.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionSeparator />

      {/* 7. OTHER SERVICES GRID */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl text-flush-left mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
              {copy.otherServicesHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {otherServicesKeys.map((catKey) => {
              const otherItem = allCategories[catKey];
              const otherSlug =
                serviceCategoryToSlugMap[catKey] || otherItem.id;
              const OtherIcon = serviceIcons[otherSlug] || Map;

              return (
                <LocaleLink
                  key={catKey}
                  href={`/servicii/${otherSlug}`}
                  lang={lang}
                  className="group h-full rounded-xl border border-slate-200 bg-white p-6 shadow-card-subtle hover:border-primary-600/50 transition-colors duration-150 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-primary-50 border border-primary-100 group-hover:bg-primary-600 text-primary-700 group-hover:text-white transition-colors duration-150 flex items-center justify-center mb-4">
                      <OtherIcon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-primary-700 transition-colors duration-150 mb-2 leading-snug">
                      {otherItem.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {otherItem.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-primary-600">
                    <span>{copy.learnMore}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </div>
                </LocaleLink>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
