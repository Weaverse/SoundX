import { createSchema } from "@weaverse/hydrogen/next";
import { STATIC_CONTENT } from "@/lib/i18n/static-content";
import { headingLevelInput } from "@/sections/heading-level";

export const CONTACT_FORM_BLOCK_TYPES = {
  heading: "contact-form-heading",
  paragraph: "contact-form-paragraph",
  field: "form-field",
  submit: "contact-form-submit",
} as const;

export const FORM_FIELD_DEFAULTS = {
  fieldType: "text",
  label: "Form field",
  placeholder: "",
  required: false,
} as const;

export const formFieldSchema = createSchema({
  type: CONTACT_FORM_BLOCK_TYPES.field,
  title: "Form field",
  label: (data) => {
    if (
      data.name === "name" &&
      data.label === STATIC_CONTENT.contactForm.name &&
      data.placeholder === "Your name"
    ) {
      return data.placeholder;
    }
    return typeof data.label === "string"
      ? data.label.trim() || undefined
      : undefined;
  },
  settings: [
    {
      group: "Field",
      inputs: [
        {
          type: "select",
          name: "fieldType",
          label: "Field type",
          defaultValue: FORM_FIELD_DEFAULTS.fieldType,
          configs: {
            options: [
              { label: "Text", value: "text" },
              { label: "Email", value: "email" },
              { label: "Phone", value: "tel" },
              { label: "Textarea", value: "textarea" },
            ],
          },
        },
        {
          type: "text",
          name: "label",
          label: "Label",
          defaultValue: FORM_FIELD_DEFAULTS.label,
        },
        {
          type: "text",
          name: "placeholder",
          label: "Placeholder",
          defaultValue: FORM_FIELD_DEFAULTS.placeholder,
        },
        {
          type: "switch",
          name: "required",
          label: "Required",
          defaultValue: FORM_FIELD_DEFAULTS.required,
        },
      ],
    },
  ],
  presets: FORM_FIELD_DEFAULTS,
});

export const CONTACT_FORM_LAYOUT_DEFAULTS = {
  layout: "image-and-form",
  contentWidth: "design-default",
  verticalPadding: "design-default",
  sectionBackground: "",
  formBackground: "",
  enableRadius: false,
  cornerRadius: 16,
  imagePosition: "center center",
} as const;

const CONTACT_FORM_DEFAULTS = {
  image: {
    url: "/sections/image-with-text/speaker.png",
    width: 1254,
    height: 1254,
  },
  imageAltText: "",
  heading: "CONTACT US",
  description: "Complete the form to get in touch",
  namePlaceholder: "Your name",
  emailPlaceholder: "Email",
  phonePlaceholder: "Phone",
  companyPlaceholder: "Company",
  messagePlaceholder: "Message",
  submitLabel: "Submit",
};

export const contactFormHeadingSchema = createSchema({
  type: CONTACT_FORM_BLOCK_TYPES.heading,
  title: "Heading",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "content",
          label: "Heading",
          defaultValue: CONTACT_FORM_DEFAULTS.heading,
        },
        headingLevelInput(),
      ],
    },
  ],
  presets: { content: CONTACT_FORM_DEFAULTS.heading },
});

export const contactFormParagraphSchema = createSchema({
  type: CONTACT_FORM_BLOCK_TYPES.paragraph,
  title: "Paragraph",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "textarea",
          name: "content",
          label: "Paragraph",
          defaultValue: CONTACT_FORM_DEFAULTS.description,
        },
      ],
    },
  ],
  presets: { content: CONTACT_FORM_DEFAULTS.description },
});

export const contactFormSubmitSchema = createSchema({
  type: CONTACT_FORM_BLOCK_TYPES.submit,
  title: "Submit",
  limit: 1,
  settings: [
    {
      group: "Content",
      inputs: [
        {
          type: "text",
          name: "label",
          label: "Submit button label",
          defaultValue: CONTACT_FORM_DEFAULTS.submitLabel,
        },
      ],
    },
  ],
  presets: { label: CONTACT_FORM_DEFAULTS.submitLabel },
});

export const CONTACT_FORM_FIELDS = [
  {
    name: "name",
    autoComplete: "name",
    fieldType: "text",
    required: true,
    placeholderKey: "namePlaceholder",
  },
  {
    name: "email",
    autoComplete: "email",
    fieldType: "email",
    required: true,
    placeholderKey: "emailPlaceholder",
  },
  {
    name: "phone",
    autoComplete: "tel",
    fieldType: "tel",
    required: false,
    placeholderKey: "phonePlaceholder",
  },
  {
    name: "company",
    autoComplete: "organization",
    fieldType: "text",
    required: false,
    placeholderKey: "companyPlaceholder",
  },
  {
    name: "message",
    fieldType: "textarea",
    required: false,
    placeholderKey: "messagePlaceholder",
  },
] as const;

function usesLegacyFields(data: { useFieldBlocks?: boolean }) {
  return data.useFieldBlocks !== true;
}

function usesLegacyContent(data: { useContentBlocks?: boolean }) {
  return data.useContentBlocks !== true;
}

export const schema = createSchema({
  type: "contact-form",
  title: "Contact Form",
  childTypes: Object.values(CONTACT_FORM_BLOCK_TYPES),
  settings: [
    {
      group: "Layout",
      inputs: [
        {
          type: "select",
          name: "layout",
          label: "Layout",
          defaultValue: CONTACT_FORM_LAYOUT_DEFAULTS.layout,
          configs: {
            options: [
              { label: "Form only", value: "form-only" },
              { label: "Image and form", value: "image-and-form" },
            ],
          },
        },
        {
          type: "select",
          name: "contentWidth",
          label: "Content width",
          defaultValue: CONTACT_FORM_LAYOUT_DEFAULTS.contentWidth,
          configs: {
            options: [
              { label: "Design default", value: "design-default" },
              { label: "Full page", value: "full" },
              { label: "Stretch", value: "stretch" },
              { label: "Fixed", value: "fixed" },
            ],
          },
        },
        {
          type: "select",
          name: "verticalPadding",
          label: "Vertical padding",
          defaultValue: CONTACT_FORM_LAYOUT_DEFAULTS.verticalPadding,
          configs: {
            options: [
              { label: "Design default", value: "design-default" },
              { label: "None", value: "none" },
              { label: "Small", value: "small" },
              { label: "Medium", value: "medium" },
              { label: "Large", value: "large" },
            ],
          },
        },
        {
          type: "color",
          name: "sectionBackground",
          label: "Section background",
          defaultValue: CONTACT_FORM_LAYOUT_DEFAULTS.sectionBackground,
        },
        {
          type: "color",
          name: "formBackground",
          label: "Form background",
          defaultValue: CONTACT_FORM_LAYOUT_DEFAULTS.formBackground,
        },
        {
          type: "switch",
          name: "enableRadius",
          label: "Custom corner radius",
          defaultValue: CONTACT_FORM_LAYOUT_DEFAULTS.enableRadius,
        },
        {
          type: "range",
          name: "cornerRadius",
          label: "Corner radius",
          defaultValue: CONTACT_FORM_LAYOUT_DEFAULTS.cornerRadius,
          configs: { min: 0, max: 40, step: 1, unit: "px" },
          condition: (data: { enableRadius?: boolean }) =>
            data.enableRadius === true,
        },
      ],
    },
    {
      group: "Image",
      inputs: [
        {
          type: "image",
          name: "image",
          label: "Image",
          defaultValue: CONTACT_FORM_DEFAULTS.image,
        },
        {
          type: "text",
          name: "imageAltText",
          label: "Image alternative text",
          defaultValue: CONTACT_FORM_DEFAULTS.imageAltText,
        },
        {
          type: "position",
          name: "imagePosition",
          label: "Image position",
          defaultValue: CONTACT_FORM_LAYOUT_DEFAULTS.imagePosition,
        },
      ],
    },
    {
      group: "Content",
      inputs: [
        {
          type: "switch",
          name: "useContentBlocks",
          label: "Use Heading, Paragraph, and Submit blocks",
          defaultValue: false,
        },
        {
          type: "text",
          name: "heading",
          label: "Heading",
          defaultValue: CONTACT_FORM_DEFAULTS.heading,
          condition: usesLegacyContent,
        },
        { ...headingLevelInput(), condition: usesLegacyContent },
        {
          type: "textarea",
          name: "description",
          label: "Description",
          defaultValue: CONTACT_FORM_DEFAULTS.description,
          condition: usesLegacyContent,
        },
      ],
    },
    {
      group: "Form",
      inputs: [
        {
          type: "switch",
          name: "useFieldBlocks",
          label: "Use Form field blocks",
          defaultValue: false,
          helpText:
            "Off keeps the five original fields with their saved placeholders and shows any Form field blocks below them. On shows only the Form field blocks.",
        },
        {
          type: "text",
          name: "namePlaceholder",
          label: "Name placeholder",
          defaultValue: CONTACT_FORM_DEFAULTS.namePlaceholder,
          condition: usesLegacyFields,
        },
        {
          type: "text",
          name: "emailPlaceholder",
          label: "Email placeholder",
          defaultValue: CONTACT_FORM_DEFAULTS.emailPlaceholder,
          condition: usesLegacyFields,
        },
        {
          type: "text",
          name: "phonePlaceholder",
          label: "Phone placeholder",
          defaultValue: CONTACT_FORM_DEFAULTS.phonePlaceholder,
          condition: usesLegacyFields,
        },
        {
          type: "text",
          name: "companyPlaceholder",
          label: "Company placeholder",
          defaultValue: CONTACT_FORM_DEFAULTS.companyPlaceholder,
          condition: usesLegacyFields,
        },
        {
          type: "text",
          name: "messagePlaceholder",
          label: "Message placeholder",
          defaultValue: CONTACT_FORM_DEFAULTS.messagePlaceholder,
          condition: usesLegacyFields,
        },
        {
          type: "text",
          name: "submitLabel",
          label: "Submit button label",
          defaultValue: CONTACT_FORM_DEFAULTS.submitLabel,
          condition: usesLegacyContent,
        },
      ],
    },
  ],
  presets: {
    ...CONTACT_FORM_DEFAULTS,
    layout: CONTACT_FORM_LAYOUT_DEFAULTS.layout,
    useContentBlocks: true,
    useFieldBlocks: true,
    children: [
      {
        type: contactFormHeadingSchema.type,
        content: CONTACT_FORM_DEFAULTS.heading,
      },
      {
        type: contactFormParagraphSchema.type,
        content: CONTACT_FORM_DEFAULTS.description,
      },
      ...CONTACT_FORM_FIELDS.map(({ placeholderKey, ...field }) => ({
        type: formFieldSchema.type,
        ...FORM_FIELD_DEFAULTS,
        ...field,
        label: STATIC_CONTENT.contactForm[field.name],
        placeholder: CONTACT_FORM_DEFAULTS[placeholderKey],
      })),
      {
        type: contactFormSubmitSchema.type,
        label: CONTACT_FORM_DEFAULTS.submitLabel,
      },
    ],
  },
});
