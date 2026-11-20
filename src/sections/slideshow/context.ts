"use client";

import { createContext } from "react";

export const SLIDESHOW_CONTEXT = createContext<{
  activeId?: string;
  centered: boolean;
} | null>(null);
