import { notFound } from "next/navigation";
import { connection } from "next/server";

import { WeaversePage } from "@/lib/weaverse/page";
import type { SearchParams } from "@/lib/weaverse/request-info";
import { loadWeaversePage, weaverseProjectId } from "@/lib/weaverse/server";

// Keep the current page visible until the homepage composition is ready.
export const instant = false;

type HomePageProps = {
  searchParams: Promise<SearchParams>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  let projectId = weaverseProjectId();

  if (!projectId) {
    notFound();
  }

  // Weaverse item loaders can create a Shopify request ID.
  await connection();

  let data = await loadWeaversePage({
    type: "INDEX",
    pathname: "/",
    searchParams: await searchParams,
  });

  if (!data) {
    notFound();
  }

  return <WeaversePage data={data} projectId={projectId} />;
}
