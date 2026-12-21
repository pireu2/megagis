"use client";

import {
  Map,
  Mountain,
  Globe,
  Building2,
  ArrowRight,
  Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { LocaleLink } from "@/components/locale-link";
import type { Locale, ServicesOverviewDict } from "@/lib/i18n";

interface ServicesOverviewSectionProps {
  lang: Locale;
  dict: ServicesOverviewDict;
}

const serviceIcons = {
  cadastral: Map,
  topography: Mountain,
  gis: Globe,
  urbanPlanning: Building2,
  consulting: Briefcase,
};

const bentoLayout = [
  {
    key: "cadastral" as const,
    colSpan: "md:col-span-2",
    rowSpan: "md:row-span-2",
  },
  {
    key: "topography" as const,
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1",
  },
  {
    key: "gis" as const,
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1",
  },
  {
    key: "urbanPlanning" as const,
    colSpan: "md:col-span-2",
    rowSpan: "md:row-span-1",
  },
  {
    key: "consulting" as const,
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1",
  },
];

export function ServicesOverviewSection({
  lang,
  dict,
}: ServicesOverviewSectionProps) {
  const services = [
    {
      key: "cadastral" as const,
      ...dict.cadastral,
      href: "/servicii/cadastru-sistematic",
    },
    {
      key: "topography" as const,
      ...dict.topography,
      href: "/servicii/topografie-geodezie",
    },
    {
      key: "gis" as const,
      ...dict.gis,
      href: "/servicii/gis-cartografie",
    },
    {
      key: "urbanPlanning" as const,
      ...dict.urbanPlanning,
      href: "/servicii/registrul-spatiilor-verzi",
    },
    {
      key: "consulting" as const,
      ...dict.consulting,
      href: "/servicii/consultanta-tehnica",
    },
  ];

  return (
    <section className="section-padding-swiss bg-white relative overflow-hidden">
      {/* Square Grid Background */}
      <div className="absolute inset-0 bg-grid-slate-thin opacity-50 pointer-events-none" />

      <div className="container relative mx-auto px-4 md:px-6">
        {/* Section Header - Flush Left */}
        <div className="max-w-3xl mb-14 text-flush-left">
          <span className="text-xs font-semibold text-primary-600 tracking-wider uppercase mb-3 inline-block">
            {dict.badge ?? "Servicii"}
          </span>
          <h2 className="heading-dominant text-slate-900 mb-6">{dict.title}</h2>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl">
            {dict.subtitle}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-3 gap-6 auto-rows-fr mb-12">
          {services.map((service) => {
            const layout = bentoLayout.find((l) => l.key === service.key);
            const Icon = serviceIcons[service.key];
            const isLargeCard = service.key === "cadastral";

            return (
              <div
                key={service.key}
                className={`${layout?.colSpan} ${layout?.rowSpan}`}
              >
                <LocaleLink
                  href={service.href}
                  lang={lang}
                  className="group block h-full"
                >
                  {isLargeCard ? (
                    <div className="h-full p-6 md:p-8 lg:p-10 rounded-xl border border-primary-600/30 bg-white hover:border-primary-600/60 transition-colors duration-150 relative overflow-hidden shadow-card-subtle flex flex-col">
                      {/* Top accent rule */}
                      <div className="absolute top-0 left-0 right-0 h-0.5 bg-primary-600" />

                      <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 border border-primary-100 text-primary-700">
                        <Icon className="h-5 w-5" />
                      </div>

                      <h3 className="text-xl md:text-3xl font-bold mb-3 md:mb-4 tracking-tight text-slate-900 group-hover:text-primary-700 transition-colors duration-150">
                        {service.title}
                      </h3>

                      <p className="text-sm md:text-base leading-relaxed mb-6 text-slate-600">
                        {service.description}
                      </p>

                      {"features" in service &&
                        Array.isArray(service.features) && (
                          <div className="grid sm:grid-cols-2 gap-2.5 mb-8">
                            {service.features.map(
                              (feature: string, idx: number) => (
                                <div
                                  key={idx}
                                  className="flex items-start gap-2 text-xs md:text-sm text-slate-600"
                                >
                                  <div className="w-1.5 h-1.5 rounded-full bg-primary-600 shrink-0 mt-1.5" />
                                  <span>{feature}</span>
                                </div>
                              ),
                            )}
                          </div>
                        )}

                      <div className="mt-auto pt-2">
                        <span className="inline-flex items-center gap-2 px-5 py-2.5 text-sm md:text-base rounded-lg bg-primary-600 text-white font-medium group-hover:bg-primary-700 transition-colors duration-150">
                          {dict.viewFullDetails ?? "Vezi Detalii Complete"}
                          <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="h-full p-6 md:p-8 rounded-xl border border-slate-200 bg-white hover:border-primary-600/50 transition-colors duration-150 shadow-card-subtle flex flex-col">
                      <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 border border-primary-100 text-primary-700">
                        <Icon className="h-5 w-5" />
                      </div>

                      <h3 className="text-lg md:text-2xl font-bold mb-3 tracking-tight text-slate-900 group-hover:text-primary-700 transition-colors duration-150">
                        {service.title}
                      </h3>

                      <p className="text-sm md:text-base leading-relaxed mb-6 text-slate-600">
                        {service.description}
                      </p>

                      <div className="mt-auto text-xs tracking-wider uppercase font-semibold flex items-center gap-2 text-slate-600 group-hover:text-primary-600 transition-colors duration-150">
                        {dict.viewDetails ?? "Vezi Detalii"}
                        <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                      </div>
                    </div>
                  )}
                </LocaleLink>
              </div>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="text-center md:text-left">
          <LocaleLink href="/servicii" lang={lang}>
            <Button size="lg" className="group px-6 py-3 h-12 text-base">
              <span>{dict.viewAll}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
            </Button>
          </LocaleLink>
        </div>
      </div>
    </section>
  );
}
