"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building,
  MapPin,
  Calendar,
  Search,
  X,
  FileCheck,
  Filter,
} from "lucide-react";
import type { ProjectsPageDict, ProjectsPageItem } from "@/lib/i18n";
import { ProjectLogoBadge } from "@/components/ui/project-logo-badge";

interface ProjectsPageClientProps {
  dict: ProjectsPageDict;
}

export function ProjectsPageClient({ dict }: ProjectsPageClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeModalProject, setActiveModalProject] =
    useState<ProjectsPageItem | null>(null);

  useEffect(() => {
    if (!activeModalProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveModalProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeModalProject]);

  const isEnglish = dict.filter.all.includes("All");

  interface PartnerItem {
    name: string;
    logo: string | null;
    isSpecial?: boolean;
  }

  const featuredPartners: PartnerItem[] = useMemo(
    () => [
      {
        name: "SC Ramboll South East Europe SRL",
        logo: "/logos/ramboll.webp",
        isSpecial: true,
      },
      {
        name: "ANCPI / OCPI",
        logo: "/logos/ancpi.png",
        isSpecial: true,
      },
      {
        name: "SC Megaconstruct SA",
        logo: "/logos/megaconstruct.webp",
      },
      {
        name: "Agricover / Derom Total",
        logo: "/logos/derom_total.png",
      },
      {
        name: "Heveco",
        logo: "/logos/heveco.png",
      },
      {
        name: "North Topocad",
        logo: "/logos/north_topocad.jpg",
      },
      {
        name: "Info-Design",
        logo: "/logos/info_design.jpg",
      },
      {
        name: "Rondocarton",
        logo: "/logos/rodon_carton.jpg",
      },
      {
        name: "Molbak PROIECT",
        logo: "/logos/molbak_proiect.jpg",
      },
      {
        name: "eTerra Map",
        logo: null,
      },
    ],
    []
  );

  // Lock body scroll when project modal is open to prevent background scrolling & dynamic mobile address bar jumps
  useEffect(() => {
    if (activeModalProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeModalProject]);

  // Filter projects by category and search query
  const filteredProjects = useMemo(() => {
    return dict.items.filter((item) => {
      const matchCategory =
        selectedCategory === "all" || item.category === selectedCategory;

      const query = searchQuery.toLowerCase().trim();
      const matchSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.client.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.scopeDetails.toLowerCase().includes(query);

      return matchCategory && matchSearch;
    }).reverse();
  }, [dict.items, selectedCategory, searchQuery]);

  const categories = [
    { key: "all", label: dict.filter.all },
    { key: "cadastru", label: dict.filter.cadastru },
    { key: "rsv", label: dict.filter.rsv },
    { key: "utilities", label: dict.filter.utilities },
    { key: "infrastructure", label: dict.filter.infrastructure },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 relative pt-28 pb-24 overflow-hidden">
      {/* Swiss Grid Background */}
      <div className="absolute inset-0 bg-grid-slate-thin opacity-50 pointer-events-none" />

      <div className="container relative mx-auto px-4 md:px-6 lg:px-8">
        {/* Header - Flush Left Swiss Style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl mb-10 text-flush-left"
        >
          <h1 className="heading-dominant text-slate-900 mb-4">
            {dict.hero.title}
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-4 font-normal">
            {dict.hero.subtitle}
          </p>
          <p className="text-sm text-slate-500 max-w-2xl leading-relaxed">
            {dict.hero.description}
          </p>
        </motion.div>

        {/* Featured Business Partners Section */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="mb-14"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4 block">
            {dict.hero.featuredPartnersTitle ?? "Parteneri Privați & de Business"}
          </span>

          {/* Responsive Auto-Scroll Marquee (4 cards visible across desktop container) */}
          <div className="relative overflow-hidden py-3 -mx-4 px-4 md:-mx-6 md:px-6 lg:-mx-8 lg:px-8">
            {/* Left & Right fade gradient masks for sleek Swiss glass aesthetics */}
            <div className="absolute left-0 top-0 bottom-0 w-8 md:w-14 bg-linear-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-8 md:w-14 bg-linear-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                repeat: Infinity,
                duration: 38,
                ease: "linear",
              }}
              className="flex gap-4 lg:gap-6 w-max"
            >
              {[...featuredPartners, ...featuredPartners].map((partner, idx) => (
                <div
                  key={`${partner.name}-${idx}`}
                  className={`w-56 sm:w-60 md:w-[220px] lg:w-[225px] xl:w-[285px] h-40 shrink-0 flex flex-col items-center justify-between p-5 rounded-2xl transition-all duration-300 group relative ${
                    partner.isSpecial
                      ? "bg-linear-to-b from-primary-50/70 via-white to-white backdrop-blur-md border border-primary-300 hover:border-primary-500 shadow-sm hover:shadow-lg overflow-hidden"
                      : "bg-white/90 backdrop-blur-md border border-slate-200/80 hover:border-slate-300 shadow-xs hover:shadow-md"
                  }`}
                >
                  {partner.isSpecial && (
                    <div className="absolute top-2.5 right-3">
                      <span className="inline-flex items-center text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-primary-700 bg-primary-100/70 px-2 py-0.5 rounded-full border border-primary-200/80">
                        {isEnglish ? "Principal Partner" : "Partener Principal"}
                      </span>
                    </div>
                  )}
                  <div className="flex-1 w-full flex items-center justify-center p-2">
                    {partner.logo ? (
                      <Image
                        src={partner.logo}
                        alt={partner.name}
                        width={160}
                        height={90}
                        className="max-h-16 max-w-[90%] w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center py-1 px-3 text-center">
                        <span className="text-lg md:text-xl font-black tracking-tight text-slate-900 group-hover:text-primary-700 transition-colors">
                          {partner.name}
                        </span>
                        <span className="text-[9px] font-bold uppercase tracking-widest text-primary-600 mt-0.5">
                          GIS & Topography
                        </span>
                      </div>
                    )}
                  </div>
                  <h3
                    className="text-xs font-bold text-slate-800 text-center leading-snug mt-3 line-clamp-2 w-full"
                    title={partner.name}
                  >
                    {partner.name}
                  </h3>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-10">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-4 py-2 rounded-lg font-medium text-xs md:text-sm transition-colors duration-150 cursor-pointer ${
                  selectedCategory === cat.key
                    ? "bg-primary-600 text-white shadow-xs"
                    : "bg-white text-slate-700 hover:text-slate-900 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative min-w-[260px] md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={dict.filter.searchPlaceholder}
              className="w-full pl-10 pr-8 py-2 bg-white border border-slate-200 rounded-lg text-xs md:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors duration-150"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory + searchQuery}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  onClick={() => setActiveModalProject(project)}
                  className="flex flex-col rounded-xl p-6 bg-white border border-slate-200 hover:border-primary-600/50 transition-colors duration-150 group shadow-card-subtle cursor-pointer"
                >
                  {/* Card Top Row */}
                  <div className="flex items-center justify-between mb-4 gap-2">
                    <ProjectLogoBadge item={project} />
                    <span className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 shrink-0 tabular-nums">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      {project.year}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base md:text-lg font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2 leading-snug">
                    {project.title}
                  </h3>

                  {/* Scope Preview */}
                  <p className="text-xs text-slate-500 line-clamp-2 mb-6 leading-relaxed">
                    {project.scopeDetails}
                  </p>

                  {/* Card Bottom Meta Row */}
                  <div className="flex items-center justify-between text-xs text-slate-600 mt-auto pt-4 border-t border-slate-100 gap-2">
                    <span className="flex items-center gap-1.5 font-medium truncate min-w-0 flex-1">
                      <Building className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <span className="truncate" title={project.client}>{project.client}</span>
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-slate-500 truncate max-w-[45%] shrink-0">
                      <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <span className="truncate" title={project.location}>{project.location}</span>
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="bg-white rounded-xl p-10 text-center border border-slate-200 max-w-md mx-auto my-12">
            <Filter className="w-8 h-8 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-900 mb-1">
              {dict.filter.noResultsTitle}
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              {dict.filter.noResultsSubtitle}
            </p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-xs font-semibold transition-colors"
            >
              {dict.filter.resetSearch ?? "Resetează căutarea"}
            </button>
          </div>
        )}
      </div>

      {/* Sleek Project Detail Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Dimmed Backdrop (no blur for smooth performance) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setActiveModalProject(null)}
              className="fixed inset-0 bg-slate-950/55"
            />

            {/* Modal Window */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.18, ease: [0.32, 0.72, 0, 1] }}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white rounded-xl shadow-xl border border-slate-200 p-6 md:p-8 z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveModalProject(null)}
                aria-label={dict.modal.closeBtn}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors duration-150 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-6 flex items-start justify-between gap-4 pr-8">
                <div>
                  <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider inline-block mb-2">
                    {activeModalProject.categoryLabel}
                  </span>
                  <h2
                    id="project-modal-title"
                    className="text-xl md:text-2xl font-bold text-slate-900 leading-snug"
                  >
                    {activeModalProject.title}
                  </h2>
                </div>
                <div className="shrink-0 pt-1">
                  <ProjectLogoBadge item={activeModalProject} />
                </div>
              </div>

              {/* Meta Grid */}
              <div className="grid grid-cols-3 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 mb-6 text-xs">
                <div>
                  <span className="text-slate-400 block mb-1">
                    {dict.modal.clientLabel}
                  </span>
                  <span className="font-bold text-slate-800 flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-slate-400" />
                    {activeModalProject.client}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-1">
                    {dict.modal.locationLabel}
                  </span>
                  <span className="font-bold text-slate-800 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-primary-500" />
                    {activeModalProject.location}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-1">
                    {dict.modal.yearLabel}
                  </span>
                  <span className="font-bold text-slate-800 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {activeModalProject.year}
                  </span>
                </div>
              </div>

              {/* Technical Scope */}
              <div className="mb-6">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  {dict.modal.scopeTitle}
                </h4>
                <p className="text-xs md:text-sm text-slate-700 leading-relaxed bg-white border border-slate-100 p-4 rounded-xl">
                  {activeModalProject.scopeDetails}
                </p>
              </div>

              {/* Deliverables */}
              {activeModalProject.deliverables &&
                activeModalProject.deliverables.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                      {dict.modal.deliverablesTitle}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {activeModalProject.deliverables.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 text-xs text-slate-700 font-medium border border-slate-100"
                        >
                          <FileCheck className="w-4 h-4 text-primary-600 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              {/* Close Action */}
              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                  onClick={() => setActiveModalProject(null)}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition-colors duration-150 cursor-pointer"
                >
                  {dict.modal.closeBtn}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
