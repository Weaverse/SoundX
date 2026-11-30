"use client";

import { useItemInstance, type WeaverseImage } from "@weaverse/hydrogen/next";
import {
  Children,
  isValidElement,
  type ReactNode,
  type Ref,
  useEffect,
  useState,
} from "react";
import { cn } from "@/lib/cn";
import { STATIC_CONTENT } from "@/lib/i18n/static-content";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import {
  ContactFormHeading,
  ContactFormParagraph,
  ContactFormSubmit,
  SUBMIT_READY,
} from "./blocks";
import FormField from "./form-field";
import {
  CONTACT_FORM_BLOCK_TYPES,
  CONTACT_FORM_FIELDS,
  CONTACT_FORM_LAYOUT_DEFAULTS,
} from "./schema";
import "./contact-form.css";

const PAGE_GUTTER_CLASSES =
  "px-page-mobile md:max-[1024px]:px-page-tablet min-[1024px]:px-page-desktop";

const CONTENT_WIDTH_CLASSES = {
  "design-default": "mx-auto max-w-[1440px] min-[1024px]:px-page-desktop",
  full: "",
  stretch: PAGE_GUTTER_CLASSES,
  fixed: `mx-auto max-w-page ${PAGE_GUTTER_CLASSES}`,
};

const VERTICAL_PADDING_CLASSES = {
  "design-default": "min-[1024px]:py-section-wide",
  none: "py-0",
  small: "py-4 md:max-[1024px]:py-6 min-[1024px]:py-8",
  medium: "py-8 md:max-[1024px]:py-12 min-[1024px]:py-16",
  large: "py-12 md:max-[1024px]:py-24 min-[1024px]:py-32",
};

type ContactFormProps = WeaverseElementProps & {
  layout?: "form-only" | "image-and-form";
  contentWidth?: keyof typeof CONTENT_WIDTH_CLASSES;
  verticalPadding?: keyof typeof VERTICAL_PADDING_CLASSES;
  sectionBackground?: string | null;
  formBackground?: string | null;
  enableRadius?: boolean;
  cornerRadius?: number;
  image?: Partial<WeaverseImage> | null;
  imageAltText?: string;
  imagePosition?: string;
  heading?: string;
  headingLevel?: string;
  description?: string;
  useContentBlocks?: boolean;
  useFieldBlocks?: boolean;
  children?: ReactNode;
  namePlaceholder?: string;
  emailPlaceholder?: string;
  phonePlaceholder?: string;
  companyPlaceholder?: string;
  messagePlaceholder?: string;
  submitLabel?: string;
  ref?: Ref<HTMLElement>;
};

export default function ContactForm({
  layout = CONTACT_FORM_LAYOUT_DEFAULTS.layout,
  contentWidth = CONTACT_FORM_LAYOUT_DEFAULTS.contentWidth,
  verticalPadding = CONTACT_FORM_LAYOUT_DEFAULTS.verticalPadding,
  sectionBackground = CONTACT_FORM_LAYOUT_DEFAULTS.sectionBackground,
  formBackground = CONTACT_FORM_LAYOUT_DEFAULTS.formBackground,
  enableRadius = CONTACT_FORM_LAYOUT_DEFAULTS.enableRadius,
  cornerRadius = CONTACT_FORM_LAYOUT_DEFAULTS.cornerRadius,
  image,
  imageAltText,
  imagePosition = CONTACT_FORM_LAYOUT_DEFAULTS.imagePosition,
  heading,
  headingLevel,
  description,
  useContentBlocks = false,
  useFieldBlocks = false,
  children,
  namePlaceholder,
  emailPlaceholder,
  phonePlaceholder,
  companyPlaceholder,
  messagePlaceholder,
  submitLabel,
  className,
  ref,
  ...rest
}: ContactFormProps) {
  let legacyPlaceholders = {
    namePlaceholder,
    emailPlaceholder,
    phonePlaceholder,
    companyPlaceholder,
    messagePlaceholder,
  };
  let [ready, setReady] = useState(false);
  let instance = useItemInstance();
  let formOnly = layout === "form-only";
  let blockMode = useContentBlocks === true;
  let visibleImage = formOnly ? null : image;
  let defaultWidth = contentWidth === "design-default";

  let headingBlock: ReactNode;
  let paragraphBlock: ReactNode;
  let submitBlock: ReactNode;
  // The SDK falls back to childIds for an empty children array. An explicit
  // empty array is authoritative, while older payloads may only have childIds.
  let savedChildren = instance?.getSnapShot().children;
  let fields = Children.map(
    Array.isArray(savedChildren) && savedChildren.length === 0
      ? null
      : children,
    (child) => {
      if (!isValidElement<{ id?: string }>(child)) return null;
      let type =
        instance && child.props.id
          ? instance.weaverse.itemInstances.get(child.props.id)?.data.type
          : undefined;

      if (type === CONTACT_FORM_BLOCK_TYPES.field || child.type === FormField) {
        return child;
      }
      if (
        type === CONTACT_FORM_BLOCK_TYPES.heading ||
        child.type === ContactFormHeading
      ) {
        headingBlock ??= child;
      }
      if (
        type === CONTACT_FORM_BLOCK_TYPES.paragraph ||
        child.type === ContactFormParagraph
      ) {
        paragraphBlock ??= child;
      }
      if (
        type === CONTACT_FORM_BLOCK_TYPES.submit ||
        child.type === ContactFormSubmit
      ) {
        submitBlock ??= child;
      }
      return null;
    },
  );
  let headingContent = blockMode
    ? headingBlock
    : heading && (
        <ContactFormHeading content={heading} headingLevel={headingLevel} />
      );
  let paragraphContent = blockMode
    ? paragraphBlock
    : description && <ContactFormParagraph content={description} />;

  // Keep native submission blocked until the client can cancel it.
  useEffect(() => setReady(true), []);

  return (
    <section
      {...elementAttributes(rest)}
      ref={ref}
      className={cn(
        "bg-surface-light text-text-main",
        formOnly && verticalPadding === "design-default"
          ? "md:py-section-wide"
          : VERTICAL_PADDING_CLASSES[verticalPadding],
        className,
      )}
      style={{ backgroundColor: sectionBackground?.trim() || undefined }}
    >
      <div
        className={cn(
          "w-full",
          formOnly && defaultWidth
            ? "md:max-[1024px]:px-page-tablet min-[1024px]:px-page-desktop"
            : CONTENT_WIDTH_CLASSES[contentWidth],
        )}
      >
        <div
          className={cn(
            "bg-background",
            enableRadius
              ? "overflow-hidden"
              : formOnly
                ? "md:overflow-hidden md:rounded-md"
                : "min-[1024px]:overflow-hidden min-[1024px]:rounded-md",
            formOnly && defaultWidth && "mx-auto md:max-w-[720px]",
            !formOnly &&
              (visibleImage?.url
                ? "min-[1024px]:grid min-[1024px]:grid-cols-[minmax(0,54fr)_minmax(0,31fr)]"
                : defaultWidth && "mx-auto max-w-[544px]"),
          )}
          style={{ borderRadius: enableRadius ? cornerRadius : undefined }}
        >
          {visibleImage?.url && (
            <div className="relative aspect-[864/615] min-[1024px]:aspect-auto">
              {/* biome-ignore lint/performance/noImgElement: Studio can supply merchant-owned image hosts. */}
              <img
                alt={imageAltText?.trim() || visibleImage.altText || ""}
                className="absolute inset-0 size-full object-cover"
                decoding="async"
                height={visibleImage.height}
                loading="lazy"
                src={visibleImage.url}
                style={{ objectPosition: imagePosition }}
                width={visibleImage.width}
              />
            </div>
          )}
          <div
            className={cn(
              "min-w-0",
              formOnly
                ? "px-page-tablet py-page-desktop md:px-page-desktop"
                : "px-8 py-section-mobile min-[1024px]:py-10",
            )}
            style={{ backgroundColor: formBackground?.trim() || undefined }}
          >
            <div
              className={
                formOnly
                  ? "mx-auto flex flex-col gap-6 md:max-w-[640px]"
                  : "mx-auto flex max-w-[480px] flex-col gap-6"
              }
            >
              {(headingContent || paragraphContent) && (
                <div
                  className={cn(
                    "flex flex-col gap-[9px] text-center wrap-break-word",
                    blockMode && "empty:hidden",
                  )}
                >
                  {headingContent}
                  {paragraphContent}
                </div>
              )}
              <form
                className={cn(
                  "contact-form-fields flex flex-col gap-[17px]",
                  formOnly &&
                    "contact-form-fields--form-only md:grid md:grid-cols-2 md:gap-x-3.5",
                )}
                method="post"
                onSubmit={(event) => event.preventDefault()}
              >
                {useFieldBlocks !== true &&
                  CONTACT_FORM_FIELDS.map(({ placeholderKey, ...field }) => {
                    let placeholder = legacyPlaceholders[placeholderKey] ?? "";
                    return (
                      <FormField
                        key={field.name}
                        {...field}
                        label={STATIC_CONTENT.contactForm[field.name]}
                        placeholder={
                          field.required && !placeholder.trim()
                            ? `${placeholder}*`
                            : placeholder
                        }
                      />
                    );
                  })}
                {fields}
                <SUBMIT_READY.Provider value={ready}>
                  {blockMode ? (
                    submitBlock
                  ) : (
                    <ContactFormSubmit label={submitLabel} />
                  )}
                </SUBMIT_READY.Provider>
                {/* Blocks can omit their button. Keep Enter inert when there is no submitter. */}
                <button type="submit" hidden disabled />
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { schema } from "./schema";
