"use client";

import { createContext } from "react";

export type ComparisonRow = {
  id: string;
  label?: string;
  source?: "metafield" | "price" | "colors";
  namespace?: string;
  key?: string;
};

export const COMPARISON_CONTEXT = createContext<{
  rows: ComparisonRow[];
  productIds: string[];
  cards: boolean;
  collectionHref?: string;
} | null>(null);
