import "server-only";

import {
  createShopifyRequestContext,
  createStorefrontClient,
} from "@shopify/hydrogen";

import { readShopifyEnv, SHOPIFY_READ_LOCALE } from "./env";

export function createShopifyReadClient(request?: Request) {
  let config = readShopifyEnv();

  let requestContext = createShopifyRequestContext({
    request: request ?? { headers: new Headers() },
    i18n: SHOPIFY_READ_LOCALE,
  });

  return createStorefrontClient({
    type: "private_no_buyer_context",
    requestContext,
    config,
  });
}
