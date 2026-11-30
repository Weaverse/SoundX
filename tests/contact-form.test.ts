import assert from "node:assert/strict";
import { test } from "node:test";
import type {
  WeaverseNextComponentData,
  WeaverseNextLoaderData,
} from "@weaverse/hydrogen/next";
import { createWeaverseNextServerClient } from "@weaverse/hydrogen/next/server";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { createElement, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { WeaversePage } from "../src/lib/weaverse/page";
import { SECTION_SCHEMAS } from "../src/lib/weaverse/section-schemas";
import ContactForm, { schema } from "../src/sections/contact-form";
import FormField from "../src/sections/contact-form/form-field";
import {
  CONTACT_FORM_BLOCK_TYPES,
  formFieldSchema,
} from "../src/sections/contact-form/schema";

let { children: presetChildren = [], ...presetSettings } = schema.presets ?? {};
let presetBlocks = presetChildren.map(({ type, ...data }, index) => ({
  id: `block-${index}`,
  type,
  data,
}));
let presetFields = presetBlocks
  .filter(({ type }) => type === CONTACT_FORM_BLOCK_TYPES.field)
  .map((field, index) => ({
    ...field,
    id: `field-${index}`,
  }));

function savedForm(
  data: Record<string, unknown> = presetSettings,
  fields: WeaverseNextComponentData[] = presetBlocks,
  id = "contact-form",
  childLinks: {
    children?: WeaverseNextComponentData["children"];
    childIds?: string[];
  } = {
    children: fields.map(({ id }) => ({ id })),
  },
) {
  return page({
    page: {
      id: "page",
      rootId: id,
      items: [{ id, type: "contact-form", data, ...childLinks }, ...fields],
    },
  });
}

function page(data: WeaverseNextLoaderData) {
  return createElement(
    AppRouterContext.Provider,
    {
      value: {
        back() {},
        forward() {},
        refresh() {},
        push() {},
        replace() {},
        prefetch() {},
        bfcacheId: "test",
      },
    },
    createElement(WeaversePage, {
      projectId: "contact-form-test",
      data,
    }),
  );
}

function controlAttributes(html: string) {
  return Array.from(
    html.matchAll(/<(input|textarea)\s([^>]+)>/g),
    ([, tag, attrs]) => [
      attrs.match(/\bname="([^"]+)"/)?.[1],
      attrs.match(/\btype="([^"]+)"/)?.[1] ?? tag,
      attrs.match(/\bplaceholder="([^"]*)"/)?.[1],
      /\brequired=""/.test(attrs),
    ],
  );
}

test("SDK Section Preview renders eight ordered Contact Form blocks with native validation", async () => {
  let data = await createWeaverseNextServerClient({
    components: SECTION_SCHEMAS.map((schema) => ({
      schema,
      default: () => null,
    })),
    projectId: "contact-form-preview-test",
    requestContext: {
      searchParams: new URLSearchParams({
        isPreviewMode: "true",
        sectionType: schema.type,
      }),
    },
    fetch: async () => {
      throw new Error("Synthetic previews use the registered presets");
    },
  }).loadPage();
  assert.ok(data);
  assert.equal(data.page.id, "weaverse-preview-page");
  let section = data.page.items.find(({ type }) => type === schema.type);
  assert.ok(section);
  assert.equal(section.data?.layout, "image-and-form");
  assert.equal(section.data?.useContentBlocks, true);
  assert.equal(section.data?.useFieldBlocks, true);
  let directBlocks = section.children?.map(({ id }) =>
    data.page.items.find((item) => item.id === id),
  );
  assert.deepEqual(
    directBlocks?.map((block) => block?.type),
    [
      "contact-form-heading",
      "contact-form-paragraph",
      "form-field",
      "form-field",
      "form-field",
      "form-field",
      "form-field",
      "contact-form-submit",
    ],
  );
  assert.equal(formFieldSchema.label?.(presetFields[0].data), "Your name");
  let html = renderToStaticMarkup(page(data));

  assert.deepEqual(controlAttributes(html), [
    ["name", "text", "Your name*", true],
    ["email", "email", "Email*", true],
    ["phone", "tel", "Phone", false],
    ["company", "text", "Company", false],
    ["message", "textarea", "Message", false],
  ]);
  assert.match(html, /<h2[^>]*>CONTACT US<\/h2>/);
  assert.match(html, />Complete the form to get in touch<\/p>/);
  let form = html.match(/<form[^>]*method="post"[^>]*>([\s\S]*?)<\/form>/)?.[1];
  assert.ok(form);
  assert.doesNotMatch(form, /<h2\b|<p\b/);
  assert.match(
    form,
    /<button[^>]*disabled=""[^>]*type="submit"[^>]*>Submit<\/button><button type="submit" hidden="" disabled=""><\/button>$/,
  );
  assert.deepEqual(
    [...html.matchAll(/data-wv-id="([^"]+)"/g)]
      .map(([, id]) => id)
      .filter((id) => directBlocks?.some((block) => block?.id === id)),
    directBlocks?.map((block) => block?.id),
  );
  assert.deepEqual(
    [...html.matchAll(/\bautocomplete="([^"]+)"/gi)].map(([, value]) => value),
    ["name", "email", "tel", "organization"],
  );
  assert.match(
    html,
    /<img[^>]*src="\/sections\/image-with-text\/speaker\.png"/,
  );
});

test("Contact Form renders merchant text and preserves the outer Studio identity", () => {
  let html = renderToStaticMarkup(
    createElement(ContactForm, {
      ...presetSettings,
      useContentBlocks: false,
      useFieldBlocks: false,
      "data-wv-id": "contact-42",
      "data-wv-type": "contact-form",
      elementId: "contact-us",
      dataContext: { internal: true },
      imageAltText: "A speaker on a table",
      heading: "Talk to our team",
      namePlaceholder: "Full name",
      submitLabel: "Send message",
    }),
  );

  assert.match(
    html,
    /<section[^>]*data-wv-id="contact-42"[^>]*data-wv-type="contact-form"[^>]*id="contact-us"/,
  );
  assert.doesNotMatch(html, /\bdataContext=/);
  assert.match(html, /<img[^>]*alt="A speaker on a table"/);
  assert.match(html, /<h2[^>]*>Talk to our team<\/h2>/);
  assert.match(html, /placeholder="Full name\*"/);
  assert.match(html, />Send message<\/button>/);
});

test("Each Contact instance labels its own controls, including without an image", () => {
  let html = renderToStaticMarkup(
    createElement(
      Fragment,
      null,
      savedForm(),
      savedForm(
        { ...presetSettings, image: null },
        presetBlocks.map((field) => ({ ...field, id: `other-${field.id}` })),
        "other-contact-form",
      ),
    ),
  );
  let sections = [...html.matchAll(/<section\b[^>]*>([\s\S]*?)<\/section>/g)];
  assert.equal(sections.length, 2);
  assert.match(sections[0][1], /<img\b/);
  assert.doesNotMatch(sections[1][1], /<img\b/);

  let seen = new Set<string>();
  for (let [, section] of sections) {
    let controls = Array.from(
      section.matchAll(/<(?:input|textarea)\b[^>]*\bid="([^"]+)"/g),
      ([, id]) => id,
    );
    let labels = Array.from(
      section.matchAll(/<label\b[^>]*\bfor="([^"]+)"[^>]*>([^<]+)<\/label>/g),
      ([, id, text]) => [id, text],
    );
    assert.deepEqual(
      labels.map(([, text]) => text),
      ["Name", "Email", "Phone", "Company", "Message"],
    );
    assert.deepEqual(
      labels.map(([id]) => id),
      controls,
    );
    for (let id of controls) {
      assert.equal(seen.has(id), false);
      seen.add(id);
    }
  }
});

test("Saved field blocks follow the SDK order, visibility, removal, and edited settings", () => {
  let html = renderToStaticMarkup(
    savedForm(presetSettings, [
      {
        ...presetFields[4],
        data: { ...presetFields[4].data, label: "Details", required: true },
      },
      {
        ...presetFields[2],
        data: { ...presetFields[2].data, __hidden: true },
      },
      {
        ...presetFields[0],
        data: {
          ...presetFields[0].data,
          fieldType: "email",
          label: "Reply address",
          placeholder: "Reply here*",
          extra: "internal",
        },
      },
      {
        id: "blank",
        type: "form-field",
        data: { label: "", placeholder: "", required: true },
      },
    ]),
  );

  assert.deepEqual(controlAttributes(html), [
    ["message", "textarea", "Message*", true],
    ["name", "email", "Reply here*", true],
    [undefined, "text", "", true],
  ]);
  assert.match(
    html,
    /<div[^>]*data-wv-id="field-0"[^>]*data-wv-type="form-field"/,
  );
  assert.match(html, />Details<\/label>/);
  assert.match(html, />Reply address<\/label>/);
  assert.match(html, />Form field<\/label>/);
  assert.doesNotMatch(html, /data-wv-id="field-[123]"|\bextra=/);
  assert.equal(
    formFieldSchema.label?.({ label: " Reply address " }),
    "Reply address",
  );
});

test("Saved forms in legacy mode append merchant blocks after the five original fields", () => {
  let legacySettings = {
    namePlaceholder: "Full name",
    emailPlaceholder: "",
    phonePlaceholder: "",
    companyPlaceholder: "Organization",
    messagePlaceholder: "",
    submitLabel: "Submit",
  };
  let legacyFields = [
    ["name", "text", "Full name*", true],
    ["email", "email", "*", true],
    ["phone", "tel", "", false],
    ["company", "text", "Organization", false],
    ["message", "textarea", "", false],
  ];
  let merchantField = {
    id: "order-reference",
    type: "form-field",
    data: { label: "Order reference", placeholder: "Order number" },
  };
  for (let settings of [
    legacySettings,
    { ...legacySettings, useFieldBlocks: false },
  ]) {
    assert.deepEqual(
      controlAttributes(renderToStaticMarkup(savedForm(settings, []))),
      legacyFields,
    );
    let html = renderToStaticMarkup(savedForm(settings, [merchantField]));
    assert.deepEqual(controlAttributes(html), [
      ...legacyFields,
      [undefined, "text", "Order number", false],
    ]);
    assert.match(
      html,
      /data-wv-id="order-reference"[^>]*>[\s\S]*?<\/div><button[^>]*type="submit"/,
    );
  }
});

test("Field block mode allows zero fields when blocks are removed or hidden", () => {
  let fieldMode = { ...presetSettings, useContentBlocks: false };
  let empty = renderToStaticMarkup(savedForm(fieldMode, []));
  assert.deepEqual(controlAttributes(empty), []);
  assert.match(empty, /<button[^>]*type="submit"[^>]*>Submit<\/button>/);
  let hidden = renderToStaticMarkup(
    savedForm(
      fieldMode,
      presetFields.map((field) => ({ ...field, __hidden: true })),
    ),
  );
  assert.deepEqual(controlAttributes(hidden), []);
});

test("Contact Form uses inspector defaults for existing saved sections", () => {
  let {
    layout: _layout,
    useContentBlocks: _useContentBlocks,
    useFieldBlocks: _useFieldBlocks,
    ...legacyPresetSettings
  } = presetSettings;
  let defaults = Object.fromEntries(
    (schema.settings ?? []).flatMap((group) =>
      group.inputs.flatMap((input) =>
        typeof input.name === "string" &&
        !Object.hasOwn(legacyPresetSettings, input.name)
          ? [[input.name, input.defaultValue]]
          : [],
      ),
    ),
  );
  assert.deepEqual(defaults, {
    layout: "image-and-form",
    contentWidth: "design-default",
    verticalPadding: "design-default",
    sectionBackground: "",
    formBackground: "",
    enableRadius: false,
    cornerRadius: 16,
    imagePosition: "center center",
    useContentBlocks: false,
    headingLevel: "design-default",
    useFieldBlocks: false,
  } as const);

  let html = renderToStaticMarkup(
    createElement(ContactForm, legacyPresetSettings),
  );
  assert.equal(
    html,
    renderToStaticMarkup(
      createElement(ContactForm, { ...legacyPresetSettings, ...defaults }),
    ),
  );
});

test("Saved content and field switches are independent, including explicit blanks", () => {
  let html = renderToStaticMarkup(
    savedForm(
      {
        ...presetSettings,
        useContentBlocks: false,
        heading: "",
        description: "",
        submitLabel: "",
      },
      presetBlocks,
    ),
  );
  assert.equal(controlAttributes(html).length, 5);
  assert.doesNotMatch(html, /<h2\b|<p\b|<button[^>]*data-wv-id/);

  let contentMode = renderToStaticMarkup(
    savedForm(
      { ...presetSettings, useFieldBlocks: false },
      presetBlocks.slice(0, 3),
    ),
  );
  assert.equal(controlAttributes(contentMode).length, 6);
  assert.match(contentMode, /<h2[^>]*>CONTACT US<\/h2>/);
  assert.doesNotMatch(contentMode, /<button[^>]*data-wv-id/);
});

test("Explicitly empty child links override stale IDs and can reopen as legacy ID-only links", () => {
  let id = "reopened-contact-form";
  let childIds = presetBlocks.map((block) => block.id);
  let deleted = renderToStaticMarkup(
    savedForm(presetSettings, presetBlocks, id, { children: [], childIds }),
  );
  assert.deepEqual(controlAttributes(deleted), []);
  assert.doesNotMatch(deleted, /<h2\b|<p\b|<button[^>]*data-wv-id/);

  let reopened = renderToStaticMarkup(
    savedForm(presetSettings, presetBlocks, id, { childIds }),
  );
  assert.equal(controlAttributes(reopened).length, 5);
  assert.match(reopened, /<h2[^>]*data-wv-id="block-0"/);
  assert.match(reopened, /<button[^>]*data-wv-id="block-7"/);
  let restored = renderToStaticMarkup(
    savedForm(presetSettings, presetBlocks, id),
  );
  assert.deepEqual(controlAttributes(restored), controlAttributes(reopened));
});

test("Block and legacy heading levels use the selected typography", () => {
  for (let headingLevel of ["h1", "h2", "h3", "h4", "h5", "h6"]) {
    let [heading, ...blocks] = presetBlocks;
    let block = {
      ...heading,
      data: { ...heading.data, headingLevel, extra: "private" },
    };
    let authored = renderToStaticMarkup(
      savedForm(presetSettings, [block, ...blocks]),
    );
    let legacy = renderToStaticMarkup(
      createElement(ContactForm, {
        heading: "CONTACT US",
        headingLevel,
        useFieldBlocks: true,
      }),
    );
    let pattern = new RegExp(
      `<${headingLevel}[^>]*class="font-heading text-heading-${headingLevel}">CONTACT US</${headingLevel}>`,
    );
    assert.match(authored, pattern);
    assert.match(legacy, pattern);
    assert.doesNotMatch(authored, /\bextra=/);
  }
});

test("Form only suppresses saved media and preserves ordered fields and Studio IDs", () => {
  let settings = {
    ...presetSettings,
    imageAltText: "Saved alternative text",
    imagePosition: "bottom left",
  };
  // An authored textarea can appear before any of the short fields.
  let blocks = [
    presetBlocks[7],
    presetBlocks[0],
    presetBlocks[1],
    presetBlocks[6],
    ...presetBlocks.slice(2, 6),
    {
      id: "ignored",
      type: "main",
      data: { className: "unexpected-child" },
    },
  ];
  let formOnly = renderToStaticMarkup(
    savedForm({ ...settings, layout: "form-only" }, blocks),
  );
  let imageAndForm = renderToStaticMarkup(savedForm(settings, blocks));
  assert.doesNotMatch(formOnly, /<img\b|Saved alternative text|bottom left/);
  assert.match(
    imageAndForm,
    /<img[^>]*alt="Saved alternative text"[^>]*object-position:bottom left/,
  );
  assert.match(formOnly, /md:py-section-wide/);
  assert.match(
    formOnly,
    /md:max-\[1024px\]:px-page-tablet min-\[1024px\]:px-page-desktop/,
  );
  assert.match(formOnly, /max-w-\[720px\]/);
  assert.match(formOnly, /max-w-\[640px\]/);
  assert.match(formOnly, /contact-form-fields--form-only/);
  assert.doesNotMatch(imageAndForm, /contact-form-fields--form-only/);
  assert.deepEqual(
    controlAttributes(formOnly),
    controlAttributes(imageAndForm),
  );
  assert.deepEqual(
    [...formOnly.matchAll(/data-wv-id="(block-\d+)"/g)].map(([, id]) => id),
    [...imageAndForm.matchAll(/data-wv-id="(block-\d+)"/g)].map(([, id]) => id),
  );
  assert.deepEqual(
    controlAttributes(formOnly).map(([name]) => name),
    ["message", "name", "email", "phone", "company"],
  );
  assert.match(formOnly, /data-wv-id="block-6"[^>]*data-field-type="textarea"/);
  assert.match(
    formOnly,
    /<button[^>]*data-wv-id="block-7"[^>]*>Submit<\/button><button type="submit" hidden="" disabled=""><\/button><\/form>/,
  );
  assert.doesNotMatch(formOnly, /data-wv-id="ignored"/);
});

test("Direct React legacy callers can append known field elements", () => {
  let html = renderToStaticMarkup(
    createElement(
      ContactForm,
      { submitLabel: "Send", useFieldBlocks: true },
      createElement(FormField, { label: "Reference", name: "reference" }),
    ),
  );
  assert.deepEqual(controlAttributes(html), [["reference", "text", "", false]]);
  assert.match(
    html,
    />Send<\/button><button type="submit" hidden="" disabled=""><\/button><\/form>/,
  );
});

test("Explicit Contact Form widths size the card even without an image", () => {
  for (let contentWidth of [
    "design-default",
    "full",
    "stretch",
    "fixed",
  ] as const) {
    let html = renderToStaticMarkup(
      createElement(ContactForm, {
        ...presetSettings,
        image: null,
        contentWidth,
      }),
    );

    assert.equal(
      html.includes("max-w-[544px]"),
      contentWidth === "design-default",
    );
    assert.equal(html.includes("max-w-page"), contentWidth === "fixed");
    assert.equal(
      html.includes(
        "px-page-mobile md:max-[1024px]:px-page-tablet min-[1024px]:px-page-desktop",
      ),
      contentWidth === "stretch" || contentWidth === "fixed",
    );
    assert.match(html, /max-w-\[480px\]/);
  }
});

test("Saved sections without a layout keep the empty image behavior", () => {
  let { layout: _layout, ...savedSettings } = presetSettings;
  for (let image of [null, {}, { url: "" }]) {
    let html = renderToStaticMarkup(savedForm({ ...savedSettings, image }));
    assert.doesNotMatch(html, /<img\b/);
    assert.match(html, /max-w-\[544px\]/);
    assert.doesNotMatch(html, /contact-form-fields--form-only/);
  }
});

test("Form only honors custom width, padding, colors, and radius", () => {
  let html = renderToStaticMarkup(
    savedForm({
      ...presetSettings,
      layout: "form-only",
      contentWidth: "fixed",
      verticalPadding: "none",
      sectionBackground: "#123456",
      formBackground: "#abcdef",
      enableRadius: true,
      cornerRadius: 7,
    }),
  );
  assert.match(html, /<section[^>]*py-0[^>]*background-color:#123456/);
  assert.match(html, /max-w-page/);
  assert.match(html, /border-radius:7px/);
  assert.match(html, /background-color:#abcdef/);
  assert.doesNotMatch(html, /md:py-section-wide|md:rounded-md/);
});

test("Contact Form clips a manual radius and styles the section, form, and image independently", () => {
  let html = renderToStaticMarkup(
    createElement(ContactForm, {
      ...presetSettings,
      verticalPadding: "large",
      sectionBackground: "#123456",
      formBackground: "#abcdef",
      enableRadius: true,
      cornerRadius: 0,
      imagePosition: "bottom left",
    }),
  );

  assert.match(
    html,
    /<section[^>]*min-\[1024px\]:py-32[^>]*style="background-color:#123456"/,
  );
  assert.match(
    html,
    /<div class="bg-background overflow-hidden [^"]*" style="border-radius:0"/,
  );
  assert.match(
    html,
    /<img[^>]*object-cover[^>]*style="object-position:bottom left"/,
  );
  assert.match(
    html,
    /<div class="min-w-0 [^"]*" style="background-color:#abcdef"/,
  );
  assert.doesNotMatch(html, /min-\[1024px\]:rounded-md/);

  let cleared = renderToStaticMarkup(
    createElement(ContactForm, {
      ...presetSettings,
      image: null,
      sectionBackground: "  ",
      formBackground: null,
      enableRadius: true,
    }),
  );
  assert.match(cleared, /<section[^>]*bg-surface-light/);
  assert.match(
    cleared,
    /<div class="bg-background overflow-hidden [^"]*" style="border-radius:16px"/,
  );
  assert.doesNotMatch(cleared, /background-color:/);
});

test("Email-only SSR keeps a disabled default submitter when Submit is absent or blank", () => {
  let email = presetFields.find(({ data }) => data.name === "email");
  let submit = presetBlocks.find(
    ({ type }) => type === CONTACT_FORM_BLOCK_TYPES.submit,
  );
  assert.ok(email && submit);
  for (let fields of [[email], [email, { ...submit, data: { label: "" } }]]) {
    let html = renderToStaticMarkup(savedForm(presetSettings, fields));
    let form = html.match(
      /<form[^>]*method="post"[^>]*>([\s\S]*?)<\/form>/,
    )?.[1];
    assert.ok(form);
    assert.match(form, /<input[^>]*type="email"/);
    assert.deepEqual(form.match(/<button[^>]*>/g), [
      '<button type="submit" hidden="" disabled="">',
    ]);
  }
});
