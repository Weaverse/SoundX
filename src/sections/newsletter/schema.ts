import { type BasicInput, createSchema } from "@weaverse/hydrogen/next";
import { headingLevelInput } from "@/sections/heading-level";
import { SECTION_LAYOUT_INPUTS } from "@/sections/section-layout";

const INTRO_TYPE = "newsletter--intro-label";
const HEADING_TYPE = "newsletter--heading";
export const NEWSLETTER_FORM_TYPE = "newsletter--form";

export const NEWSLETTER_DEFAULTS = {
  backgroundColor: "#8070B1",
  contentBackgroundColor: "#604D9A",
  formBackgroundColor: "#503C8C",
  contentRadius: 16,
  formRadius: 8,
  formHeadingColor: "#FFFFFF",
  introLabel: "THE WEEKLY FREQUENCY",
  heading: "Considered technology for how you actually live.",
  formLabel: "MEMBER TRANSMISSION",
  frequency: "WEEKLY",
  formHeading: "Be first in line for the next release.",
  emailLabel: "Email address",
  emailPlaceholder: "Your email address",
  submitLabel: "Subscribe",
};

function textInput(
  name: string,
  label: string,
  defaultValue: string,
): BasicInput {
  return { type: "text", name, label, defaultValue };
}

function colorInput(
  name: string,
  label: string,
  defaultValue: string,
): BasicInput {
  return { type: "color", name, label, defaultValue };
}

export const newsletterIntroLabelSchema = createSchema({
  type: INTRO_TYPE,
  title: "Intro label",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [textInput("content", "Label", NEWSLETTER_DEFAULTS.introLabel)],
    },
  ],
  presets: { content: NEWSLETTER_DEFAULTS.introLabel },
});

export const newsletterHeadingSchema = createSchema({
  type: HEADING_TYPE,
  title: "Heading",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        textInput("content", "Heading", NEWSLETTER_DEFAULTS.heading),
        headingLevelInput(),
      ],
    },
  ],
  presets: { content: NEWSLETTER_DEFAULTS.heading },
});

export const newsletterFormSchema = createSchema({
  type: NEWSLETTER_FORM_TYPE,
  title: "Newsletter form",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        textInput("formLabel", "Form label", NEWSLETTER_DEFAULTS.formLabel),
        textInput("frequency", "Frequency", NEWSLETTER_DEFAULTS.frequency),
        textInput("formHeading", "Heading", NEWSLETTER_DEFAULTS.formHeading),
        headingLevelInput(),
        colorInput(
          "formHeadingColor",
          "Heading color",
          NEWSLETTER_DEFAULTS.formHeadingColor,
        ),
        textInput(
          "emailLabel",
          "Email field label",
          NEWSLETTER_DEFAULTS.emailLabel,
        ),
        textInput(
          "emailPlaceholder",
          "Email placeholder",
          NEWSLETTER_DEFAULTS.emailPlaceholder,
        ),
        textInput(
          "submitLabel",
          "Button label",
          NEWSLETTER_DEFAULTS.submitLabel,
        ),
      ],
    },
  ],
  presets: {
    formLabel: NEWSLETTER_DEFAULTS.formLabel,
    frequency: NEWSLETTER_DEFAULTS.frequency,
    formHeading: NEWSLETTER_DEFAULTS.formHeading,
    formHeadingColor: NEWSLETTER_DEFAULTS.formHeadingColor,
    emailLabel: NEWSLETTER_DEFAULTS.emailLabel,
    emailPlaceholder: NEWSLETTER_DEFAULTS.emailPlaceholder,
    submitLabel: NEWSLETTER_DEFAULTS.submitLabel,
  },
});

export const schema = createSchema({
  type: "newsletter",
  title: "Newsletter",
  enabled: ({ page, group }) => page.type === "INDEX" && group === "body",
  childTypes: [INTRO_TYPE, HEADING_TYPE, NEWSLETTER_FORM_TYPE],
  settings: [
    {
      group: "Layout",
      inputs: [
        {
          type: "select",
          name: "contentWidth",
          label: "Content width",
          defaultValue: "design-default",
          configs: {
            options: [
              { value: "design-default", label: "Design default" },
              { value: "fixed", label: "Fixed" },
              { value: "full", label: "Full width" },
            ],
          },
        },
        SECTION_LAYOUT_INPUTS[1],
      ],
    },
    {
      group: "Appearance",
      inputs: [
        colorInput(
          "backgroundColor",
          "Section background",
          NEWSLETTER_DEFAULTS.backgroundColor,
        ),
        colorInput(
          "contentBackgroundColor",
          "Content panel background",
          NEWSLETTER_DEFAULTS.contentBackgroundColor,
        ),
        colorInput(
          "formBackgroundColor",
          "Form panel background",
          NEWSLETTER_DEFAULTS.formBackgroundColor,
        ),
        {
          type: "switch",
          name: "enableContentRadius",
          label: "Round content corners",
          defaultValue: true,
        },
        {
          type: "range",
          name: "contentRadius",
          label: "Content corner radius",
          defaultValue: NEWSLETTER_DEFAULTS.contentRadius,
          configs: { min: 0, max: 40, step: 1, unit: "px" },
          condition: (data: { enableContentRadius?: boolean }) =>
            data.enableContentRadius !== false,
        },
        {
          type: "switch",
          name: "enableFormRadius",
          label: "Round form corners",
          defaultValue: true,
        },
        {
          type: "select",
          name: "formRadiusMode",
          label: "Form corner radius",
          defaultValue: "design-default",
          configs: {
            options: [
              { value: "design-default", label: "Design default (responsive)" },
              { value: "custom", label: "Custom pixels" },
            ],
          },
          condition: (data: { enableFormRadius?: boolean }) =>
            data.enableFormRadius !== false,
        },
        {
          type: "range",
          name: "formRadius",
          label: "Custom form corner radius",
          defaultValue: NEWSLETTER_DEFAULTS.formRadius,
          configs: { min: 0, max: 40, step: 1, unit: "px" },
          condition: (data: {
            enableFormRadius?: boolean;
            formRadiusMode?: string;
          }) =>
            data.enableFormRadius !== false && data.formRadiusMode === "custom",
        },
      ],
    },
  ],
  presets: {
    children: [
      { type: INTRO_TYPE },
      { type: HEADING_TYPE },
      { type: NEWSLETTER_FORM_TYPE },
    ],
  },
});
