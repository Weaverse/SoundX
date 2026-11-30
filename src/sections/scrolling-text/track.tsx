import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { STATIC_CONTENT } from "@/lib/i18n/static-content";
import type { ScrollingTextLayout } from "./schema";

const SPEEDS = { m1: 430.6, m2: 144, m3: 0 };
const MOTION_QUERY =
  "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

export function ScrollingTextTrack({
  children,
  layout,
  editable,
}: {
  children: ReactNode;
  layout: ScrollingTextLayout;
  editable: boolean;
}) {
  let viewportRef = useRef<HTMLElement>(null);
  let sourceRef = useRef<HTMLDivElement>(null);
  let copiesRef = useRef<HTMLDivElement>(null);
  let pausedRef = useRef(false);
  let syncPlaybackRef = useRef<() => void>(null);
  let [paused, setPaused] = useState(false);
  let [canPlay, setCanPlay] = useState(false);
  let [canScroll, setCanScroll] = useState(false);
  let trackId = useId();
  let labels = STATIC_CONTENT.scrollingText;

  useEffect(() => {
    let viewport = viewportRef.current;
    let source = sourceRef.current;
    let copies = copiesRef.current;
    if (!viewport || !source || !copies) return;

    let speed = SPEEDS[layout];
    let motion = window.matchMedia(MOTION_QUERY);
    let cycle = 0;
    let frame = 0;
    let lastTime = 0;
    let phase = viewport.scrollLeft;
    let lastPosition = phase;
    let measured = false;

    let hovering =
      window.matchMedia("(hover: hover)").matches && viewport.matches(":hover");

    function tick(time: number) {
      if (!viewport || !cycle) return;
      // Native keyboard, wheel and touch scrolling can change the phase.
      if (viewport.scrollLeft !== lastPosition) phase = viewport.scrollLeft;
      let elapsed = lastTime ? time - lastTime : 0;
      phase = (phase + (elapsed * speed) / 1000) % cycle;
      viewport.scrollLeft = phase;
      lastPosition = viewport.scrollLeft;
      lastTime = time;
      frame = requestAnimationFrame(tick);
    }

    function syncPlayback() {
      if (!viewport) return;
      let shouldPlay =
        cycle > 0 &&
        !pausedRef.current &&
        !hovering &&
        !viewport.matches(":focus-within") &&
        !document.hidden;
      if (shouldPlay && !frame) {
        lastTime = 0;
        frame = requestAnimationFrame(tick);
      } else if (!shouldPlay && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }

    function measure(contentChanged = false) {
      if (!viewport || !source || !copies) return;
      let width = viewport.clientWidth;
      let hasPhrases = speed > 0 && width > 0 && source.textContent?.trim();
      let shouldLoop = Boolean(hasPhrases && !editable && motion.matches);
      let authoredWidth =
        source.getBoundingClientRect().width -
        Number.parseFloat(getComputedStyle(source).paddingInlineEnd);
      let shouldRepeat = Boolean(
        hasPhrases && (shouldLoop || layout === "m1" || authoredWidth < width),
      );
      let previousCycle = cycle;
      let previousPosition = viewport.scrollLeft;
      viewport.toggleAttribute("data-repeating", shouldRepeat);
      let groupWidth = shouldRepeat ? source.getBoundingClientRect().width : 0;
      cycle = shouldLoop ? groupWidth : 0;
      // Fill the viewport at any offset within one full group.
      let count = groupWidth ? Math.ceil((width + 1) / groupWidth) : 0;
      if (contentChanged || copies.childElementCount !== count) {
        let visuals = document.createDocumentFragment();
        if (count) {
          let group = source.cloneNode(true) as HTMLDivElement;
          for (let block of group.children) {
            for (let attribute of ["id", "data-wv-id", "data-wv-type"]) {
              block.removeAttribute(attribute);
            }
          }
          for (let index = 0; index < count; index++) {
            visuals.append(group.cloneNode(true));
          }
        }
        copies.replaceChildren(visuals);
      }
      setCanPlay(cycle > 0);
      setCanScroll(viewport.scrollWidth > width);

      if (!measured && groupWidth && !cycle && layout === "m1") {
        // The Figma still centers a 1728 px band behind the smaller crop.
        viewport.scrollLeft = Math.max(0, (1728 - width) / 2) % groupWidth;
      }
      measured = width > 0;
      if (!cycle && previousCycle) {
        viewport.scrollLeft = previousPosition % previousCycle;
        phase = viewport.scrollLeft;
        lastPosition = phase;
      }
      syncPlayback();
    }

    function onPointerEnter(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      hovering = true;
      syncPlayback();
    }

    function onPointerLeave() {
      hovering = false;
      syncPlayback();
    }

    let resizeObserver = new ResizeObserver(() => measure());
    resizeObserver.observe(viewport);
    resizeObserver.observe(source);
    let contentObserver = new MutationObserver(() => measure(true));
    contentObserver.observe(source, {
      attributes: true,
      childList: true,
      characterData: true,
      subtree: true,
    });
    let onMotionChange = () => measure();
    motion.addEventListener("change", onMotionChange);
    viewport.addEventListener("pointerenter", onPointerEnter);
    viewport.addEventListener("pointerleave", onPointerLeave);
    viewport.addEventListener("focus", syncPlayback);
    viewport.addEventListener("blur", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    syncPlaybackRef.current = syncPlayback;
    measure();
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      contentObserver.disconnect();
      motion.removeEventListener("change", onMotionChange);
      viewport.removeEventListener("pointerenter", onPointerEnter);
      viewport.removeEventListener("pointerleave", onPointerLeave);
      viewport.removeEventListener("focus", syncPlayback);
      viewport.removeEventListener("blur", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      syncPlaybackRef.current = null;
      copies.replaceChildren();
      viewport.removeAttribute("data-repeating");
    };
  }, [editable, layout]);

  return (
    <>
      <section
        ref={viewportRef}
        id={trackId}
        dir="ltr"
        className="soundx-scrolling-text-track"
        aria-label={labels.track}
        tabIndex={canScroll ? 0 : undefined}
      >
        <div className="soundx-scrolling-text-belt">
          <div ref={sourceRef} className="soundx-scrolling-text-row">
            {children}
          </div>
          <div
            ref={copiesRef}
            aria-hidden="true"
            inert
            className="soundx-scrolling-text-copies"
          />
        </div>
      </section>
      {canPlay && (
        <Button
          size="sm"
          variant="secondary"
          className="soundx-scrolling-text-control"
          aria-controls={trackId}
          aria-label={paused ? labels.playDescription : labels.pauseDescription}
          onClick={() => {
            pausedRef.current = !pausedRef.current;
            setPaused(pausedRef.current);
            syncPlaybackRef.current?.();
          }}
        >
          {paused ? labels.play : labels.pause}
        </Button>
      )}
    </>
  );
}
