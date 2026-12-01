"use client";

import { useItemInstance } from "@weaverse/hydrogen/next";
import {
  Children,
  type CSSProperties,
  isValidElement,
  type ReactNode,
  type Ref,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { STATIC_CONTENT } from "@/lib/i18n/static-content";
import {
  SECTION_VERTICAL_PADDING,
  type SectionLayoutProps,
} from "@/sections/section-layout";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import ArticleItem from "./article-item";
import { ArticlesHeading, ArticlesViewAll } from "./blocks";
import { ARTICLES_CONTEXT, type ArticlesSettings } from "./context";
import {
  ARTICLES_BLOCK_TYPES,
  DEFAULT_ARTICLES_METADATA_COLOR,
} from "./schema";
import "./articles.css";

type ArticlesProps = WeaverseElementProps &
  SectionLayoutProps &
  ArticlesSettings & {
    articleLimit?: number;
    heading?: string;
    headingLevel?: string;
    useContentBlocks?: boolean;
    metadataColor?: string;
    showViewAll?: boolean;
    viewAllLabel?: string;
    viewAllUrl?: string;
    children?: ReactNode;
    ref?: Ref<HTMLElement>;
  };

export default function Articles({
  heading,
  headingLevel,
  useContentBlocks = false,
  metadataColor,
  articleLimit,
  showViewAll,
  viewAllLabel,
  viewAllUrl,
  layout = "grid",
  contentWidth = "design-default",
  verticalPadding = "design-default",
  showDate,
  showReadingTime,
  showExcerpt,
  readMoreLabel,
  articleTitleHeadingLevel,
  children,
  className,
  ref,
  ...rest
}: ArticlesProps) {
  let instance = useItemInstance();
  let items: ReactNode[] = [];
  let headingBlock: ReactNode = null;
  let viewAllBlock: ReactNode = null;
  Children.forEach(children, (child) => {
    if (!isValidElement<{ id?: string }>(child)) return;
    if (instance?.data.children?.length === 0) return;
    let block = child.props.id
      ? instance?.weaverse.itemInstances.get(child.props.id)
      : undefined;
    let type = block?.data.type;
    if (
      type === ARTICLES_BLOCK_TYPES.item ||
      type === "article-item" ||
      (!instance && child.type === ArticleItem)
    ) {
      items.push(child);
    } else if (useContentBlocks && type === ARTICLES_BLOCK_TYPES.heading) {
      headingBlock ??= child;
    } else if (useContentBlocks && type === ARTICLES_BLOCK_TYPES.viewAll) {
      viewAllBlock ??= child;
    }
  });

  let count =
    typeof articleLimit === "number" && Number.isFinite(articleLimit)
      ? Math.min(4, Math.max(1, Math.floor(articleLimit)))
      : undefined;
  let list = useRef<HTMLDivElement>(null);
  let frame = useRef<number | null>(null);
  let [navigation, setNavigation] = useState({ previous: false, next: false });
  let stop = useCallback(() => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    if (list.current) delete list.current.dataset.articleAnimating;
  }, []);
  useEffect(() => {
    let node = list.current;
    if (!node) return;
    let update = () => {
      let max =
        layout === "grid" && (count === undefined || count > 2)
          ? Math.max(0, node.scrollWidth - node.clientWidth)
          : 0;
      let previous = max > 2 && node.scrollLeft > 2;
      let next = max > 2 && node.scrollLeft < max - 2;
      setNavigation((current) =>
        current.previous === previous && current.next === next
          ? current
          : { previous, next },
      );
    };
    let resize = new ResizeObserver(() => {
      stop();
      update();
    });
    resize.observe(node);
    let mutation = new MutationObserver(update);
    mutation.observe(node, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["hidden", "class", "style", "data-article-ready"],
    });
    node.addEventListener("scroll", update, { passive: true });
    node.addEventListener("pointerdown", stop);
    node.addEventListener("wheel", stop, { passive: true });
    node.addEventListener("keydown", stop);
    update();
    return () => {
      node.removeEventListener("pointerdown", stop);
      node.removeEventListener("wheel", stop);
      node.removeEventListener("keydown", stop);
      resize.disconnect();
      mutation.disconnect();
      node.removeEventListener("scroll", update);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = null;
      delete node.dataset.articleAnimating;
    };
  }, [count, layout, stop]);
  let move = (direction: number) => {
    let node = list.current;
    if (!node) return;
    stop();
    let start = node.scrollLeft;
    let max = Math.max(0, node.scrollWidth - node.clientWidth);
    let gap = Number.parseFloat(getComputedStyle(node).columnGap) || 0;
    let target = Math.min(
      max,
      Math.max(0, start + direction * (node.clientWidth + gap)),
    );
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.scrollTo({ left: target, behavior: "instant" });
      return;
    }
    let started = performance.now();
    node.dataset.articleAnimating = "true";
    let tick = (now: number) => {
      let progress = Math.min(1, (now - started) / 500);
      let eased = 1 - (1 - progress) ** 3;
      node.scrollTo({
        left: start + (target - start) * eased,
        behavior: "instant",
      });
      if (progress < 1) frame.current = requestAnimationFrame(tick);
      else {
        frame.current = null;
        delete node.dataset.articleAnimating;
      }
    };
    frame.current = requestAnimationFrame(tick);
  };
  return (
    <section
      {...elementAttributes(rest)}
      ref={ref}
      className={cn(
        "soundx-articles",
        SECTION_VERTICAL_PADDING[verticalPadding],
        className,
      )}
      data-articles-layout={layout}
      data-articles-count={count}
      data-content-width={contentWidth}
      style={
        layout === "grid"
          ? ({
              "--articles-metadata-color":
                metadataColor?.trim() || DEFAULT_ARTICLES_METADATA_COLOR,
            } as CSSProperties)
          : undefined
      }
    >
      <div className="soundx-articles-container">
        <header className="soundx-articles-heading">
          {useContentBlocks ? (
            headingBlock
          ) : (
            <ArticlesHeading content={heading} headingLevel={headingLevel} />
          )}
          {showViewAll &&
            (useContentBlocks ? (
              viewAllBlock
            ) : (
              <ArticlesViewAll label={viewAllLabel} url={viewAllUrl} />
            ))}
        </header>
        <ARTICLES_CONTEXT.Provider
          value={{
            layout,
            showDate,
            showReadingTime,
            showExcerpt,
            readMoreLabel,
            articleTitleHeadingLevel,
          }}
        >
          <div className="soundx-articles-content">
            <div ref={list} className="soundx-articles-list">
              {items}
            </div>
            {layout === "grid" && (count === undefined || count > 2) && (
              <div className="soundx-articles-navigation">
                <Button
                  size="icon"
                  variant="secondary"
                  withBorder={false}
                  className="soundx-articles-nav"
                  data-available={navigation.previous}
                  aria-hidden={!navigation.previous}
                  disabled={!navigation.previous}
                  aria-label={STATIC_CONTENT.articles.previous}
                  onClick={() => move(-1)}
                >
                  {/* biome-ignore lint/performance/noImgElement: Local Figma SVG has fixed native dimensions. */}
                  <img
                    src="/icons/articles-arrow-left.svg"
                    alt=""
                    width={20}
                    height={20}
                  />
                </Button>
                <Button
                  size="icon"
                  variant="secondary"
                  withBorder={false}
                  className="soundx-articles-nav"
                  data-available={navigation.next}
                  aria-hidden={!navigation.next}
                  disabled={!navigation.next}
                  aria-label={STATIC_CONTENT.articles.next}
                  onClick={() => move(1)}
                >
                  {/* biome-ignore lint/performance/noImgElement: Local Figma SVG has fixed native dimensions. */}
                  <img
                    src="/icons/articles-arrow-left.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="rotate-180"
                  />
                </Button>
              </div>
            )}
          </div>
        </ARTICLES_CONTEXT.Provider>
      </div>
    </section>
  );
}
export { schema } from "./schema";
