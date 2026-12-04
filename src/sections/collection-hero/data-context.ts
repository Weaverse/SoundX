import { createContext } from "react";

export type CollectionHeroData = {
  handle: string;
  title: string;
  description: string;
  image: {
    url: string;
    altText?: string | null;
    width?: number | null;
    height?: number | null;
  } | null;
};

export const COLLECTION_HERO_CONTEXT = createContext<
  CollectionHeroData | undefined
>(undefined);
