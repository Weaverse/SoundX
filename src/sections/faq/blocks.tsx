import { type CSSProperties, type Ref, useContext, useId } from "react";
import { cn } from "@/lib/cn";
import { resolveHeading } from "@/sections/heading-level";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { FAQ_CONTEXT } from "./context";
import { FaqChevron, FaqHeadset } from "./glyphs";
import { FAQ_COLORS, faqItemSchema } from "./schema";

export function FaqHeading({
  heading,
  headingLevel,
  headingColor = FAQ_COLORS.heading,
  className,
  ref,
  ...rest
}: WeaverseElementProps & {
  heading?: string;
  headingLevel?: string;
  headingColor?: string;
  ref?: Ref<HTMLHeadingElement>;
}) {
  let { tag: Heading, typography } = resolveHeading(
    headingLevel,
    "h2",
    "text-heading-h4",
  );
  return (
    <Heading
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("soundx-faq-heading font-heading", typography, className)}
      style={{ "--faq-heading-color": headingColor } as CSSProperties}
    >
      {heading?.trim() ? heading : null}
    </Heading>
  );
}

export function FaqDescription({
  description,
  descriptionColor = FAQ_COLORS.description,
  className,
  ref,
  ...rest
}: WeaverseElementProps & {
  description?: string;
  descriptionColor?: string;
  ref?: Ref<HTMLParagraphElement>;
}) {
  return (
    <p
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("soundx-faq-description font-sans", className)}
      style={{ color: descriptionColor }}
    >
      {description?.trim() ? description : null}
    </p>
  );
}

export function FaqSupport({
  hours,
  responseTime,
  hoursColor = FAQ_COLORS.hours,
  responseTimeColor = FAQ_COLORS.responseTime,
  className,
  ref,
  ...rest
}: WeaverseElementProps & {
  hours?: string;
  responseTime?: string;
  hoursColor?: string;
  responseTimeColor?: string;
  ref?: Ref<HTMLDivElement>;
}) {
  return (
    <div
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("soundx-faq-support", className)}
    >
      {hours?.trim() && (
        <div className="soundx-faq-support-hours">
          <FaqHeadset />
          <p style={{ color: hoursColor }}>{hours}</p>
        </div>
      )}
      {responseTime?.trim() && (
        <p style={{ color: responseTimeColor }}>{responseTime}</p>
      )}
    </div>
  );
}

export function FaqItem({
  question,
  answer,
  headingLevel,
  questionColor = FAQ_COLORS.question,
  answerColor = FAQ_COLORS.answer,
  className,
  ref,
  ...rest
}: WeaverseElementProps & {
  question?: string;
  answer?: string;
  headingLevel?: string;
  questionColor?: string;
  answerColor?: string;
  ref?: Ref<HTMLDivElement>;
}) {
  let faq = useContext(FAQ_CONTEXT);
  let panelId = useId();
  let itemId = rest["data-wv-id"] ?? rest.id;
  let expanded = Boolean(itemId && itemId === faq?.activeId);
  let hasQuestion = Boolean(question?.trim());
  let canExpand = hasQuestion && Boolean(answer?.trim());
  let { tag: Heading, typography } = resolveHeading(
    headingLevel,
    "h3",
    "text-ui-base-medium",
  );
  return (
    <div
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("soundx-faq-item", className)}
    >
      <Heading>
        <button
          type="button"
          className={cn(
            "soundx-faq-trigger",
            typography === "text-ui-base-medium" ? "font-sans" : "font-heading",
            typography,
          )}
          style={{ color: questionColor }}
          aria-expanded={expanded}
          aria-controls={panelId}
          aria-disabled={!canExpand || undefined}
          onClick={() => canExpand && itemId && faq?.toggle(itemId)}
        >
          <span>{hasQuestion ? question : faqItemSchema.title}</span>
          <span className="soundx-faq-indicator" aria-hidden="true">
            <FaqChevron />
          </span>
        </button>
      </Heading>
      <div
        id={panelId}
        className="soundx-faq-answer"
        aria-hidden={!expanded}
        inert={!expanded}
      >
        <div className="soundx-faq-answer-clip">
          <p
            className="soundx-faq-answer-text font-sans"
            style={{ color: answerColor }}
          >
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}
