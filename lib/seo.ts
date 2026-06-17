import type { Metadata } from "next";

const SITE = {
  name: "Barbería Tunja Prime",
  description:
    "Barbería premium en Tunja, Boyacá. Reserva online tu corte de cabello, fade o barba. Atención profesional con los mejores barberos.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://barberiatunjaprime.com",
  address: {
    street: "Centro Histórico",
    city: "Tunja",
    region: "Boyacá",
    country: "CO",
    postalCode: "150001",
  },
  phone: "+57 300 111 2233",
  email: process.env.ADMIN_EMAIL || "info@barberiatunjaprime.com",
  priceRange: "$$",
};

/**
 * Genera los metadatos base para SEO. Usar en layouts y páginas.
 */
export function getBaseMetadata(overrides?: Partial<Metadata>): Metadata {
  return {
    title: {
      default: `${SITE.name} | Barbería Premium en Tunja, Boyacá`,
      template: `%s | ${SITE.name}`,
    },
    description: SITE.description,
    keywords: [
      "Barbería en Tunja",
      "Barbería premium Tunja",
      "Corte de cabello Tunja",
      "Fade Tunja",
      "Perfilado de barba Tunja",
      "Barbería cerca de mi",
      "Barberías Boyacá",
      "Reservar cita barbería online",
    ],
    authors: [{ name: SITE.name }],
    creator: SITE.name,
    openGraph: {
      type: "website",
      locale: "es_CO",
      url: SITE.url,
      siteName: SITE.name,
      title: `${SITE.name} | Barbería Premium en Tunja`,
      description: SITE.description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${SITE.name} | Barbería Premium en Tunja`,
      description: SITE.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    ...overrides,
  };
}

/**
 * JSON-LD Schema.org para negocio local (HairSalon).
 * Incluir en el <head> de la landing page para SEO local en Google.
 */
export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    telephone: SITE.phone,
    email: SITE.email,
    priceRange: SITE.priceRange,
    currenciesAccepted: "COP",
    paymentAccepted: "Cash, Credit Card",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "5.5353",
      longitude: "-73.3678",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "10:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "09:00",
        closes: "16:00",
      },
    ],
    hasMap: `https://maps.google.com/?q=${encodeURIComponent("Tunja, Boyacá, Colombia")}`,
    sameAs: [],
  };
}
