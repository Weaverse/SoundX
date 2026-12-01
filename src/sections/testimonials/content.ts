import { testimonialPreview } from "./preview";
import { TESTIMONIAL_DEFAULTS, type TestimonialsLayout } from "./schema";

export type Testimonial = {
  id: string;
  image?: { src: string; alt: string };
  imageLabel: string;
  imageLabelColor: string;
  quote: string;
  author: string;
  rating: number;
};

type Fields = {
  id: string;
  image?: { url?: string; altText?: string };
  imageAlt?: string;
  imageLabel?: string;
  imageLabelColor?: string;
  quote?: string;
  author?: string;
  rating?: number | string;
  previewKey?: string;
};

export function resolveTestimonial(
  fields: Fields,
  layout: TestimonialsLayout,
  preview: boolean,
): Testimonial | undefined {
  let src = fields.image?.url?.trim();
  let alt = fields.imageAlt?.trim() || fields.image?.altText?.trim() || "";
  let imageLabel = fields.imageLabel?.trim() || "";
  let imageLabelColor =
    fields.imageLabelColor?.trim() || TESTIMONIAL_DEFAULTS.imageLabelColor;
  let author = fields.author?.trim() || "";
  let quote = fields.quote?.trim() || "";
  let value = Number(fields.rating ?? TESTIMONIAL_DEFAULTS.rating);
  let rating = Number.isFinite(value)
    ? Math.min(5, Math.max(0, Math.round(value)))
    : 0;

  if (quote) {
    return {
      id: fields.id,
      image: src ? { src, alt } : undefined,
      imageLabel,
      imageLabelColor,
      author,
      quote,
      rating,
    };
  }

  if (
    preview &&
    fields.previewKey &&
    !src &&
    !alt &&
    !imageLabel &&
    !author &&
    !rating &&
    imageLabelColor.toUpperCase() === TESTIMONIAL_DEFAULTS.imageLabelColor
  ) {
    let sample = testimonialPreview(fields.previewKey, layout);
    if (sample) return { id: fields.id, imageLabelColor, ...sample };
  }
}

export function resolveActiveTestimonial(
  ids: string[],
  selectedId: string | null | undefined,
  previewDefaultId?: string,
) {
  if (selectedId && ids.includes(selectedId)) return selectedId;
  if (
    selectedId === undefined &&
    previewDefaultId &&
    ids.includes(previewDefaultId)
  ) {
    return previewDefaultId;
  }
  return ids[0];
}
