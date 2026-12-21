import type { Locale } from "@/lib/i18n";

interface JsonLdProps {
  lang: Locale;
}

const jsonLdCopy: Record<
  Locale,
  {
    alternateName: string;
    description: string;
    catalogName: string;
    knowsAbout: string[];
    services: Array<{ name: string; description: string }>;
  }
> = {
  ro: {
    alternateName: "Megagis Topografie Digitală & Cadastru",
    description:
      "Servicii profesionale de cadastru, intabulare, ridicări topografice și sisteme GIS pentru sectorul privat și instituții publice din România.",
    catalogName: "Servicii Megagis",
    knowsAbout: [
      "Cadastru și Intabulare",
      "Dezmembrări și Alipiri Terenuri",
      "Topografie Inginerească",
      "Trasări Limite Proprietate",
      "Cadastru Sistematic (PNCCF)",
      "Registrul Spațiilor Verzi (RSV)",
      "Sisteme GIS și WebGIS",
      "Măsurători GNSS RTK",
    ],
    services: [
      {
        name: "Cadastru Sistematic (PNCCF)",
        description:
          "Înregistrare sistematică a imobilelor în Sistemul Integrat de Cadastru și Carte Funciară.",
      },
      {
        name: "Topografie Inginerească și Geodezie",
        description:
          "Măsurători topografice de înaltă precizie, trasări și modelare 3D a terenului.",
      },
      {
        name: "GIS și Cartografie Digitală",
        description:
          "Dezvoltare sisteme informatice geografice, baze de date spațiale și hărți digitale.",
      },
      {
        name: "Registrul Spațiilor Verzi (RSV)",
        description:
          "Inventarierea și cartografierea spațiilor verzi pentru autorități publice locale.",
      },
      {
        name: "Consultanță Tehnică și Urbanism",
        description:
          "Consultanță de specialitate pentru documentații PUG, PUZ, PUD și avizări cadastrale.",
      },
    ],
  },
  en: {
    alternateName: "Megagis Digital Topography & GIS",
    description:
      "Professional cadastral, land registration, topographical surveying, and GIS services for the private sector and public institutions in Romania.",
    catalogName: "Megagis Services",
    knowsAbout: [
      "Cadastre and Land Registration",
      "Land Subdivision and Parcel Merging",
      "Engineering Topography",
      "Boundary Staking",
      "Systematic Cadastre (PNCCF)",
      "Green Space Register (RSV)",
      "GIS and WebGIS Systems",
      "GNSS RTK Surveying",
    ],
    services: [
      {
        name: "Systematic Cadastre (PNCCF)",
        description:
          "Systematic property registration in the Integrated Cadastre and Land Registry System.",
      },
      {
        name: "Engineering Topography & Geodesy",
        description:
          "High-precision topographical surveys, stakeouts, and 3D terrain modeling.",
      },
      {
        name: "GIS & Digital Cartography",
        description:
          "Development of geographic information systems, spatial databases, and digital maps.",
      },
      {
        name: "Green Space Register (RSV)",
        description:
          "Inventory and mapping of green spaces for local public authorities.",
      },
      {
        name: "Technical Consulting & Urban Planning",
        description:
          "Specialized consulting for PUG, PUZ, PUD documentation and cadastral approvals.",
      },
    ],
  },
  de: {
    alternateName: "Megagis Digitale Topographie & Kataster",
    description:
      "Professionelle Dienstleistungen für Kataster, Grundbucheintragung, topographische Vermessung und GIS-Systeme für den Privatsektor und öffentliche Institutionen in Rumänien.",
    catalogName: "Megagis Dienstleistungen",
    knowsAbout: [
      "Kataster und Grundbucheintragung",
      "Grundstücksteilung und -vereinigung",
      "Ingenieurtopographie",
      "Grenzabsteckung",
      "Systematisches Kataster (PNCCF)",
      "Grünflächenkataster (RSV)",
      "GIS- und WebGIS-Systeme",
      "GNSS-RTK-Vermessung",
    ],
    services: [
      {
        name: "Systematisches Kataster (PNCCF)",
        description:
          "Systematische Immobilienregistrierung im Integrierten Kataster- und Grundbuchsystem.",
      },
      {
        name: "Ingenieurtopographie & Geodäsie",
        description:
          "Hochpräzise topographische Vermessungen, Absteckungen und 3D-Geländemodellierung.",
      },
      {
        name: "GIS & Digitale Kartographie",
        description:
          "Entwicklung geographischer Informationssysteme, Geodatenbanken und digitaler Karten.",
      },
      {
        name: "Grünflächenkataster (RSV)",
        description:
          "Inventarisierung und Kartierung von Grünflächen für kommunale Behörden.",
      },
      {
        name: "Technische Beratung & Stadtplanung",
        description:
          "Fachberatung für PUG-, PUZ-, PUD-Dokumentationen und Katastergenehmigungen.",
      },
    ],
  },
};

export function JsonLd({ lang }: JsonLdProps) {
  const copy = jsonLdCopy[lang] ?? jsonLdCopy.ro;

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService", "LocalBusiness"],
    "@id": "https://megagis.ro/#organization",
    name: "MEGAGIS S.R.L.",
    alternateName: copy.alternateName,
    url: "https://megagis.ro",
    sameAs: ["https://www.facebook.com/megagis/?locale=ro_RO"],
    logo: {
      "@type": "ImageObject",
      url: "https://megagis.ro/logo.png",
    },
    image: "https://megagis.ro/og-image.jpg",
    description: copy.description,
    telephone: "+40727323869",
    email: "office@megagis.ro",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Str. Răsăritului nr. 6",
      addressLocality: "Târgoviște",
      addressRegion: "Dâmbovița",
      postalCode: "130050",
      addressCountry: "RO",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 44.92543,
      longitude: 25.45666,
    },
    priceRange: "$$",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    areaServed: [
      {
        "@type": "City",
        name: "Târgoviște",
      },
      {
        "@type": "AdministrativeArea",
        name: "Dâmbovița",
      },
      {
        "@type": "Country",
        name: "Romania",
      },
    ],
    knowsAbout: copy.knowsAbout,
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "ANCPI Class I Authorization",
      name: "Autorizație ANCPI Clasa I — RO-B-J 2489/2022",
      recognizedBy: {
        "@type": "GovernmentOrganization",
        name: "ANCPI — Agenția Națională de Cadastru și Publicitate Imobiliară",
      },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: copy.catalogName,
      itemListElement: copy.services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
        },
      })),
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://megagis.ro/#website",
    url: "https://megagis.ro",
    name: "Megagis",
    publisher: {
      "@id": "https://megagis.ro/#organization",
    },
    inLanguage: ["ro-RO", "en-US", "de-DE"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
    </>
  );
}
