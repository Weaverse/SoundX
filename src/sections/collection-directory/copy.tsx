"use client";

import { useTranslation } from "@weaverse/hydrogen/next";

export function CollectionDirectoryHeading() {
  let { t } = useTranslation();
  return <h1 className="sr-only">{t("collections.heading")}</h1>;
}

export function CollectionDirectoryMessage({
  state,
}: {
  state: "loading" | "empty" | "error" | "preview";
}) {
  let { t } = useTranslation();
  let role =
    state === "error" ? "alert" : state === "loading" ? "status" : undefined;

  return (
    <p
      className={state === "loading" ? "collection-loading" : undefined}
      role={role}
    >
      {t(`collections.${state}`)}
    </p>
  );
}
