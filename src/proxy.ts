import { handleShopifyRoutes } from "@shopify/hydrogen";
import { type NextRequest, NextResponse } from "next/server";

import {
  SEARCH_STUDIO_HEADER,
  searchStudioParams,
} from "@/lib/storefront/search-browse-url";
import { createShopifyReadClient } from "@/lib/storefront/shopify/client";
import { PREDICTIVE_SEARCH_HANDLERS } from "@/lib/storefront/shopify/predictive-search";
import { SHOPIFY_ROUTE_TEMPLATES } from "@/lib/storefront/shopify/route-templates";

export function proxy(request: NextRequest) {
  let { pathname, searchParams } = request.nextUrl;
  if (pathname === "/search") {
    let headers = new Headers(request.headers);
    headers.set(
      SEARCH_STUDIO_HEADER,
      new URLSearchParams(searchStudioParams(searchParams)).toString(),
    );
    return NextResponse.next({ request: { headers } });
  }

  let nextResponse = () => {
    if (!request.headers.has(SEARCH_STUDIO_HEADER)) return NextResponse.next();
    let headers = new Headers(request.headers);
    headers.delete(SEARCH_STUDIO_HEADER);
    return NextResponse.next({ request: { headers } });
  };

  let storefrontClient: ReturnType<typeof createShopifyReadClient>;
  try {
    storefrontClient = createShopifyReadClient(request);
  } catch {
    return pathname === "/api/predictive-search" && request.method === "GET"
      ? Response.json(
          { error: { message: "Predictive search is unavailable." } },
          { status: 503, headers: { "Cache-Control": "no-store" } },
        )
      : nextResponse();
  }

  return (
    handleShopifyRoutes({
      request,
      storefrontClient,
      requestContext: storefrontClient.requestContext,
      routeTemplates: SHOPIFY_ROUTE_TEMPLATES,
      handlers: [PREDICTIVE_SEARCH_HANDLERS],
    }) ?? nextResponse()
  );
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|_next/data).*)"],
};
