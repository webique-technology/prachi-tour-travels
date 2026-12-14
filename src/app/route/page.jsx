import { redirect } from "next/navigation";
import { PopularCityRoute } from "@/lib/cityRouteData";

export default async function RouteIndexPage({ params }) {
  const resolvedParams = await params;
  const locale = resolvedParams?.locale;
  const defaultSlug = PopularCityRoute?.[0]?.slug || "nashik-to-trimbakeshwar";

  // Supports both `/[locale]/route` and `/route` setups seamlessly
  const targetPath = locale
    ? `/${locale}/route/${defaultSlug}`
    : `/route/${defaultSlug}`;

  redirect(targetPath);
}
