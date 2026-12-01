"use client";
import { createContext } from "react";

export type HotspotLayout = "image-only" | "product-slider";

export const IMAGE_HOTSPOT_CONTEXT = createContext<{
  activeId?: string;
  select: (id: string) => void;
  layout?: HotspotLayout;
  useContentBlocks?: boolean;
} | null>(null);
