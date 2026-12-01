import { tryParseUrl } from "@/lib/url";

type GalleryImage = { url: string; altText?: string | null };

type Variant = {
  image?: GalleryImage | null;
  selectedOptions: { name: string; value: string }[];
};

export function isFinishOption(name: string) {
  return /^(colou?r|finish|màu(?: sắc)?)$/iu.test(name.trim());
}

export function getVariantGallery(
  images: GalleryImage[],
  variants: Variant[],
  variant?: Variant,
  featuredImage?: GalleryImage | null,
) {
  images = images.filter(({ url }) => url.trim());
  let featured = featuredImage?.url.trim() ? [featuredImage] : [];
  let catalog = images.length ? images : featured;
  let selectedImage = variant?.image?.url.trim() ? variant.image : undefined;
  let finish = variant?.selectedOptions.find(({ name }) =>
    isFinishOption(name),
  );
  if (!finish) {
    if (variants.length > 1 && selectedImage) return [selectedImage];
    return catalog.length ? catalog : selectedImage ? [selectedImage] : [];
  }

  let finishKey = finish.value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  let matching = images.filter(({ url }) => {
    let filename = tryParseUrl(url)?.pathname.split("/").at(-1) ?? "";
    let stem = filename.toLowerCase().split(/-angle-\d+\.[a-z0-9]+$/)[0];
    return Boolean(
      finishKey &&
        stem !== filename.toLowerCase() &&
        stem.endsWith(`-${finishKey}`),
    );
  });
  if (matching.length) return matching;

  let otherFinishUrls = new Set(
    variants.flatMap((entry) =>
      entry.image &&
      entry.selectedOptions.some(
        ({ name, value }) => name === finish.name && value !== finish.value,
      )
        ? [entry.image.url]
        : [],
    ),
  );
  let ownImages = new Map<string, GalleryImage>();
  for (let entry of [variant, ...variants]) {
    if (
      entry?.image?.url.trim() &&
      !otherFinishUrls.has(entry.image.url) &&
      entry.selectedOptions.some(
        ({ name, value }) => name === finish.name && value === finish.value,
      )
    ) {
      ownImages.set(entry.image.url, entry.image);
    }
  }
  if (ownImages.size) return [...ownImages.values()];
  if (selectedImage) return [selectedImage];
  return featured.length ? featured : catalog;
}
