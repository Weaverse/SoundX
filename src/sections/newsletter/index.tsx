"use client";

import { useItemInstance } from "@weaverse/hydrogen/next";
import {
  Children,
  type CSSProperties,
  isValidElement,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "@/lib/cn";
import {
  SECTION_VERTICAL_PADDING,
  type SectionLayoutProps,
} from "@/sections/section-layout";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { NEWSLETTER_DEFAULTS, NEWSLETTER_FORM_TYPE } from "./schema";
import "./newsletter.css";

type NewsletterProps = WeaverseElementProps &
  Pick<SectionLayoutProps, "verticalPadding"> & {
    contentWidth?: "design-default" | "fixed" | "full";
    backgroundColor?: string;
    contentBackgroundColor?: string;
    formBackgroundColor?: string;
    enableContentRadius?: boolean;
    contentRadius?: number;
    enableFormRadius?: boolean;
    formRadiusMode?: "design-default" | "custom";
    formRadius?: number;
    children?: ReactNode;
    ref?: Ref<HTMLElement>;
  };

export default function Newsletter({
  contentWidth = "design-default",
  verticalPadding = "design-default",
  backgroundColor = NEWSLETTER_DEFAULTS.backgroundColor,
  contentBackgroundColor = NEWSLETTER_DEFAULTS.contentBackgroundColor,
  formBackgroundColor = NEWSLETTER_DEFAULTS.formBackgroundColor,
  enableContentRadius = true,
  contentRadius = NEWSLETTER_DEFAULTS.contentRadius,
  enableFormRadius = true,
  formRadiusMode = "design-default",
  formRadius = NEWSLETTER_DEFAULTS.formRadius,
  children,
  className,
  ref,
  ...rest
}: NewsletterProps) {
  let instance = useItemInstance();
  let savedChildren = instance?.getSnapShot().children;
  let intro: ReactNode[] = [];
  let form: ReactNode[] = [];

  if (!(Array.isArray(savedChildren) && savedChildren.length === 0)) {
    // Group SDK item references without replacing the editable block elements.
    Children.forEach(children, (child) => {
      if (!isValidElement<{ id?: string }>(child) || !child.props.id) return;
      let type = instance?.weaverse.itemInstances.get(child.props.id)?.data
        .type;
      (type === NEWSLETTER_FORM_TYPE ? form : intro).push(child);
    });
  }

  let style: CSSProperties &
    Record<`--newsletter-${string}`, string | undefined> = {
    backgroundColor,
    "--newsletter-content-background": contentBackgroundColor,
    "--newsletter-form-background": formBackgroundColor,
    "--newsletter-content-radius": enableContentRadius
      ? `${contentRadius}px`
      : "0px",
    "--newsletter-form-radius": enableFormRadius
      ? formRadiusMode === "custom"
        ? `${formRadius}px`
        : undefined
      : "0px",
  };

  return (
    <section
      {...elementAttributes(rest)}
      ref={ref}
      className={cn(
        "soundx-newsletter text-text-inverse",
        SECTION_VERTICAL_PADDING[verticalPadding],
        className,
      )}
      style={style}
    >
      <div className="soundx-newsletter-card" data-content-width={contentWidth}>
        {intro.length > 0 && (
          <div className="soundx-newsletter-intro">{intro}</div>
        )}
        {form}
      </div>
    </section>
  );
}

export { schema } from "./schema";
