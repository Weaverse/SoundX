import type { PointerEvent } from "react";

const TABLET_VIEWPORT = "(768px <= width < 1024px)";
const DESKTOP_HOVER =
  "(min-width: 1024px) and (hover: hover) and (pointer: fine)";

export function isSectionTablet() {
  return window.matchMedia(TABLET_VIEWPORT).matches;
}

export function supportsSectionHover(pointerType: string) {
  return (
    pointerType !== "touch" &&
    (window.matchMedia(DESKTOP_HOVER).matches ||
      (pointerType === "mouse" && isSectionTablet()))
  );
}

export function trackSectionHoverInput(event: PointerEvent<HTMLElement>) {
  event.currentTarget.toggleAttribute(
    "data-section-mouse",
    event.pointerType === "mouse" && isSectionTablet(),
  );
}
