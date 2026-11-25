"use client";

import type { WeaverseImage } from "@weaverse/hydrogen/next";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { SectionAction } from "@/sections/section-action";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

import { VIDEO_POSTERS } from "./schema";
import "./video.css";

type VideoProps = WeaverseElementProps & {
  layout?: "contained" | "full-width";
  enableRadius?: boolean;
  cornerRadius?: number;
  video?: { url: string };
  poster?: WeaverseImage;
  mobilePoster?: WeaverseImage;
  eyebrow?: string;
  heading?: string;
  description?: string;
  buttonLabel?: string;
  buttonUrl?: string;
};

function BackgroundVideo({ src }: { src: string }) {
  let videoRef = useRef<HTMLVideoElement>(null);
  let [playing, setPlaying] = useState(false);

  useEffect(() => {
    let video = videoRef.current;
    if (!video) return;

    let preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function syncPlayback() {
      if (!video) return;
      if (preference.matches) {
        video.pause();
      } else {
        void video.play().catch(() => {
          // The poster remains visible if autoplay is blocked.
        });
      }
    }

    syncPlayback();
    preference.addEventListener("change", syncPlayback);
    return () => preference.removeEventListener("change", syncPlayback);
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      onPlaying={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      onError={() => setPlaying(false)}
      className={cn(
        "absolute inset-0 size-full object-cover motion-reduce:hidden",
        !playing && "invisible",
      )}
    />
  );
}

export default function Video({
  layout = "contained",
  enableRadius,
  cornerRadius,
  video,
  poster,
  mobilePoster,
  eyebrow,
  heading,
  description,
  buttonLabel,
  buttonUrl,
  className,
  ...rest
}: VideoProps) {
  let fullWidth = layout === "full-width";
  let image = poster?.url
    ? poster
    : mobilePoster?.url
      ? mobilePoster
      : VIDEO_POSTERS[layout];
  let videoUrl = video?.url?.trim();
  let label = buttonLabel?.trim();
  let href = buttonUrl?.trim();
  let radius =
    enableRadius &&
    typeof cornerRadius === "number" &&
    Number.isFinite(cornerRadius)
      ? Math.min(40, Math.max(0, cornerRadius))
      : undefined;

  let frame = (
    <div
      className={cn(
        "soundx-video-frame relative isolate grid place-items-center overflow-hidden bg-text-main py-10 text-center text-text-inverse",
        fullWidth ? "px-4" : "grid-cols-1 md:px-4",
      )}
      style={radius === undefined ? undefined : { borderRadius: radius }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        {image?.url && (
          <picture>
            {poster?.url && mobilePoster?.url && (
              <source media="(width < 768px)" srcSet={mobilePoster.url} />
            )}
            <img
              src={image.url}
              alt=""
              width={image.width}
              height={image.height}
              className="absolute inset-0 size-full object-cover"
            />
          </picture>
        )}
        {videoUrl && <BackgroundVideo key={videoUrl} src={videoUrl} />}
        {(videoUrl || image?.url) && (
          <div className="absolute inset-0 bg-media-overlay/25" />
        )}
      </div>
      <div
        className={cn(
          "flex w-full flex-col items-center",
          fullWidth ? "gap-10 px-1" : "max-w-[472px] gap-6",
        )}
      >
        <div className="flex w-full flex-col items-center gap-6">
          {(heading || (fullWidth && eyebrow)) && (
            <div className="flex w-full flex-col items-center gap-2">
              {fullWidth && eyebrow && (
                <p className="font-heading text-heading-title">{eyebrow}</p>
              )}
              {heading && (
                <h2
                  className={cn(
                    "wrap-break-word font-heading text-heading-h3",
                    fullWidth ? "md:text-heading-h2" : "max-w-full",
                  )}
                >
                  {heading}
                </h2>
              )}
            </div>
          )}
          {description && (
            <p
              className={cn(
                "wrap-break-word font-sans",
                fullWidth
                  ? "max-w-[480px] text-ui-base-medium"
                  : "max-w-full text-ui-base",
              )}
            >
              {description}
            </p>
          )}
        </div>
        {label && (
          <SectionAction
            href={href}
            variant="secondary"
            withBorder={false}
            className={cn(
              "duration-300",
              !fullWidth &&
                "max-md:max-w-full max-md:wrap-anywhere max-md:whitespace-normal",
            )}
          >
            {label}
          </SectionAction>
        )}
      </div>
    </div>
  );

  return (
    <section
      {...elementAttributes(rest)}
      data-video-layout={layout}
      className={cn(
        "soundx-video",
        fullWidth ? "py-12 min-[1024px]:py-20" : "md:py-14 min-[64rem]:py-20",
        className,
      )}
    >
      {fullWidth ? (
        frame
      ) : (
        <div className="soundx-video-container mx-auto w-full min-[64rem]:max-w-page min-[64rem]:px-8">
          {frame}
        </div>
      )}
    </section>
  );
}

export { schema } from "./schema";
