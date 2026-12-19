import type { Metadata } from "next";
import { getDictionary, i18n, type Locale } from "@/lib/i18n";
import { OG_IMAGE, SITE_URL, getOgLocale } from "@/lib/metadata";
import { ProjectsPageClient } from "@/components/sections";

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = (
    i18n.locales.includes(lang as Locale) ? lang : i18n.defaultLocale
  ) as Locale;
  const dict = await getDictionary(locale);

  const keywords =
    locale === "ro"
      ? [
          "proiecte cadastru",
          "portofoliu Megagis",
          "lucrari PNCCF",
          "registre spatii verzi UAT",
          "topografie retele edilitare",
          "experienta nationala topografie",
        ]
      : locale === "de"
        ? [
            "Katasterprojekte",
            "Megagis Portfolio",
            "PNCCF Arbeiten",
            "Grünflächenkataster UAT",
            "Versorgungsnetz-Topographie",
            "nationale Vermessungserfahrung",
          ]
        : [
            "cadastral projects",
            "Megagis portfolio",
            "PNCCF works",
            "green space registries UAT",
            "utility network topography",
            "national surveying experience",
          ];

  return {
    title: dict.metadata.projects.title,
    description: dict.metadata.projects.description,
    keywords,
    alternates: {
      canonical: `/${locale}/proiecte`,
      languages: {
        "ro-RO": "/ro/proiecte",
        "en-US": "/en/proiecte",
        "de-DE": "/de/proiecte",
        "x-default": "/ro/proiecte",
      },
    },
    openGraph: {
      title: dict.metadata.projects.title,
      description: dict.metadata.projects.description,
      url: `${SITE_URL}/${locale}/proiecte`,
      siteName: "Megagis",
      type: "website",
      locale: getOgLocale(locale),
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.metadata.projects.title,
      description: dict.metadata.projects.description,
      images: [OG_IMAGE.url],
    },
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = (
    i18n.locales.includes(lang as Locale) ? lang : i18n.defaultLocale
  ) as Locale;
  const dict = await getDictionary(locale);

  return <ProjectsPageClient dict={dict.projectsPage} />;
}
