"use client";

import { useItemInstance } from "@weaverse/hydrogen/next";
import { createContext, type ReactNode, useContext } from "react";
import { cn } from "@/lib/cn";
import { resolveHeading } from "@/sections/heading-level";
import { SectionAction } from "@/sections/section-action";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

export const VIDEO_FULL_WIDTH = createContext(false);

const VIDEO_ACTION_CLASS =
  "soundx-video-action max-w-full wrap-anywhere duration-300";

type TextProps = WeaverseElementProps & { content?: string };
type ColoredTextProps = TextProps & { textColor?: string };

export function VideoContent({
  children,
  className,
  ...rest
}: WeaverseElementProps & { children?: ReactNode }) {
  let savedChildren = useItemInstance()?.getSnapShot().children;
  return (
    <div
      {...elementAttributes(rest)}
      className={cn("soundx-video-content flex w-full flex-col", className)}
    >
      {Array.isArray(savedChildren) && !savedChildren.length ? null : children}
    </div>
  );
}

export function VideoSubheading({
  content,
  showInContained,
  className,
  ...rest
}: TextProps & { showInContained?: boolean }) {
  let fullWidth = useContext(VIDEO_FULL_WIDTH);
  if (!content || (!fullWidth && !showInContained)) return null;
  return (
    <p
      {...elementAttributes(rest)}
      className={cn(
        "soundx-video-subheading max-w-full wrap-break-word font-heading text-heading-title",
        className,
      )}
    >
      {content}
    </p>
  );
}

export function VideoHeading({
  content,
  level,
  textColor,
  className,
  ...rest
}: ColoredTextProps & {
  level?: string;
}) {
  let fullWidth = useContext(VIDEO_FULL_WIDTH);
  let { tag: Heading, typography } = resolveHeading(
    level,
    "h2",
    fullWidth ? "text-heading-h3 md:text-heading-h2" : "text-heading-h3",
  );
  if (!content) return null;
  return (
    <Heading
      {...elementAttributes(rest)}
      className={cn(
        "soundx-video-heading max-w-full wrap-break-word font-heading",
        typography,
        className,
      )}
      style={fullWidth ? undefined : { color: textColor }}
    >
      {content}
    </Heading>
  );
}

export function VideoParagraph({
  content,
  textColor,
  className,
  ...rest
}: ColoredTextProps) {
  let fullWidth = useContext(VIDEO_FULL_WIDTH);
  if (!content) return null;
  return (
    <p
      {...elementAttributes(rest)}
      className={cn(
        "wrap-break-word",
        fullWidth ? "max-w-[min(100%,480px)]" : "max-w-full",
        fullWidth ? "font-sans text-ui-base-medium" : "font-sans text-ui-base",
        className,
      )}
      style={fullWidth ? undefined : { color: textColor }}
    >
      {content}
    </p>
  );
}

type VideoButtonProps = WeaverseElementProps & {
  label?: string;
  url?: string;
  horizontalPadding?: number;
};

export function VideoButton({
  label,
  url,
  horizontalPadding,
  className,
  ...rest
}: VideoButtonProps) {
  let fullWidth = useContext(VIDEO_FULL_WIDTH);
  let studio = useItemInstance()?.weaverse.isDesignMode;
  let href = url?.trim();
  let text = label?.trim();
  if (!text || (!href && !studio)) return null;

  return (
    <div
      {...elementAttributes(rest)}
      className={cn("soundx-video-button inline-flex max-w-full", className)}
    >
      <SectionAction
        href={href}
        variant="secondary"
        withBorder={false}
        className={VIDEO_ACTION_CLASS}
        style={fullWidth ? undefined : { paddingInline: horizontalPadding }}
      >
        {text}
      </SectionAction>
    </div>
  );
}
