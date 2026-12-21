import type { Metadata } from "next";
import { getDictionary, i18n, type Locale } from "@/lib/i18n";
import { OG_IMAGE, SITE_URL, getOgLocale } from "@/lib/metadata";
import { ServicesView } from "./services-view";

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
          "servicii cadastru",
          "cadastru sistematic",
          "topografie geodezie",
          "sisteme GIS",
          "registrul spatiilor verzi",
          "consultanta tehnica urbanism",
          "masuratori topografice",
          "Megagis",
        ]
      : locale === "de"
        ? [
            "Katasterdienstleistungen",
            "systematisches Kataster",
            "Ingenieurtopographie",
            "GIS-Systeme",
            "Grünflächenkataster",
            "Stadtplanungsberatung",
            "topographische Vermessung",
            "Megagis",
          ]
        : [
            "cadastral services",
            "systematic cadastre",
            "engineering topography",
            "GIS systems",
            "green space register",
            "urban planning consulting",
            "topographical surveys",
            "Megagis",
          ];

  return {
    title: dict.metadata.services.title,
    description: dict.metadata.services.description,
    keywords,
    alternates: {
      canonical: `/${locale}/servicii`,
      languages: {
        "ro-RO": "/ro/servicii",
        "en-US": "/en/servicii",
        "de-DE": "/de/servicii",
        "x-default": "/ro/servicii",
      },
    },
    openGraph: {
      title: dict.metadata.services.title,
      description: dict.metadata.services.description,
      url: `${SITE_URL}/${locale}/servicii`,
      siteName: "Megagis",
      type: "website",
      locale: getOgLocale(locale),
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.metadata.services.title,
      description: dict.metadata.services.description,
      images: [OG_IMAGE.url],
    },
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = (
    i18n.locales.includes(lang as Locale) ? lang : i18n.defaultLocale
  ) as Locale;
  const dict = await getDictionary(locale);

  return (
    <ServicesView
      lang={locale}
      dict={dict.servicesPage}
      viewDetailsLabel={dict.servicesOverview.viewFullDetails ?? dict.common.learnMore}
    />
  );
}
