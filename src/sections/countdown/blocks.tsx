"use client";

import { type CSSProperties, createContext, type Ref, useContext } from "react";
import { cn } from "@/lib/cn";
import { STATIC_CONTENT } from "@/lib/i18n/static-content";
import { resolveHeading } from "@/sections/heading-level";
import { SectionAction } from "@/sections/section-action";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { countdownUnits } from "./schedule";

type TimerState = {
  seconds: number | null;
  showDays: boolean;
  visible: boolean;
};

export const COUNTDOWN_TIMER_STATE = createContext<TimerState | null>(null);

type ContentProps = WeaverseElementProps & {
  content?: string;
  textColor?: string;
};

export function CountdownHeading({
  content,
  textColor,
  headingLevel,
  className,
  ref,
  ...rest
}: ContentProps & { headingLevel?: string; ref?: Ref<HTMLHeadingElement> }) {
  let { tag: Heading, typography } = resolveHeading(
    headingLevel,
    "h2",
    "soundx-countdown-heading-default",
  );

  return (
    content && (
      <Heading
        {...elementAttributes(rest)}
        ref={ref}
        className={cn(
          "soundx-countdown-heading font-heading",
          typography,
          className,
        )}
        style={
          {
            "--countdown-custom-copy-color": textColor?.trim() || undefined,
          } as CSSProperties
        }
      >
        {content}
      </Heading>
    )
  );
}

export function CountdownParagraph({
  content,
  textColor,
  className,
  ref,
  ...rest
}: ContentProps & { ref?: Ref<HTMLParagraphElement> }) {
  return (
    content && (
      <p
        {...elementAttributes(rest)}
        ref={ref}
        className={cn(
          "soundx-countdown-description font-sans text-ui-base",
          className,
        )}
        style={
          {
            "--countdown-custom-copy-color": textColor?.trim() || undefined,
          } as CSSProperties
        }
      >
        {content}
      </p>
    )
  );
}

export function CountdownButton({
  label,
  url,
  className,
  ref,
  ...rest
}: WeaverseElementProps & {
  label?: string;
  url?: string;
  ref?: Ref<HTMLAnchorElement | HTMLButtonElement>;
}) {
  return (
    label?.trim() && (
      <SectionAction
        attributes={elementAttributes(rest)}
        className={className}
        href={url}
        variant="secondary"
        withBorder={false}
        editableInactive
        actionRef={(element) => {
          if (typeof ref === "function") return ref(element);
          if (ref) ref.current = element;
        }}
      >
        {label.trim()}
      </SectionAction>
    )
  );
}

const TIMER_UNITS = ["days", "hours", "minutes", "seconds"] as const;

export function CountdownTimer({
  className,
  ref,
  ...rest
}: WeaverseElementProps & { ref?: Ref<HTMLDivElement> }) {
  let timer = useContext(COUNTDOWN_TIMER_STATE);
  if (!timer?.visible) return null;

  let { seconds, showDays } = timer;
  let units = countdownUnits(seconds ?? 0, showDays);

  return (
    <div
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("soundx-countdown-timer", className)}
      role="timer"
    >
      {TIMER_UNITS.map((unit) =>
        unit === "days" && !showDays ? null : (
          <div key={unit} className="soundx-countdown-unit">
            <span className="soundx-countdown-value font-heading">
              {seconds === null ? "–" : String(units[unit]).padStart(2, "0")}
            </span>
            <span className="soundx-countdown-label">
              {STATIC_CONTENT.countdown[unit]}
            </span>
          </div>
        ),
      )}
    </div>
  );
}
