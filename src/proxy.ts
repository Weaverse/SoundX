import { handleShopifyRoutes } from "@shopify/hydrogen";
import { type NextRequest, NextResponse } from "next/server";

import { createShopifyReadClient } from "@/lib/storefront/shopify/client";

export function proxy(request: NextRequest) {
  let storefrontClient: ReturnType<typeof createShopifyReadClient>;

  try {
    storefrontClient = createShopifyReadClient(request);
  } catch {
    return NextResponse.next();
  }

  let shopifyResponse = handleShopifyRoutes({
    request,
    requestContext: storefrontClient.requestContext,
    storefrontClient,
  });

  return shopifyResponse ?? NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|_next/data).*)"],
};
