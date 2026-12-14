"use client";
import React, { useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { PopularCityRoute } from "@/lib/cityRouteData";
import "../../styles/CommonSec.scss";
import "../../styles/main.scss";

const FOOTER_TEXT = {
  en: {
    headingStart: "POPULAR CITY",
    headingHighlight: "SERVICES",
    subtitle:
      "Discover Reliable Cab / Taxi Rental Services in Top Cities with Nashik Mumbai Pune Shirdi Chh. Sambhajinagar Cabs / Taxi. Click Below to Explore Availability!",
    categories: [
      { key: "Nashik Routes", label: "Nashik Routes" },
      { key: "Mumbai Routes", label: "Mumbai Routes" },
      { key: "Pune Routes", label: "Pune Routes" },
      { key: "Shirdi Routes", label: "Shirdi Routes" },
      { key: "Chh. Sambhajinagar Routes", label: "Chh. Sambhajinagar Routes" },
    ],
  },
  hi: {
    headingStart: "लोकप्रिय शहर",
    headingHighlight: "सेवाएं",
    subtitle:
      "नासिक, मुंबई, पुणे, शिरडी और छ. संभाजीनगर में विश्वसनीय कैब / टैक्सी रेंटल सेवाओं की खोज करें। उपलब्धता देखने के लिए नीचे क्लिक करें!",
    categories: [
      { key: "Nashik Routes", label: "नासिक रूट्स" },
      { key: "Mumbai Routes", label: "मुंबई रूट्स" },
      { key: "Pune Routes", label: "पुणे रूट्स" },
      { key: "Shirdi Routes", label: "शिरडी रूट्स" },
      { key: "Chh. Sambhajinagar Routes", label: "छ. संभाजीनगर रूट्स" },
    ],
  },
  mr: {
    headingStart: "लोकप्रिय शहर",
    headingHighlight: "सेवा",
    subtitle:
      "नाशिक, मुंबई, पुणे, शिर्डी आणि छ. संभाजीनगर मधील विश्वासार्ह कॅब / टॅक्सी रेंटल सेवा पहा. उपलब्धता तपासण्यासाठी खाली क्लिक करा!",
    categories: [
      { key: "Nashik Routes", label: "नाशिक मार्ग" },
      { key: "Mumbai Routes", label: "मुंबई मार्ग" },
      { key: "Pune Routes", label: "पुणे मार्ग" },
      { key: "Shirdi Routes", label: "शिर्डी मार्ग" },
      { key: "Chh. Sambhajinagar Routes", label: "छ. संभाजीनगर मार्ग" },
    ],
  },
};

function getLoc(value, locale = "en") {
  if (value == null) return "";
  if (typeof value === "string") return value;
  if (typeof value === "object") {
    return value[locale] ?? value.en ?? Object.values(value)[0] ?? "";
  }
  return String(value);
}

export const DynamicFooterLinks = () => {
  const pathname = usePathname();
  const { lang } = useLanguage();

  const activeLocale = FOOTER_TEXT[lang] ? lang : "en";
  const t = FOOTER_TEXT[activeLocale];

  // Hide background light modifier on specific sub-routes
  const hideBgLight = pathname === "/cabs" || pathname === "/bus";

  // Group all routes from PopularCityRoute by category in exact column order
  const groupedRouteSections = useMemo(() => {
    return t.categories
      .map((cat, idx) => {
        const normalizedCategory = cat.key.trim().toLowerCase();

        const matchedRoutes = (PopularCityRoute || [])
          .filter(
            (route) =>
              getLoc(route.category, "en").trim().toLowerCase() ===
              normalizedCategory
          )
          .map((route) => {
            const href = `/route/${route.slug}`;
            return {
              id: route.id,
              name: getLoc(route.name, activeLocale),
              href,
              isActive: pathname === href,
            };
          });

        return {
          id: `cat-${idx + 1}`,
          title: cat.label,
          links: matchedRoutes,
        };
      })
      .filter((section) => section.links.length > 0);
  }, [pathname, activeLocale, t.categories]);

  return (
    <section className={`section-padding ${hideBgLight ? "" : "bg-light"}`}>
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-4 mb-md-5">
          <h2 className="section-title text-dark">
            {t.headingStart}{" "}
            <span className="title-highlight text-warning">
              {t.headingHighlight}
            </span>
          </h2>
          <p className="text-muted">{t.subtitle}</p>
        </div>

        {/* 5-Column Links Grid */}
        <div className="route-links">
          {groupedRouteSections.map((section) => (
            <div key={section.id} className="route-links-col">
              {/* Column Heading */}
              <h3 className="fs-6 fw-bold text-uppercase mb-3 text-dark route-col-heading">
                {section.title}
              </h3>

              {/* Links List */}
              <ul className="list-unstyled d-flex flex-column gap-2 m-0 p-0">
                {section.links.map((link) => (
                  <li
                    key={link.id}
                    className="d-flex align-items-start gap-2 route-link-item"
                  >
                    <img
                      src="/images/hand-right.png"
                      className="icon route-pointer-icon mt-1 flex-shrink-0"
                      alt="pointer icon"
                    />
                    <Link
                      href={link.href}
                      className={`text-decoration-none link-text route-footer-link ${
                        link.isActive
                          ? "text-warning fw-semibold opacity-100"
                          : "text-dark opacity-75"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const RoutePillGrid = () => {
  const { t, pick } = useLanguage();

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center fw-bold mb-4">
          {t("footerLinksSec.pillGridHeading")}{" "}
          <span className="text-warning">
            {t("footerLinksSec.pillGridHighlight")}
          </span>
        </h2>
        <Row className="row g-2">
          {routePillGridData.map((route, catIdx) => (
            <Col xs={6} sm={4} md={3} lg={2} key={catIdx}>
              <Link
                href={route.href}
                className="btn btn-outline-secondary btn-sm w-100 py-2 text-truncate rounded-3 bg-white border-0 shadow-sm text-dark hover-shadow"
                style={{ fontSize: "10px", fontWeight: "500" }}
              >
                {pick(route.name)}
              </Link>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  );
};