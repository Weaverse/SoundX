import { connection } from "next/server";
import type { ComponentProps } from "react";
import {
  searchForwardedParams,
  searchStudioParams,
} from "@/lib/storefront/search-browse-url";
import { readSearchResults } from "@/lib/storefront/shopify/search";
import { WeaversePage } from "@/lib/weaverse/page";
import { type SearchParams, toSearchParams } from "@/lib/weaverse/request-info";
import { loadWeaversePage, weaverseProjectId } from "@/lib/weaverse/server";
import { SearchResults } from "./results";
import "./search-results.css";

// Keep the request-time results in the theme shell's HTML for native GET.
export const instant = false;

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  await connection();

  let query = await searchParams;
  let params = toSearchParams(query);
  let term = params.get("q") ?? "";
  // Browse state belongs to the route, not the SDK canvas identity. The SDK
  // replaces the live item tree when its request search string changes.
  let studioParams = new URLSearchParams(searchStudioParams(params));
  studioParams.sort();
  let projectId = weaverseProjectId();
  let [results, composition] = await Promise.all([
    readSearchResults(params),
    loadWeaversePage({
      type: "CUSTOM",
      pathname: "/search",
      searchParams: Object.fromEntries(
        [...studioParams.keys()].map((name) => [name, query[name]]),
      ),
    }),
  ]);
  let state: ComponentProps<typeof SearchResults>["state"] =
    results.status === "idle"
      ? "initial"
      : results.status === "ready" &&
          results.totalCount === 0 &&
          !results.filters.chips.length &&
          !params.has("after") &&
          !params.has("before")
        ? "no-results"
        : "listing";

  return (
    <main>
      <SearchResults
        term={term}
        data={results.status === "idle" ? undefined : results}
        formParams={
          results.status === "idle"
            ? searchForwardedParams(params)
            : results.formParams
        }
        state={state}
      />
      {projectId && composition?.page && (
        <div className="soundx-search-composition">
          <WeaversePage data={composition} projectId={projectId} />
        </div>
      )}
    </main>
  );
}
