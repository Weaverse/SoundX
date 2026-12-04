import { Children, type ReactNode, type Ref } from "react";

import { cn } from "@/lib/cn";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

import "./ads.css";

type AdsProps = WeaverseElementProps & {
  children?: ReactNode;
  contentWidth?: "fixed" | "full-width";
  verticalPadding?: "design-default" | "small" | "large";
  roundedCorners?: boolean;
  hoverZoom?: boolean;
  ref?: Ref<HTMLDivElement>;
};

export default function Ads({
  children,
  contentWidth,
  verticalPadding,
  roundedCorners,
  hoverZoom,
  className,
  ref,
  ...rest
}: AdsProps) {
  let banners = Children.toArray(children);

  return (
    <div
      {...elementAttributes(rest)}
      ref={ref}
      className={cn("soundx-ads", className)}
      data-content-width={contentWidth}
      data-padding={verticalPadding}
      data-rounded-corners={roundedCorners}
      data-hover-zoom={hoverZoom}
    >
      {banners.length > 0 && (
        <div className="soundx-ads__grid soundx-ads__grid--lead">
          {banners.slice(0, 3)}
        </div>
      )}
      {banners.length > 3 && (
        <div className="soundx-ads__grid">{banners.slice(3)}</div>
      )}
    </div>
  );
}

export { schema } from "./schema";
