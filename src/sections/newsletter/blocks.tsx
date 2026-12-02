"use client";

import { useTranslation } from "@weaverse/hydrogen/next";
import { type Ref, useEffect, useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { InputUnderline } from "@/components/ui/input-underline";
import { cn } from "@/lib/cn";
import { STATIC_CONTENT } from "@/lib/i18n/static-content";
import { resolveHeading } from "@/sections/heading-level";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { NEWSLETTER_DEFAULTS } from "./schema";

type IntroProps = WeaverseElementProps & { content?: string };

export function NewsletterIntroLabel({
  content = NEWSLETTER_DEFAULTS.introLabel,
  className,
  ref,
  ...rest
}: IntroProps & { ref?: Ref<HTMLParagraphElement> }) {
  return (
    <p
      {...elementAttributes(rest)}
      ref={ref}
      className={cn(
        "font-sans text-[11px] leading-[normal] font-bold uppercase",
        className,
      )}
    >
      {content}
    </p>
  );
}

export function NewsletterHeading({
  content = NEWSLETTER_DEFAULTS.heading,
  headingLevel,
  className,
  ref,
  ...rest
}: IntroProps & { headingLevel?: string; ref?: Ref<HTMLHeadingElement> }) {
  let { tag: Heading, typography } = resolveHeading(
    headingLevel,
    "h2",
    "text-heading-h5 min-[1024px]:text-heading-h4",
  );
  return (
    <Heading
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("font-heading", typography, className)}
    >
      {content}
    </Heading>
  );
}

type NewsletterFormProps = WeaverseElementProps & {
  formLabel?: string;
  frequency?: string;
  formHeading?: string;
  headingLevel?: string;
  formHeadingColor?: string;
  emailLabel?: string;
  emailPlaceholder?: string;
  submitLabel?: string;
  ref?: Ref<HTMLFormElement>;
};

export function NewsletterForm({
  formLabel = NEWSLETTER_DEFAULTS.formLabel,
  frequency = NEWSLETTER_DEFAULTS.frequency,
  formHeading = NEWSLETTER_DEFAULTS.formHeading,
  headingLevel,
  formHeadingColor = NEWSLETTER_DEFAULTS.formHeadingColor,
  emailLabel = NEWSLETTER_DEFAULTS.emailLabel,
  emailPlaceholder = NEWSLETTER_DEFAULTS.emailPlaceholder,
  submitLabel = NEWSLETTER_DEFAULTS.submitLabel,
  className,
  ref,
  ...rest
}: NewsletterFormProps) {
  let { t } = useTranslation();
  let emailId = useId();
  let headingId = useId();
  let [ready, setReady] = useState(false);
  let [unavailable, setUnavailable] = useState(false);
  let { tag: Heading, typography } = resolveHeading(
    headingLevel,
    "h3",
    "text-heading-h5",
  );
  let messageKey = "newsletter.unavailable";
  let message = t(messageKey);

  useEffect(() => setReady(true), []);

  return (
    <form
      {...elementAttributes(rest)}
      ref={ref}
      aria-labelledby={headingId}
      className={cn("soundx-newsletter-form", className)}
      onSubmit={(event) => {
        event.preventDefault();
        // Native constraint validation runs before the submit event.
        setUnavailable(true);
      }}
    >
      <div className="flex flex-wrap justify-between gap-x-3 font-sans text-[10px] leading-[normal] font-medium uppercase">
        <p>{formLabel}</p>
        <p>{frequency}</p>
      </div>
      <Heading
        id={headingId}
        className={cn("font-heading", typography)}
        style={{ color: formHeadingColor }}
      >
        {formHeading}
      </Heading>
      <div className="min-w-0">
        <div className="flex min-w-0 flex-col gap-4 min-[768px]:flex-row min-[768px]:items-end">
          <div className="min-w-0 flex-1">
            <label htmlFor={emailId} className="sr-only">
              {emailLabel.trim() || NEWSLETTER_DEFAULTS.emailLabel}
            </label>
            {/* An unnamed field stays out of native form data. */}
            <InputUnderline
              id={emailId}
              type="email"
              autoComplete="email"
              required
              disabled={!ready}
              placeholder={emailPlaceholder}
              onChange={() => setUnavailable(false)}
              className="pt-3 min-[768px]:pt-0"
            />
          </div>
          <Button
            type="submit"
            variant="secondary"
            withBorder={false}
            fullWidth
            disabled={!ready}
            className="max-w-full whitespace-normal [overflow-wrap:anywhere] focus-visible:outline-white min-[768px]:w-fit min-[768px]:max-w-[60%] min-[1024px]:w-40"
          >
            {submitLabel}
          </Button>
        </div>
        <div
          role="status"
          aria-atomic="true"
          className="font-sans text-ui-base"
        >
          {unavailable && (
            <p className="mt-3">
              {message && message !== messageKey
                ? message
                : STATIC_CONTENT.newsletter.unavailable}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
