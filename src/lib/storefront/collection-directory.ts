export type CollectionDirectoryTile = {
  id: string;
  handle: string;
  title: string;
  image: { url: string; altText: string | null } | null;
};

export type CollectionDirectoryData =
  | { status: "ready"; tiles: CollectionDirectoryTile[] }
  | { status: "error" };
