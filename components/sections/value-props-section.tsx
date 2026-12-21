"use client";

import { Crosshair, Shield, Zap, Award } from "lucide-react";
import type { ValuePropsDict } from "@/lib/i18n";

interface ValuePropsSectionProps {
  dict: ValuePropsDict;
}

const propIcons = {
  precision: Crosshair,
  compliance: Shield,
  efficiency: Zap,
  expertise: Award,
};

export function ValuePropsSection({ dict }: ValuePropsSectionProps) {
  const props = [
    { key: "precision" as const, ...dict.items.precision },
    { key: "compliance" as const, ...dict.items.compliance },
    { key: "efficiency" as const, ...dict.items.efficiency },
    { key: "expertise" as const, ...dict.items.expertise },
  ];

  return (
    <section className="section-padding-swiss bg-white relative overflow-hidden">
      {/* Square Grid Background */}
      <div className="absolute inset-0 bg-grid-slate-thin opacity-50 pointer-events-none" />

      <div className="container relative mx-auto px-4 md:px-6">
        {/* Section Header - Flush Left */}
        <div className="max-w-3xl mb-14 text-flush-left">
          <span className="text-xs font-semibold text-primary-600 tracking-wider uppercase mb-3 inline-block">
            {dict.badge ?? "Avantaje Principale"}
          </span>
          <h2 className="heading-dominant text-slate-900 mb-6">{dict.title}</h2>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl">
            {dict.subtitle}
          </p>
        </div>

        {/* Value Props Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {props.map((prop) => {
            const Icon = propIcons[prop.key];
            return (
              <div
                key={prop.key}
                className="h-full p-6 rounded-xl border border-slate-200 bg-white shadow-card-subtle flex flex-col"
              >
                <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 border border-primary-100 text-primary-700">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="text-xl md:text-2xl font-bold mb-3 tracking-tight text-slate-900">
                  {prop.title}
                </h3>

                <p className="text-sm md:text-base leading-relaxed text-slate-600">
                  {prop.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
