"use client";
import { createContext } from "react";

export const IMAGE_HOTSPOT_CONTEXT = createContext<{
  activeId?: string;
  select: (id: string) => void;
} | null>(null);
