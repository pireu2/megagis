import type { Metadata } from "next";
import { getDictionary, i18n, type Locale } from "@/lib/i18n";
import { OG_IMAGE, SITE_URL, getOgLocale } from "@/lib/metadata";
import { FaqClient } from "@/components/faq/faq-client";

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
          "FAQ cadastru",
          "intrebari frecvente topografie",
          "PNCCF intrebari",
          "registrul spatiilor verzi intrebari",
          "gis intrebari",
          "intabulare Targoviste",
          "cadastru Dambovita",
          "dezmembrare teren",
          "trasare limite proprietate",
          "ridicare topografica autorizatie construire",
          "Megagis FAQ",
        ]
      : locale === "de"
        ? [
            "FAQ Kataster",
            "häufig gestellte Fragen Topographie",
            "PNCCF Fragen",
            "Grünflächenkataster FAQ",
            "GIS Fragen",
            "Megagis FAQ",
          ]
        : [
            "FAQ cadastre",
            "frequently asked questions topography",
            "PNCCF questions",
            "green space register FAQ",
            "GIS questions",
            "Megagis FAQ",
          ];

  return {
    title: dict.metadata.faq.title,
    description: dict.metadata.faq.description,
    keywords,
    alternates: {
      canonical: `/${locale}/faq`,
      languages: {
        "ro-RO": "/ro/faq",
        "en-US": "/en/faq",
        "de-DE": "/de/faq",
        "x-default": "/ro/faq",
      },
    },
    openGraph: {
      title: dict.metadata.faq.title,
      description: dict.metadata.faq.description,
      url: `${SITE_URL}/${locale}/faq`,
      siteName: "Megagis",
      type: "website",
      locale: getOgLocale(locale),
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.metadata.faq.title,
      description: dict.metadata.faq.description,
      images: [OG_IMAGE.url],
    },
  };
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = (
    i18n.locales.includes(lang as Locale) ? lang : i18n.defaultLocale
  ) as Locale;
  const dict = await getDictionary(locale);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: (dict.faqPage.categories || []).flatMap((category) =>
      category.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      }))
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FaqClient
        lang={locale}
        dict={dict.faqPage}
        commonDict={dict.common}
      />
    </>
  );
}
