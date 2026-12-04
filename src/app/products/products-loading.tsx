"use client";

import { useTranslation } from "@weaverse/hydrogen/next";

export function ProductsLoading() {
  let { t } = useTranslation();
  return (
    <p className="p-6" role="status">
      {t("allProducts.loading")}
    </p>
  );
}
