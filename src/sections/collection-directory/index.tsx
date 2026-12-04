import { type Ref, useContext } from "react";

import { cn } from "@/lib/cn";
import type { CollectionDirectoryTile } from "@/lib/storefront/collection-directory";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";

import { CollectionTile } from "./collection-tile";
import { CollectionDirectoryMessage } from "./copy";
import { COLLECTION_DIRECTORY_CONTEXT } from "./data-context";
import "./collection-directory.css";

type CollectionDirectoryProps = WeaverseElementProps & {
  contentWidth?: "fixed" | "full-width";
  verticalPadding?: "design-default" | "small" | "large";
  ref?: Ref<HTMLDivElement>;
};

function CollectionDirectoryGrid({
  tiles,
}: {
  tiles: CollectionDirectoryTile[];
}) {
  return (
    // biome-ignore lint/a11y/noRedundantRoles: Safari drops list semantics after Tailwind removes the markers.
    <ul className="soundx-collection-directory__grid" role="list">
      {tiles.map((tile) => (
        <li className="soundx-collection-directory__item" key={tile.id}>
          <CollectionTile {...tile} />
        </li>
      ))}
    </ul>
  );
}

export default function CollectionDirectory({
  contentWidth,
  verticalPadding,
  className,
  ref,
  ...rest
}: CollectionDirectoryProps) {
  let directory = useContext(COLLECTION_DIRECTORY_CONTEXT);
  let content: React.ReactNode;

  if (!directory) {
    content = <CollectionDirectoryMessage state="preview" />;
  } else if (directory.status === "error") {
    content = <CollectionDirectoryMessage state="error" />;
  } else if (directory.tiles.length === 0) {
    content = <CollectionDirectoryMessage state="empty" />;
  } else {
    content = <CollectionDirectoryGrid tiles={directory.tiles} />;
  }

  return (
    <div
      {...elementAttributes(rest)}
      className={cn(
        "soundx-collection-directory",
        verticalPadding === "small" && "soundx-collection-directory--small",
        verticalPadding === "large" && "soundx-collection-directory--large",
        className,
      )}
      data-content-width={
        contentWidth === "full-width" ? contentWidth : undefined
      }
      ref={ref}
    >
      {content}
    </div>
  );
}

export { schema } from "./schema";
