"use client";

import { createContext } from "react";

import type { CollectionDirectoryData } from "@/lib/storefront/collection-directory";

export const COLLECTION_DIRECTORY_CONTEXT = createContext<
  CollectionDirectoryData | undefined
>(undefined);
