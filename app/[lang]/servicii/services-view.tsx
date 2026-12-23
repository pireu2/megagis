"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Map,
  Compass,
  Globe,
  Trees,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import { LocaleLink } from "@/components/locale-link";
import { SectionSeparator } from "@/components/sections/section-separator";
import type {
  Locale,
  ServicesPageDict,
} from "@/lib/i18n";

interface ServicesViewProps {
  lang: Locale;
  dict: ServicesPageDict;
  viewDetailsLabel: string;
}

const canonicalSlugByKey = {
  cadastral: "cadastru-sistematic",
  topography: "topografie-geodezie",
  gis: "gis-cartografie",
  rsv: "registrul-spatiilor-verzi",
  consulting: "consultanta-tehnica",
} as const;

const serviceCategoryIcons = {
  cadastral: Map,
  topography: Compass,
  gis: Globe,
  rsv: Trees,
  consulting: Briefcase,
};

export function ServicesView({
  lang,
  dict,
  viewDetailsLabel,
}: ServicesViewProps) {
  const [activeTab, setActiveTab] = useState<string>("cadastral");

  const categoriesKeys = [
    "cadastral",
    "topography",
    "gis",
    "rsv",
    "consulting",
  ] as const;

  const scrollToSection = (id: string, key: string) => {
    setActiveTab(key);
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace("#", "").toLowerCase();
      if (!hash) return;

      const hashToKeyMap: Record<string, { key: string; id: string }> = {
        cadastru: { key: "cadastral", id: "cadastru-sistematic" },
        "cadastru-sistematic": { key: "cadastral", id: "cadastru-sistematic" },
        topografie: { key: "topography", id: "topografie-geodezie" },
        "topografie-geodezie": { key: "topography", id: "topografie-geodezie" },
        gis: { key: "gis", id: "gis-cartografie" },
        "gis-cartografie": { key: "gis", id: "gis-cartografie" },
        urbanism: { key: "rsv", id: "registrul-spatiilor-verzi" },
        rsv: { key: "rsv", id: "registrul-spatiilor-verzi" },
        "registrul-spatiilor-verzi": { key: "rsv", id: "registrul-spatiilor-verzi" },
        consultanta: { key: "consulting", id: "consultanta-tehnica" },
        "consultanta-tehnica": { key: "consulting", id: "consultanta-tehnica" },
      };

      const match = hashToKeyMap[hash];
      if (match) {
        setTimeout(() => {
          scrollToSection(match.id, match.key);
        }, 100);
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const matchedKey = categoriesKeys.find(
              (k) => dict.categories[k].id === entry.target.id
            );
            if (matchedKey) {
              setActiveTab(matchedKey);
            }
          }
        }
      },
      { rootMargin: "-25% 0px -55% 0px" }
    );

    for (const key of categoriesKeys) {
      const el = document.getElementById(dict.categories[key].id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [dict.categories]);

  return (
    <div className="flex min-h-screen flex-col bg-white selection:bg-primary-200 selection:text-primary-900">
      {/* 1. HERO SECTION */}
      <section className="relative pt-28 md:pt-36 pb-16 md:pb-24 bg-slate-50">
        <div className="absolute inset-0 bg-grid-slate-thin opacity-50 pointer-events-none" />

        <div className="container relative mx-auto px-4 md:px-6">
          <div className="max-w-4xl text-flush-left mb-14">
            <h1 className="heading-dominant text-slate-900 mb-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08]">
              {dict.hero.title}
            </h1>

            <p className="text-lg md:text-xl text-slate-600 max-w-2xl">
              {dict.hero.description}
            </p>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 gap-6 md:gap-12 mt-8 md:mt-12 max-w-xl">
            {dict.hero.stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col text-left">
                <span
                  className={`text-2xl md:text-4xl font-bold tracking-tight tabular-nums ${
                    idx === 1 ? "text-primary-600" : "text-slate-900"
                  }`}
                >
                  {stat.value}
                </span>
                <span className="text-xs md:text-sm font-medium text-slate-500 mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionSeparator />

      {/* 2. STICKY CATEGORY NAVIGATION BAR */}
      <div className="sticky top-14 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 py-3">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 scroll-smooth">
            {categoriesKeys.map((key) => {
              const category = dict.categories[key];
              const Icon = serviceCategoryIcons[key];
              const isActive = activeTab === key;

              return (
                <button
                  key={key}
                  onClick={() => scrollToSection(category.id, key)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs md:text-sm font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? "bg-primary-600 text-white shadow-xs"
                      : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? "text-white" : "text-slate-500"
                    }`}
                  />
                  <span>{dict.navigation[key]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. DETAILED SERVICES SECTION */}
      <div>
        {categoriesKeys.map((key, index) => {
          const item = dict.categories[key];
          const isReversed = index % 2 !== 0;
          const bgClass = index % 2 === 0 ? "bg-white" : "bg-slate-50";

          return (
            <div key={key}>
              {index > 0 && <SectionSeparator />}
              <section
                id={item.id}
                className={`py-16 md:py-24 ${bgClass} scroll-mt-32`}
              >
                <div className="container mx-auto px-4 md:px-6">
                  <div className="rounded-xl border border-slate-200 bg-white shadow-card-subtle p-6 md:p-10">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-4">
                      {item.title}
                    </h2>
                    <p className="text-lg text-slate-600 mb-8">
                      {item.description}
                    </p>

                    <div className="grid md:grid-cols-2 gap-10 items-start">
                      <div
                        className={`relative h-72 md:h-96 rounded-lg overflow-hidden border border-slate-200/80 bg-slate-100 ${
                          isReversed ? "md:order-2" : "md:order-1"
                        }`}
                      >
                        <Image
                          src={item.imagePath}
                          alt={item.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>

                      <div
                        className={`flex flex-col ${
                          isReversed ? "md:order-1" : "md:order-2"
                        }`}
                      >
                        <ul className="space-y-4 mb-6">
                          {item.features.map((feature, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-primary-600 shrink-0 mt-2" />
                              <span className="text-slate-700">{feature}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-6 flex flex-wrap items-center gap-6">
                          <LocaleLink
                            href={`/servicii/${canonicalSlugByKey[key]}`}
                            lang={lang}
                          >
                            <span className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors duration-150 group">
                              {viewDetailsLabel}
                              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                            </span>
                          </LocaleLink>
                          <LocaleLink
                            href={`/contact?service=${canonicalSlugByKey[key]}`}
                            lang={lang}
                            className="text-sm font-medium text-slate-600 hover:text-slate-900 underline underline-offset-4 transition-colors duration-150"
                          >
                            {item.ctaText}
                          </LocaleLink>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          );
        })}
      </div>

      <SectionSeparator />

      {/* 4. HARDWARE & SOFTWARE COMPATIBILITY SECTION */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
              {dict.compatibility.title}
            </h3>
            <p className="text-slate-600 mt-3 max-w-2xl">
              {dict.compatibility.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {dict.compatibility.badges.map((badge, idx) => (
              <span
                key={idx}
                className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 text-sm font-medium"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
