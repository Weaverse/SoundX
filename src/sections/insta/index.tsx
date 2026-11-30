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
import { InstaFollow, InstaHeading, InstaItem, useInstaEditor } from "./blocks";
import { InstaGallery } from "./gallery";
import { DEFAULT_ICON_COLOR, INSTA_TYPES } from "./schema";
import "./insta.css";

export default function Insta({
  children,
  className,
  instagramIconColor,
  verticalPadding = "design-default",
  ref,
  ...rest
}: WeaverseElementProps &
  Pick<SectionLayoutProps, "verticalPadding"> & {
    children?: ReactNode;
    instagramIconColor?: string;
    ref?: Ref<HTMLElement>;
  }) {
  let instance = useItemInstance();
  let editable = useInstaEditor();
  let header: ReactNode[] = [];
  let photos: ReactNode[] = [];
  if (instance?.data.children?.length !== 0) {
    Children.forEach(children, (child) => {
      if (!isValidElement<{ id?: string }>(child)) return;
      let type =
        child.props.id &&
        instance?.weaverse.itemInstances.get(child.props.id)?.data.type;
      if (
        type === INSTA_TYPES.item ||
        (!instance && child.type === InstaItem)
      ) {
        photos.push(child);
      } else if (
        type === INSTA_TYPES.heading ||
        type === INSTA_TYPES.follow ||
        (!instance &&
          (child.type === InstaHeading || child.type === InstaFollow))
      ) {
        header.push(child);
      }
    });
  }

  return (
    <section
      {...elementAttributes(rest)}
      ref={ref}
      className={cn(
        "soundx-insta min-w-0 text-text-main",
        SECTION_VERTICAL_PADDING[verticalPadding],
        className,
      )}
      style={
        {
          "--insta-icon-color":
            instagramIconColor?.trim() || DEFAULT_ICON_COLOR,
        } as CSSProperties
      }
    >
      <InstaGallery editable={editable} header={header}>
        {photos.length ? photos : null}
      </InstaGallery>
    </section>
  );
}

export { schema } from "./schema";
