import { type ReactNode, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { STATIC_CONTENT } from "@/lib/i18n/static-content";

const AUTOPLAY_QUERY =
  "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
const HOVER_QUERY =
  "(min-width: 768px) and (any-hover: hover) and (any-pointer: fine)";
const CYCLE_DURATION = 10_000;

export function InstaGallery({
  children,
  editable,
  header,
}: {
  children: ReactNode;
  editable: boolean;
  header: ReactNode;
}) {
  let viewport = useRef<HTMLElement>(null);
  let row = useRef<HTMLDivElement>(null);
  let repeat = useRef<HTMLDivElement>(null);
  let distance = useRef(0);
  let [canPlay, setCanPlay] = useState(false);
  let [paused, setPaused] = useState(false);
  let [hovered, setHovered] = useState(false);
  let [focused, setFocused] = useState(false);
  let [manualScroll, setManualScroll] = useState(false);
  // Pointer pause keeps the current frame scrollable. Keyboard focus only
  // exposes the authored row so native focus scrolling reaches the real links.
  let looping = canPlay && !focused;
  let playing = looping && !paused && !hovered && !manualScroll;

  useEffect(() => {
    let scroller = viewport.current;
    let originals = row.current;
    let copy = repeat.current;
    if (editable || !scroller || !originals || !copy) {
      setCanPlay(false);
      return;
    }

    let media = window.matchMedia(AUTOPLAY_QUERY);
    function update() {
      if (!scroller || !originals || !copy) return;
      let width = originals.getBoundingClientRect().width;
      let gap = Number.parseFloat(getComputedStyle(originals).columnGap);
      let eligible =
        media.matches &&
        originals.childElementCount > 1 &&
        width > scroller.clientWidth;
      distance.current = eligible ? width + gap : 0;
      if (eligible && !copy.childElementCount) updateCopy();
      if (!eligible) copy.replaceChildren();
      setCanPlay(eligible);
    }
    function updateCopy() {
      if (!originals || !copy) return;
      // Only copy rendered visuals. SDK refs and instance identities stay on the authored blocks.
      let tiles = Array.from(originals.children, (tile) => {
        let visual = tile.cloneNode(true) as HTMLElement;
        visual.removeAttribute("id");
        visual.removeAttribute("data-wv-id");
        visual.removeAttribute("data-wv-type");
        for (let node of visual.querySelectorAll("[id]")) {
          node.removeAttribute("id");
        }
        if (visual instanceof HTMLAnchorElement) visual.tabIndex = -1;
        return visual;
      });
      copy.replaceChildren(...tiles);
    }
    let resize = new ResizeObserver(update);
    let mutation = new MutationObserver(() => {
      update();
      if (distance.current) updateCopy();
    });
    resize.observe(scroller);
    resize.observe(originals);
    mutation.observe(originals, {
      childList: true,
      subtree: true,
      attributes: true,
      characterData: true,
    });
    media.addEventListener("change", update);
    update();
    return () => {
      media.removeEventListener("change", update);
      resize.disconnect();
      mutation.disconnect();
      copy.replaceChildren();
    };
  }, [editable]);

  useEffect(() => {
    let scroller = viewport.current;
    if (!playing || !scroller) return;

    let frame = 0;
    let previous: number | undefined;
    let position = scroller.scrollLeft;
    function advance(now: number) {
      let cycle = distance.current;
      if (!scroller || !cycle) return;
      let elapsed = previous === undefined ? 0 : Math.min(now - previous, 50);
      position = (position + (elapsed * cycle) / CYCLE_DURATION) % cycle;
      scroller.scrollLeft = position;
      previous = now;
      frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  return (
    <div
      className="soundx-insta-content"
      onFocusCapture={(event) => {
        setFocused(event.target.matches(":focus-visible"));
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
        }
      }}
      onPointerEnter={(event) => {
        if (
          event.pointerType !== "touch" &&
          window.matchMedia(HOVER_QUERY).matches
        )
          setHovered(true);
      }}
      onPointerLeave={() => {
        setHovered(false);
        setManualScroll(false);
      }}
    >
      <div className="soundx-insta-header">
        <div className="flex min-w-0 flex-col items-start gap-2">{header}</div>
        {canPlay && (
          <Button
            variant="outlined"
            size="sm"
            className="min-w-20"
            onClick={() => {
              setPaused((value) => !value);
              setManualScroll(false);
            }}
          >
            {paused ? STATIC_CONTENT.insta.play : STATIC_CONTENT.insta.pause}
          </Button>
        )}
      </div>
      <section
        ref={viewport}
        className="soundx-insta-viewport"
        data-looping={looping}
        onPointerOver={(event) => {
          event.currentTarget.toggleAttribute(
            "data-insta-hover",
            event.pointerType !== "touch" &&
              window.matchMedia(HOVER_QUERY).matches,
          );
        }}
        onWheel={(event) => {
          if (event.deltaX || event.shiftKey) setManualScroll(true);
        }}
        onTouchStart={(event) => {
          event.currentTarget.removeAttribute("data-insta-hover");
          setManualScroll(true);
        }}
        tabIndex={children ? 0 : undefined}
        aria-label={STATIC_CONTENT.insta.gallery}
      >
        <div className="soundx-insta-track">
          <div ref={row} className="soundx-insta-row">
            {children}
          </div>
          <div
            ref={repeat}
            className="soundx-insta-row"
            hidden={!looping}
            aria-hidden="true"
            onMouseDown={(event) => event.preventDefault()}
          />
        </div>
      </section>
    </div>
  );
}
