"use client";

import { ArrowRight, Phone, Mail } from "lucide-react";
import { track } from "@vercel/analytics";
import { Button } from "@/components/ui/button";
import { LocaleLink } from "@/components/locale-link";
import type { Locale, CtaSectionDict, FooterDict } from "@/lib/i18n";

interface CtaSectionProps {
  lang: Locale;
  dict: CtaSectionDict;
  contactInfo: FooterDict["contactInfo"];
  serviceSlug?: string;
}

export function CtaSection({ lang, dict, contactInfo, serviceSlug }: CtaSectionProps) {
  return (
    <section className="section-padding-swiss bg-slate-50 relative overflow-hidden">
      {/* Square Grid Background */}
      <div className="absolute inset-0 bg-grid-slate-thin opacity-50 pointer-events-none" />

      <div className="container relative mx-auto px-4 md:px-6 pt-4">
        <div className="max-w-4xl text-flush-left">
          {/* Title - Flush Left */}
          <h2 className="heading-dominant text-slate-900 mb-6">{dict.title}</h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mb-10">
            {dict.description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-row flex-wrap items-start gap-3 md:gap-4 mb-12">
            <LocaleLink
              href={serviceSlug ? `/contact?service=${serviceSlug}` : "/contact"}
              lang={lang}
            >
              <Button
                variant="accent"
                size="default"
                className="group text-sm md:text-base md:px-7 md:py-6"
              >
                {dict.primaryButton}
                <ArrowRight className="h-4 w-4 md:h-5 md:w-5 transition-transform duration-150 group-hover:translate-x-1" />
              </Button>
            </LocaleLink>

            <a
              href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
              onClick={() => track("phone_click", { location: "cta_section" })}
            >
              <Button
                variant="outline"
                size="default"
                className="text-sm md:text-base md:px-7 md:py-6 border-slate-200 bg-white text-slate-700 hover:bg-slate-100 hover:border-slate-300"
              >
                <Phone className="h-4 w-4 md:h-5 md:w-5" />
                {dict.secondaryButton}
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div className="container relative mx-auto px-4 md:px-6">
        <div className="pt-4 pb-4">
          <div className="flex flex-col md:flex-row gap-4 justify-start items-stretch">
            <a
              href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
              onClick={() => track("phone_click", { location: "cta_section" })}
              className="bg-white border border-slate-200 shadow-card-subtle p-6 rounded-xl hover:border-primary-600/50 transition-colors duration-150 group max-w-md w-full"
            >
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                {dict.phoneCard?.title ?? "Telefon Direct"}
              </div>
              <div className="flex items-center gap-3 mb-2">
                <Phone className="h-5 w-5 text-primary-600" />
                <span className="text-lg font-semibold text-slate-900 group-hover:text-primary-700 transition-colors duration-150 tabular-nums">
                  {contactInfo.phone}
                </span>
              </div>
              <div className="text-xs text-slate-500">
                {dict.phoneCard?.hours ?? "Luni - Vineri 08:00 - 17:00"}
              </div>
            </a>

            <a
              href={`mailto:${contactInfo.email}`}
              onClick={() => track("email_click", { location: "cta_section" })}
              className="bg-white border border-slate-200 shadow-card-subtle p-6 rounded-xl hover:border-primary-600/50 transition-colors duration-150 group max-w-md w-full"
            >
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                {dict.emailCard?.title ?? "Email Corespondență"}
              </div>
              <div className="flex items-center gap-3 mb-2">
                <Mail className="h-5 w-5 text-primary-600" />
                <span className="text-lg font-semibold text-slate-900 group-hover:text-primary-700 transition-colors duration-150 break-all">
                  {contactInfo.email}
                </span>
              </div>
              <div className="text-xs text-slate-500">
                {dict.emailCard?.response ??
                  "Răspuns garantat în maximum 24 de ore"}
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
