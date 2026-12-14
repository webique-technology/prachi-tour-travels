import { notFound } from "next/navigation";
import { PopularCityRoute } from "@/lib/cityRouteData";
import { RouteDetailedPageTemplate } from "@/components/sections/RouteDetailedPageTemplate";

const SITE_URL = "https://nashikmumbaicabs.com";
const SITE_NAME = "Nashik Mumbai Pune Shirdi Chh. Sambhajinagar Cabs";
const DEFAULT_ROUTE_IMG = "/images/nashik-city.jpg";
const SUPPORTED_LOCALES = ["en", "hi", "mr"];

// Safely extract localized string/array from `{ en, hi, mr }` or legacy plain values
function getLoc(value, locale = "en") {
  if (value == null) return "";
  if (typeof value === "string" || Array.isArray(value)) return value;
  if (typeof value === "object") {
    return value[locale] ?? value.en ?? Object.values(value)[0] ?? "";
  }
  return String(value);
}

// Extract distance & travel time from quickRouteOverview in the active locale
function getRouteHighlights(routeData, locale = "en") {
  const overview = routeData?.quickRouteOverview || [];

  const distanceItem = overview.find((item) => {
    const labelEn = getLoc(item.RouteDetail, "en").toLowerCase();
    return labelEn.includes("distance");
  });

  const timeItem = overview.find((item) => {
    const labelEn = getLoc(item.RouteDetail, "en").toLowerCase();
    return labelEn.includes("time");
  });

  return {
    distance: getLoc(distanceItem?.routeInformation, locale),
    duration: getLoc(timeItem?.routeInformation, locale),
  };
}

export function generateStaticParams() {
  return (PopularCityRoute || [])
    .filter((route) => Boolean(route?.slug))
    .map((route) => ({
      slug: route.slug,
    }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const locale = SUPPORTED_LOCALES.includes(resolvedParams?.locale)
    ? resolvedParams.locale
    : "en";

  const routeData = (PopularCityRoute || []).find((item) => item.slug === slug);

  if (!routeData) {
    return {
      title: `Route Not Found | ${SITE_NAME}`,
      robots: { index: false, follow: false },
    };
  }

  const routeName = getLoc(routeData.name, locale);
  const routeNameEn = getLoc(routeData.name, "en");
  const categoryName = getLoc(routeData.category, locale);
  const { distance, duration } = getRouteHighlights(routeData, locale);

  const localePrefix = resolvedParams?.locale ? `/${locale}` : "";
  const canonicalUrl = `${SITE_URL}${localePrefix}/route/${routeData.slug}`;
  const ogImageUrl = `${SITE_URL}${routeData.routeImg || DEFAULT_ROUTE_IMG}`;

  const descValue = getLoc(routeData.description, locale);
  const baseDesc = Array.isArray(descValue) ? descValue[0] : descValue || "";

  // Localized SEO Title & Meta Description
  const seoCopy = {
    en: {
      title: `${routeName} Cab & Taxi Service | One-Way & Round Trip`,
      desc: distance
        ? `Book ${routeName} cab (${distance}${
            duration ? `, ${duration}` : ""
          }). Clean AC sedans, SUVs & Tempo Travellers with experienced drivers and 24/7 doorstep pickup.`
        : baseDesc.slice(0, 160),
      ogLocale: "en_IN",
    },
    hi: {
      title: `${routeName} कैब और टैक्सी सेवा | वन-वे और राउंड ट्रिप`,
      desc: distance
        ? `${routeName} कैब बुक करें (${distance}${
            duration ? `, ${duration}` : ""
          })। अनुभवी ड्राइवरों और 24/7 डोरस्टेप पिकअप के साथ स्वच्छ एसी सेडान, एसयूवी और टेम्पो ट्रैवलर।`
        : baseDesc.slice(0, 160),
      ogLocale: "hi_IN",
    },
    mr: {
      title: `${routeName} कॅब आणि टॅक्सी सेवा | वन-वे आणि राउंड ट्रिप`,
      desc: distance
        ? `${routeName} कॅब बुक करा (${distance}${
            duration ? `, ${duration}` : ""
          }). अनुभवी चालक आणि २४/७ डोअरस्टेप पिकअपसह स्वच्छ एसी सेडान, एसयूव्ही आणि टेम्पो ट्रॅव्हलर.`
        : baseDesc.slice(0, 160),
      ogLocale: "mr_IN",
    },
  };

  const activeSeo = seoCopy[locale] || seoCopy.en;
  const [origin = "", destination = ""] = routeNameEn.split(/\s+to\s+/i);

  return {
    title: activeSeo.title,
    description: activeSeo.desc,
    keywords: [
      `${routeName} cab`,
      `${routeName} taxi`,
      `${routeNameEn} cab`,
      `${routeNameEn} taxi fare`,
      origin && destination ? `${origin} to ${destination} one way cab` : "",
      categoryName || "Outstation Cab Service Maharashtra",
    ].filter(Boolean),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: activeSeo.title,
      description: activeSeo.desc,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: activeSeo.ogLocale,
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${routeName} Cab Service`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: activeSeo.title,
      description: activeSeo.desc,
      images: [ogImageUrl],
    },
  };
}

export default async function RouteDetailPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const locale = SUPPORTED_LOCALES.includes(resolvedParams?.locale)
    ? resolvedParams.locale
    : "en";

  const routeData = (PopularCityRoute || []).find((item) => item.slug === slug);

  if (!routeData) {
    notFound();
  }

  const routeName = getLoc(routeData.name, locale);
  const routeNameEn = getLoc(routeData.name, "en");
  const categoryName = getLoc(routeData.category, locale);
  const descValue = getLoc(routeData.description, locale);
  const firstDesc = Array.isArray(descValue) ? descValue[0] : descValue;

  const localePrefix = resolvedParams?.locale ? `/${locale}` : "";
  const canonicalUrl = `${SITE_URL}${localePrefix}/route/${routeData.slug}`;
  const [origin = "Nashik", destination = "Maharashtra"] =
    routeNameEn.split(/\s+to\s+/i);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: locale === "hi" ? "होम" : locale === "mr" ? "मुख्यपृष्ठ" : "Home",
            item: `${SITE_URL}${localePrefix}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: categoryName || "Routes",
            item: `${SITE_URL}${localePrefix}/cabs`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: routeName,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "TaxiService",
        name: `${routeName} Cab Service`,
        description: firstDesc,
        url: canonicalUrl,
        image: `${SITE_URL}${routeData.routeImg || DEFAULT_ROUTE_IMG}`,
        provider: {
          "@type": "LocalBusiness",
          name: SITE_NAME,
          url: SITE_URL,
          areaServed: [origin.trim(), destination.trim(), "Maharashtra"],
        },
        areaServed: [
          { "@type": "City", name: origin.trim() },
          { "@type": "City", name: destination.trim() },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <RouteDetailedPageTemplate dataObject={routeData} locale={locale} />
    </>
  );
}