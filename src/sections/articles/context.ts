"use client";
import { createContext } from "react";

export type ArticlesSettings = {
  layout?: "grid" | "featured";
  showDate?: boolean;
  showReadingTime?: boolean;
  showExcerpt?: boolean;
  readMoreLabel?: string;
};
export const ARTICLES_CONTEXT = createContext<ArticlesSettings | null>(null);
