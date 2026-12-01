import type { BasicInput } from "@weaverse/hydrogen/next";

const HEADING_CLASSES = {
  h1: "text-heading-h1",
  h2: "text-heading-h2",
  h3: "text-heading-h3",
  h4: "text-heading-h4",
  h5: "text-heading-h5",
  h6: "text-heading-h6",
};

export type HeadingTag = keyof typeof HEADING_CLASSES;

const DEFAULT_HEADING_LEVEL = "design-default";
const HEADING_OPTIONS = [
  { label: "Design default", value: DEFAULT_HEADING_LEVEL },
  ...Object.keys(HEADING_CLASSES).map((value) => ({
    label: value.toUpperCase(),
    value,
  })),
];

export function headingLevelInput(
  name = "headingLevel",
  label = "Heading level",
): BasicInput {
  return {
    type: "select",
    name,
    label,
    defaultValue: DEFAULT_HEADING_LEVEL,
    helpText: "Choose the HTML heading level and its theme typography.",
    configs: { options: HEADING_OPTIONS },
  };
}

export function resolveHeading(
  level: string | undefined,
  defaultTag: HeadingTag,
  defaultClass: string,
) {
  if (level && Object.hasOwn(HEADING_CLASSES, level)) {
    let tag = level as HeadingTag;
    return { tag, typography: HEADING_CLASSES[tag] };
  }
  return { tag: defaultTag, typography: defaultClass };
}
