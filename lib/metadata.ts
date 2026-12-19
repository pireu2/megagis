import type { Locale } from "@/lib/i18n";

export const SITE_URL = "https://megagis.ro";

export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.jpg`,
  width: 1200,
  height: 630,
  alt: "Megagis — Topografie Digitală, Cadastru & Sisteme GIS",
};

export function getOgLocale(locale: Locale): string {
  switch (locale) {
    case "ro":
      return "ro_RO";
    case "de":
      return "de_DE";
    default:
      return "en_US";
  }
}
