import Image from "next/image";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { ProductRating } from "@/components/ui/product-card";
import type { loadFeaturedProduct } from "./loader";
import { ProductGallery } from "./product-gallery";

type SpecificationsData = Extract<
  Awaited<ReturnType<typeof loadFeaturedProduct>>,
  { layout: "specifications" }
>;

export function FeaturedProductSpecifications({
  product,
  heading,
  description,
  shopNowLabel,
  specificationsNote,
  images,
  children,
}: {
  product: SpecificationsData;
  heading?: string;
  description?: string;
  shopNowLabel?: string;
  specificationsNote?: string;
  images?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <>
      {(heading || description) && (
        <header className="soundx-featured-header">
          {heading && (
            <h2 className="font-heading text-heading-h4">{heading}</h2>
          )}
          {description && <p>{description}</p>}
        </header>
      )}
      <div className="soundx-featured-specs">
        <div>
          <ProductGallery fallbackImages={product.images}>
            {images}
          </ProductGallery>
          <div className="soundx-featured-summary">
            <div>
              {product.title && <h3>{product.title}</h3>}
              {product.rating && <ProductRating {...product.rating} />}
              <p>{product.formattedPrice}</p>
            </div>
            {shopNowLabel && (
              <Button href={product.href} size="sm">
                {shopNowLabel}
              </Button>
            )}
          </div>
        </div>
        <div className="soundx-featured-groups">
          {children}
          {specificationsNote && (
            <p className="soundx-featured-note">
              <Image
                src="/icons/featured-product/shield-check.svg"
                alt=""
                width={20}
                height={20}
              />
              <span>{specificationsNote}</span>
            </p>
          )}
        </div>
      </div>
    </>
  );
}
