import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import type { CollectionDirectoryData } from "@/lib/storefront/collection-directory";
import { readCollectionDirectory } from "@/lib/storefront/shopify/collections";
import { WeaversePage } from "@/lib/weaverse/page";
import type { SearchParams } from "@/lib/weaverse/request-info";
import { loadWeaversePage, weaverseProjectId } from "@/lib/weaverse/server";
import {
  CollectionDirectoryHeading,
  CollectionDirectoryMessage,
} from "@/sections/collection-directory/copy";

type CollectionsPageProps = {
  searchParams: Promise<SearchParams>;
};

async function loadDirectory(): Promise<CollectionDirectoryData> {
  try {
    return { status: "ready", tiles: await readCollectionDirectory() };
  } catch {
    return { status: "error" };
  }
}

async function CollectionDirectoryContent({
  searchParams,
}: CollectionsPageProps) {
  await connection();
  let projectId = weaverseProjectId();
  if (!projectId) {
    notFound();
  }

  let query = await searchParams;
  let [data, directory] = await Promise.all([
    loadWeaversePage({
      type: "COLLECTION_LIST",
      pathname: "/collections",
      searchParams: query,
    }),
    loadDirectory(),
  ]);

  if (!data?.page) {
    notFound();
  }

  return (
    <WeaversePage data={data} projectId={projectId} directory={directory} />
  );
}

export default function AllCollectionsPage({
  searchParams,
}: CollectionsPageProps) {
  return (
    <>
      <CollectionDirectoryHeading />
      <Suspense fallback={<CollectionDirectoryMessage state="loading" />}>
        <CollectionDirectoryContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}
