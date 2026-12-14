"use client";
import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { BookingForm } from "./CommonSec";
import { Col, Row, Table, Badge } from "react-bootstrap";
import { LinkPillBtn } from "../ui/Buttons";
import {
  PhoneCall,
  MapPin,
  Navigation,
  ArrowRight,
  Clock,
  AlertCircle,
  ShieldCheck,
  Compass,
} from "lucide-react";

const UI_LABELS = {
  en: {
    quickOverviewHeading: "Quick Route Overview",
    colRouteDetail: "Route Detail",
    colInformation: "Information",
    byRoadHeading: "By Road Route Options",
    defaultPrimaryRoute: "Primary Direct Route",
    defaultAltRoute: "Scenic Alternative Route",
    fastestBadge: "Fastest Route",
    altBadge: "Alternative Route",
    sightseeingHeading: "Popular En-Route Sightseeing Stops",
    guidelinesHeading: "Travel & Darshan Guidelines",
    templeTimingsTitle: "Temple Timings",
    peakDayTitle: "Peak-Day Traffic & Parking Advisory",
    entryRulesTitle: "Temple Entry Rules",
    callUs: "Call Us",
    contactUs: "Contact Us",
    whatsappGreeting: (route) =>
      `Hello! I want to book a cab for ${route || "my trip"}.`,
  },
  hi: {
    quickOverviewHeading: "त्वरित मार्ग अवलोकन",
    colRouteDetail: "मार्ग विवरण",
    colInformation: "जानकारी",
    byRoadHeading: "सड़क मार्ग विकल्प",
    defaultPrimaryRoute: "मुख्य सीधा मार्ग",
    defaultAltRoute: "मनोरम वैकल्पिक मार्ग",
    fastestBadge: "सबसे तेज़ मार्ग",
    altBadge: "वैकल्पिक मार्ग",
    sightseeingHeading: "रास्ते के लोकप्रिय दर्शनीय स्थल",
    guidelinesHeading: "यात्रा और दर्शन दिशानिर्देश",
    templeTimingsTitle: "मंदिर का समय",
    peakDayTitle: "व्यस्त दिन ट्रैफिक और पार्किंग सलाह",
    entryRulesTitle: "मंदिर प्रवेश नियम",
    callUs: "कॉल करें",
    contactUs: "संपर्क करें",
    whatsappGreeting: (route) =>
      `नमस्ते! मुझे ${route || "अपनी यात्रा"} के लिए कैब बुक करनी है।`,
  },
  mr: {
    quickOverviewHeading: "द्रुत मार्ग आढावा",
    colRouteDetail: "मार्गाचा तपशील",
    colInformation: "माहिती",
    byRoadHeading: "रस्ते मार्गाचे पर्याय",
    defaultPrimaryRoute: "प्रमुख थेट मार्ग",
    defaultAltRoute: "निसर्गरम्य पर्यायी मार्ग",
    fastestBadge: "सर्वात वेगवान मार्ग",
    altBadge: "पर्यायी मार्ग",
    sightseeingHeading: "मार्गावरील लोकप्रिय पर्यटन स्थळे",
    guidelinesHeading: "प्रवास आणि दर्शन मार्गदर्शक सूचना",
    templeTimingsTitle: "मंदिराची वेळ",
    peakDayTitle: "गर्दीच्या दिवशी वाहतूक आणि पार्किंग सूचना",
    entryRulesTitle: "मंदिर प्रवेश नियम",
    callUs: "कॉल करा",
    contactUs: "संपर्क करा",
    whatsappGreeting: (route) =>
      `नमस्कार! मला ${route || "माझ्या प्रवासा"}साठी कॅब बुक करायची आहे.`,
  },
};

function getLoc(value, locale = "en") {
  if (value == null) return "";
  if (typeof value === "string" || Array.isArray(value)) return value;
  if (typeof value === "object") {
    return value[locale] ?? value.en ?? Object.values(value)[0] ?? "";
  }
  return String(value);
}

export const RouteDetailedPageTemplate = ({ dataObject }) => {
  const { lang } = useLanguage();
  const activeLocale = UI_LABELS[lang] ? lang : "en";
  const t = UI_LABELS[activeLocale];

  const data = dataObject || {};
  const pageTitle = getLoc(data.name || data.title, activeLocale);
  const heroImage = data.routeImg || data.image;

  const localizedDesc = getLoc(data.description, activeLocale);
  const localizedIntro = getLoc(data.intro || data.introTemplate, activeLocale);
  const localizedFleetDesc = getLoc(data.fleetDescription, activeLocale);

  const roadRoutes = [
    data.detailedRoadRoute_1 || data.deatiledRoadRoute_1,
    data.detailedRoadRoute_2 || data.deatiledRoadRoute_2,
  ].filter(Boolean);

  const rawStops =
    data.enRouteSightseeingStops || data.inRouteSightseeningStop || [];
  const localizedStops = getLoc(rawStops, activeLocale);
  const sightseeingStops = Array.isArray(localizedStops) ? localizedStops : [];

  const templeTimings = getLoc(data?.guidelines?.templeTimings, activeLocale);
  const peakDay = getLoc(data?.guidelines?.peakDay, activeLocale);
  const entryRules = getLoc(data?.guidelines?.entryRules, activeLocale);
  const hasGuidelines = Boolean(
    templeTimings?.trim() || peakDay?.trim() || entryRules?.trim()
  );

  return (
    <main className="py-4 py-sm-5 bg-white text-dark">
      <div className="container">
        <Row className="g-4 justify-content-center">
          {/* Main Layout Content Column */}
          <Col lg={7}>
            <article className="data-details-page px-2">
              {/* 1. Dynamic Header Image Banner */}
              {heroImage && (
                <div className="w-100 overflow-hidden rounded-3 shadow-sm mb-4 detail-banner-wrap">
                  <img
                    src={heroImage}
                    alt={pageTitle}
                    className="img-fluid w-100 rounded-3 detail-banner-img"
                  />
                </div>
              )}

              {/* 2. Primary Hero Header */}
              <header className="mb-4">
                {pageTitle && (
                  <h1 className="detail-h1 fw-bold text-dark mb-3">
                    {pageTitle}
                  </h1>
                )}

                <div className="text-secondary lh-base fs-6">
                  {Array.isArray(localizedDesc) ? (
                    localizedDesc.map((para, idx) => (
                      <p key={idx} className="mb-3">
                        {para}
                      </p>
                    ))
                  ) : localizedDesc ? (
                    <p className="mb-3">{localizedDesc}</p>
                  ) : (
                    localizedIntro && <p className="mb-3">{localizedIntro}</p>
                  )}

                  {localizedFleetDesc && (
                    <p className="mb-0">{localizedFleetDesc}</p>
                  )}
                </div>
              </header>

              {/* 3. Quick Route Overview Table */}
              {data.quickRouteOverview &&
                data.quickRouteOverview.length > 0 && (
                  <section className="mb-4 pt-3 border-top">
                    <h2 className="h4 fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                      <Compass size={22} className="text-warning" />
                      {t.quickOverviewHeading}
                    </h2>
                    <div className="table-responsive rounded-3 border shadow-sm">
                      <Table hover className="mb-0 align-middle">
                        <thead className="table-light">
                          <tr>
                            <th className="py-3 px-3 text-dark fw-semibold route-table-col">
                              {t.colRouteDetail}
                            </th>
                            <th className="py-3 px-3 text-dark fw-semibold">
                              {t.colInformation}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {data.quickRouteOverview.map((item, idx) => (
                            <tr key={idx}>
                              <td className="py-2 px-3 fw-semibold text-dark bg-light-subtle">
                                {getLoc(item.RouteDetail, activeLocale)}
                              </td>
                              <td className="py-2 px-3 text-secondary">
                                {getLoc(item.routeInformation, activeLocale)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    </div>
                  </section>
                )}

              {/* 4. Detailed Road Route Options (Route 1 & Route 2) */}
              {roadRoutes.length > 0 && (
                <section className="mb-4 pt-3 border-top">
                  <h2 className="h4 fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                    <Navigation size={22} className="text-warning" />
                    {t.byRoadHeading}
                  </h2>

                  <div className="d-flex flex-column gap-3">
                    {roadRoutes.map((route, rIdx) => {
                      const routeTitle = getLoc(route.routeTitle, activeLocale);
                      const rawMap = getLoc(route.routeMap, activeLocale);
                      const stopsList = Array.isArray(rawMap) ? rawMap : [];
                      const noteTitle = getLoc(
                        route?.roadRouteNote?.rdnTitle,
                        activeLocale
                      );
                      const noteDesc = getLoc(
                        route?.roadRouteNote?.rdnDescription,
                        activeLocale
                      );

                      return (
                        <div
                          key={rIdx}
                          className="p-3 p-sm-4 bg-light rounded-3 border shadow-sm"
                        >
                          <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                            <h3 className="h5 fw-bold text-dark mb-0">
                              {routeTitle ||
                                (rIdx === 0
                                  ? t.defaultPrimaryRoute
                                  : t.defaultAltRoute)}
                            </h3>
                            <Badge
                              bg={rIdx === 0 ? "warning" : "secondary"}
                              text={rIdx === 0 ? "dark" : "light"}
                            >
                              {rIdx === 0 ? t.fastestBadge : t.altBadge}
                            </Badge>
                          </div>

                          {stopsList.length > 0 && (
                            <div className="d-flex flex-wrap align-items-center gap-2 mb-3 p-3 bg-white rounded-2 border">
                              {stopsList.map((stop, sIdx) => (
                                <React.Fragment key={sIdx}>
                                  <span className="badge bg-light text-dark border fw-medium px-2 py-2 text-wrap text-start">
                                    {stop}
                                  </span>
                                  {sIdx < stopsList.length - 1 && (
                                    <ArrowRight
                                      size={16}
                                      className="text-warning flex-shrink-0"
                                    />
                                  )}
                                </React.Fragment>
                              ))}
                            </div>
                          )}

                          {(noteTitle || noteDesc) && (
                            <div className="p-3 bg-white rounded-2 border-start border-warning border-4">
                              {noteTitle && (
                                <p className="fw-bold text-dark small mb-1">
                                  {noteTitle}
                                </p>
                              )}
                              {noteDesc && (
                                <p className="text-secondary small mb-0 lh-base">
                                  {noteDesc}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* 5. En-Route Sightseeing Stops */}
              {sightseeingStops.length > 0 && (
                <section className="mb-4 pt-3 border-top">
                  <h2 className="h4 fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                    <MapPin size={22} className="text-warning" />
                    {t.sightseeingHeading}
                  </h2>

                  <div className="row g-3">
                    {sightseeingStops.map((stop, idx) => {
                      const stopText = String(stop);
                      const [spotTitle, ...spotDescParts] = stopText.split(":");
                      const spotDesc = spotDescParts.join(":").trim();

                      return (
                        <div key={idx} className="col-12 col-md-6">
                          <div className="p-3 bg-light rounded-3 border h-100 shadow-sm">
                            <div className="d-flex align-items-start gap-2">
                              <span className="text-success fw-bold mt-1">
                                ✓
                              </span>
                              <div>
                                {spotDesc ? (
                                  <>
                                    <h3 className="h6 fw-bold text-dark mb-1">
                                      {spotTitle}
                                    </h3>
                                    <p className="text-secondary small mb-0 lh-base">
                                      {spotDesc}
                                    </p>
                                  </>
                                ) : (
                                  <p className="text-secondary small fw-medium mb-0">
                                    {stopText}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* 6. Visitor & Temple Guidelines */}
              {hasGuidelines && (
                <section className="mb-4 pt-3 border-top">
                  <h2 className="h4 fw-bold text-dark mb-3">
                    {t.guidelinesHeading}
                  </h2>

                  <div className="d-flex flex-column gap-3">
                    {templeTimings?.trim() && (
                      <div className="p-3 bg-light rounded-3 border-start border-success border-4 d-flex gap-3 align-items-start">
                        <Clock
                          size={20}
                          className="text-success flex-shrink-0 mt-1"
                        />
                        <div>
                          <h3 className="h6 fw-bold text-dark mb-1">
                            {t.templeTimingsTitle}
                          </h3>
                          <p className="text-secondary small mb-0">
                            {templeTimings}
                          </p>
                        </div>
                      </div>
                    )}

                    {peakDay?.trim() && (
                      <div className="p-3 bg-light rounded-3 border-start border-warning border-4 d-flex gap-3 align-items-start">
                        <AlertCircle
                          size={20}
                          className="text-warning flex-shrink-0 mt-1"
                        />
                        <div>
                          <h3 className="h6 fw-bold text-dark mb-1">
                            {t.peakDayTitle}
                          </h3>
                          <p className="text-secondary small mb-0 lh-base">
                            {peakDay}
                          </p>
                        </div>
                      </div>
                    )}

                    {entryRules?.trim() && (
                      <div className="p-3 bg-light rounded-3 border-start border-danger border-4 d-flex gap-3 align-items-start">
                        <ShieldCheck
                          size={20}
                          className="text-danger flex-shrink-0 mt-1"
                        />
                        <div>
                          <h3 className="h6 fw-bold text-dark mb-1">
                            {t.entryRulesTitle}
                          </h3>
                          <p className="text-secondary small mb-0 lh-base">
                            {entryRules}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* 7. Dynamic Content Blocks (Preserved for other pages) */}
              {data.contentBlocks &&
                data.contentBlocks.map((block, index) => {
                  const blockHeading = getLoc(block.heading, activeLocale);
                  const blockContent = getLoc(block.content, activeLocale);

                  if (block.type === "text") {
                    return (
                      <section key={index} className="mb-4 pt-3 border-top">
                        {blockHeading && (
                          <h2 className="h3 fw-bold text-dark mb-3">
                            {blockHeading}
                          </h2>
                        )}
                        <p className="text-secondary lh-base fs-6">
                          {blockContent}
                        </p>
                      </section>
                    );
                  }

                  if (block.type === "callout") {
                    return (
                      <section
                        key={index}
                        className="mb-4 p-4 bg-light rounded-3 border-start border-warning border-4 shadow-sm"
                      >
                        {blockHeading && (
                          <h2 className="h4 fw-bold text-dark mb-2">
                            📍 {blockHeading}
                          </h2>
                        )}
                        <p className="text-secondary lh-base mb-0">
                          {blockContent}
                        </p>
                      </section>
                    );
                  }

                  if (block.type === "list") {
                    const blockIntro = getLoc(block.intro, activeLocale);
                    const rawItems = getLoc(block.items, activeLocale);
                    const blockItems = Array.isArray(rawItems) ? rawItems : [];
                    const blockClosing = getLoc(block.closing, activeLocale);

                    return (
                      <section key={index} className="mb-4 pt-3 border-top">
                        {blockHeading && (
                          <h2 className="h3 fw-bold text-dark mb-3">
                            {blockHeading}
                          </h2>
                        )}
                        {blockIntro && (
                          <p className="text-secondary fw-medium mb-3">
                            {blockIntro}
                          </p>
                        )}

                        <div className="row g-2 mb-3">
                          {blockItems.map((item, listIdx) => (
                            <div key={listIdx} className="col-12 col-md-6">
                              <div className="d-flex align-items-start p-2 bg-light rounded border border-light-subtle h-100">
                                <span className="text-success fw-bold me-2 px-1">
                                  ✓
                                </span>
                                <span className="text-secondary small fw-medium">
                                  {item}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>

                        {blockClosing && (
                          <p className="text-secondary lh-base mt-2">
                            {blockClosing}
                          </p>
                        )}
                      </section>
                    );
                  }

                  return null;
                })}

              {/* 8. Bottom Custom Promotion Banner */}
              {data.longDistance &&
                (() => {
                  const ldHeading = getLoc(
                    data.longDistance.heading,
                    activeLocale
                  );
                  const ldContent = getLoc(
                    data.longDistance.content,
                    activeLocale
                  );
                  const ldClosing = getLoc(
                    data.longDistance.closing,
                    activeLocale
                  );

                  return (
                    <section className="p-4 bg-dark text-white rounded-3 mt-4">
                      <h3 className="h4 fw-bold mb-3 text-warning">
                        {ldHeading}
                      </h3>

                      {Array.isArray(ldContent) ? (
                        ldContent.map((value, i) => (
                          <p
                            key={i}
                            className="text-light fs-6 mb-3 opacity-75 lh-base"
                          >
                            {value}
                          </p>
                        ))
                      ) : (
                        <p className="text-light fs-6 mb-4 opacity-75 lh-base">
                          {ldContent}
                        </p>
                      )}

                      {ldClosing && (
                        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 pt-3 border-top border-secondary">
                          <span className="fw-bold text-uppercase text-warning small mb-2 mb-sm-0">
                            {ldClosing}
                          </span>
                        </div>
                      )}
                    </section>
                  );
                })()}
            </article>
          </Col>

          {/* Sidebar Area with Booking Form */}
          <Col lg={5}>
            <div className="position-sticky" style={{ top: "80px" }}>
              <BookingForm
                btnClass="btn-square-primary"
                pageTitle={pageTitle}
              />

              <Row className="g-3 mt-2">
                <Col xs={6}>
                  <LinkPillBtn
                    href={"tel:+919225899899"}
                    icon={<PhoneCall size={18} />}
                    btnText={t.callUs}
                    varaint="pill-btn primary rounded-2 text-center w-100 d-block"
                  />
                </Col>
                <Col xs={6}>
                  <LinkPillBtn
                    href={`https://wa.me/919225899899?text=${encodeURIComponent(
                      t.whatsappGreeting(pageTitle)
                    )}`}
                    target="_blank"
                    btnText={t.contactUs}
                    img={"/images/whatsapp.svg"}
                    varaint="pill-btn pill-btn-whatsapp gap-2 rounded-2 text-center w-100 d-block"
                  />
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </div>
    </main>
  );
};