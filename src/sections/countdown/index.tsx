"use client";

import { useItemInstance } from "@weaverse/hydrogen/next";
import { getImageProps } from "next/image";
import {
  Children,
  isValidElement,
  type ReactNode,
  type Ref,
  useMemo,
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
import {
  COUNTDOWN_TIMER_STATE,
  CountdownButton,
  CountdownHeading,
  CountdownParagraph,
  CountdownTimer,
} from "./blocks";
import { useCountdownSeconds } from "./clock";
import { resolveCountdownDeadline } from "./schedule";
import {
  COUNTDOWN_BLOCK_TYPES,
  COUNTDOWN_DEFAULTS,
  type CountdownExpiration,
  type CountdownLayout,
} from "./schema";
import "./countdown.css";

type CountdownImage = { url?: string; altText?: string };

type CountdownProps = WeaverseElementProps &
  SectionLayoutProps & {
    layout?: CountdownLayout;
    heading?: string;
    headingLevel?: string;
    useContentBlocks?: boolean;
    children?: ReactNode;
    ref?: Ref<HTMLElement>;
    description?: string;
    endDate?: string | number;
    endTime?: string;
    timeZone?: string;
    expiredBehavior?: CountdownExpiration;
    desktopImage?: CountdownImage;
    mobileImage?: CountdownImage;
    buttonLabel?: string;
    buttonUrl?: string;
  };

const SOUNDBAR = "/sections/countdown/soundbar.png";
const HEADPHONES = "/sections/countdown/headphones.png";
const SAMPLE_SECONDS = 12 * 3600 + 59 * 60 + 59;

function CountdownMedia({
  split,
  desktopImage,
  mobileImage,
}: {
  split: boolean;
  desktopImage?: CountdownImage;
  mobileImage?: CountdownImage;
}) {
  let desktop = desktopImage?.url || (split ? SOUNDBAR : HEADPHONES);
  let mobile = mobileImage?.url || desktop;
  let sizes = split
    ? "(min-width: 1400px) 648px, (min-width: 1024px) calc(50vw - 52px), (min-width: 768px) calc(50vw - 24px), calc(100vw - 40px)"
    : "100vw";
  let alt = split ? desktopImage?.altText || mobileImage?.altText || "" : "";
  let { props: image } = getImageProps({
    src: desktop,
    alt,
    fill: true,
    sizes,
    unoptimized: Boolean(desktopImage?.url),
  });
  let mobileProps = getImageProps({
    src: mobile,
    alt: "",
    fill: true,
    sizes,
    unoptimized: Boolean(mobileImage?.url || desktopImage?.url),
  }).props;

  return (
    <picture className="soundx-countdown-media">
      {mobile !== desktop && (
        <source
          media="(width < 1024px)"
          srcSet={mobileProps.srcSet || mobileProps.src}
          sizes={mobileProps.sizes}
        />
      )}
      <img {...image} alt={alt} />
    </picture>
  );
}

export default function Countdown({
  layout = COUNTDOWN_DEFAULTS.layout,
  contentWidth = "design-default",
  verticalPadding = "design-default",
  heading = COUNTDOWN_DEFAULTS.heading,
  headingLevel,
  useContentBlocks = false,
  children,
  ref,
  description = COUNTDOWN_DEFAULTS.description,
  endDate = COUNTDOWN_DEFAULTS.endDate,
  endTime = COUNTDOWN_DEFAULTS.endTime,
  timeZone = COUNTDOWN_DEFAULTS.timeZone,
  expiredBehavior = COUNTDOWN_DEFAULTS.expiredBehavior,
  desktopImage,
  mobileImage,
  buttonLabel = COUNTDOWN_DEFAULTS.buttonLabel,
  buttonUrl = COUNTDOWN_DEFAULTS.buttonUrl,
  className,
  ...rest
}: CountdownProps) {
  let instance = useItemInstance();
  let studio =
    instance?.weaverse.isDesignMode || instance?.weaverse.isPreviewMode;
  let deadline = useMemo(
    () => resolveCountdownDeadline(endDate, endTime, timeZone),
    [endDate, endTime, timeZone],
  );
  let remaining = useCountdownSeconds(deadline);
  let bar = layout === "bar";
  let timerState = {
    visible: Boolean(deadline !== null || studio),
    seconds:
      deadline === null && studio
        ? SAMPLE_SECONDS + (bar ? 10 * 86400 : 0)
        : remaining,
    showDays: bar,
  };
  let offer: ReactNode;
  let barTimer: ReactNode;
  if (useContentBlocks) {
    // The SDK falls back to childIds even when the authored links are empty.
    let blocks = Children.toArray(
      instance?.getSnapShot().children?.length === 0 ? undefined : children,
    );
    if (bar) {
      let contentBlocks: ReactNode[] = [];
      for (let block of blocks) {
        // The SDK supplies the item ID on each child wrapper's props.
        let id = isValidElement<{ id?: string }>(block)
          ? block.props.id
          : undefined;
        let type = id && instance?.weaverse.itemInstances.get(id)?.data.type;
        if (type === COUNTDOWN_BLOCK_TYPES.timer) barTimer = block;
        else contentBlocks.push(block);
      }
      offer = contentBlocks;
    } else {
      offer = blocks;
    }
  } else {
    let timer = <CountdownTimer />;
    barTimer = bar ? timer : null;
    offer = (
      <>
        <CountdownHeading content={heading} headingLevel={headingLevel} />
        {!bar && timer}
        <CountdownParagraph content={description} />
        <CountdownButton label={buttonLabel} url={buttonUrl} />
      </>
    );
  }

  return (
    <section
      {...elementAttributes(rest)}
      ref={ref}
      className={cn(
        "soundx-countdown",
        SECTION_VERTICAL_PADDING[verticalPadding],
        className,
      )}
      data-countdown-layout={layout}
      data-content-width={contentWidth}
      data-content-blocks={useContentBlocks || undefined}
      hidden={!studio && remaining === 0 && expiredBehavior === "hide-section"}
    >
      <div className="soundx-countdown-frame">
        {!bar && (
          <CountdownMedia
            split={layout === "image-beside"}
            desktopImage={desktopImage}
            mobileImage={mobileImage}
          />
        )}
        <COUNTDOWN_TIMER_STATE.Provider value={timerState}>
          <div className="soundx-countdown-offer">{offer}</div>
          {barTimer}
        </COUNTDOWN_TIMER_STATE.Provider>
      </div>
    </section>
  );
}

export { schema } from "./schema";
