import {
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
  useLayoutEffect,
  useRef,
} from "react";
import { Button } from "@/components/ui/button";
import { STATIC_CONTENT } from "@/lib/i18n/static-content";
import type { Testimonial } from "./content";
import type { TestimonialsLayout } from "./schema";

type TestimonialsViewProps = {
  entries: { entry: Testimonial; node: ReactNode }[];
  layout: TestimonialsLayout;
  activeId?: string;
  heading?: ReactNode;
  drafts: ReactNode[];
  editable: boolean;
  select: (id: string) => void;
};

const SWIPE_THRESHOLD = 45;

export function TestimonialsView({
  entries,
  layout,
  activeId,
  heading,
  drafts,
  editable,
  select,
}: TestimonialsViewProps) {
  let activeIndex = entries.findIndex(({ entry }) => entry.id === activeId);
  let split = layout === "split";
  let swipe = useRef<{ id: number; x: number; y: number } | null>(null);
  let suppressClick = useRef(false);
  let viewport = useRef<HTMLDivElement>(null);
  let fadeTarget = useRef<string | null>(null);

  useLayoutEffect(() => {
    let target = fadeTarget.current;
    fadeTarget.current = null;
    if (!split || target !== activeId) return;

    let item = viewport.current?.firstElementChild;
    if (!item) return;
    item.setAttribute("data-testimonial-fade", "");
    return () => item.removeAttribute("data-testimonial-fade");
  }, [activeId, split]);

  function move(step: number) {
    let target = entries[activeIndex + step];
    if (!target) return;
    if (split) fadeTarget.current = target.entry.id;
    select(target.entry.id);
  }

  return (
    <>
      {!split && heading}
      {activeIndex >= 0 && (
        <div className="soundx-testimonials-stage">
          <div
            ref={viewport}
            className="soundx-testimonials-viewport"
            aria-live={editable ? undefined : "polite"}
            onPointerDown={(event) => {
              if (!event.isPrimary) return;
              suppressClick.current = false;
              if (event.pointerType === "mouse" || entries.length < 2) return;
              swipe.current = {
                id: event.pointerId,
                x: event.clientX,
                y: event.clientY,
              };
            }}
            onPointerCancel={() => {
              swipe.current = null;
            }}
            onPointerUp={(event) => {
              let start = swipe.current;
              if (!start || start.id !== event.pointerId) return;
              swipe.current = null;
              let dx = event.clientX - start.x;
              let dy = event.clientY - start.y;
              if (
                Math.abs(dx) <= SWIPE_THRESHOLD ||
                Math.abs(dx) <= Math.abs(dy)
              ) {
                return;
              }
              let rtl =
                getComputedStyle(event.currentTarget).direction === "rtl";
              suppressClick.current = true;
              move((dx < 0 ? 1 : -1) * (rtl ? -1 : 1));
            }}
            onClickCapture={(event) => {
              if (!suppressClick.current || event.detail === 0) return;
              suppressClick.current = false;
              event.preventDefault();
              event.stopPropagation();
            }}
          >
            {split ? (
              entries[activeIndex]?.node
            ) : (
              <div
                className="soundx-testimonials-track"
                style={
                  { "--testimonial-offset": -activeIndex } as CSSProperties
                }
              >
                {entries.map(({ entry, node }, index) => (
                  <div
                    key={entry.id}
                    className="soundx-testimonials-slide"
                    data-active={index === activeIndex}
                    aria-hidden={
                      !editable && index !== activeIndex ? true : undefined
                    }
                  >
                    {node}
                  </div>
                ))}
              </div>
            )}
          </div>
          {entries.length > 1 && (
            <div className="soundx-testimonials-navigation">
              <TestimonialArrow
                disabled={activeIndex === 0}
                onClick={() => move(-1)}
              />
              <TestimonialArrow
                next
                disabled={activeIndex === entries.length - 1}
                onClick={() => move(1)}
              />
            </div>
          )}
        </div>
      )}
      {drafts.length > 0 && (
        <div className="soundx-testimonials-drafts">{drafts}</div>
      )}
    </>
  );
}

function TestimonialArrow({
  disabled,
  next = false,
  onClick,
}: {
  disabled: boolean;
  next?: boolean;
  onClick: () => void;
}) {
  function updateMouseHover(event: PointerEvent<HTMLButtonElement>) {
    event.currentTarget.toggleAttribute(
      "data-mouse-hover",
      event.pointerType === "mouse",
    );
  }

  return (
    <Button
      variant="secondary"
      size="icon"
      withBorder={false}
      className="soundx-testimonials-arrow"
      data-next={next}
      disabled={disabled}
      aria-label={
        next
          ? STATIC_CONTENT.testimonials.next
          : STATIC_CONTENT.testimonials.previous
      }
      onClick={onClick}
      onPointerEnter={updateMouseHover}
      onPointerMove={updateMouseHover}
      onPointerDown={updateMouseHover}
    >
      {/* Match the Articles Figma arrow geometry and inherit the Button foreground. */}
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M4.16667 10H15.8333M9.16667 5L4.16667 10L9.16667 15"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    </Button>
  );
}
