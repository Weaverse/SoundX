import type { WeaverseNextLoaderData } from "@weaverse/hydrogen/next";
import {
  IMAGE_WITH_TEXT_BLOCK_TYPES,
  IMAGE_WITH_TEXT_STORY_PRESETS,
  IMAGE_WITH_TEXT_TYPE,
} from "./schema";

export function applyImageWithTextPreviewPreset(data: WeaverseNextLoaderData) {
  if (
    data.configs?.isPreviewMode !== true ||
    data.configs.sectionType !== IMAGE_WITH_TEXT_TYPE ||
    data.page.id !== "weaverse-preview-page"
  ) {
    return data;
  }

  let items = new Map(data.page.items.map((item) => [item.id, item]));
  let root = data.page.rootId ? items.get(data.page.rootId) : undefined;
  let sectionId = root?.children?.[0]?.id;
  let section = sectionId ? items.get(sectionId) : undefined;
  if (section?.type !== IMAGE_WITH_TEXT_TYPE) return data;

  // The SDK creates the correct shape from Story's own preset, but drops the
  // per-Story children overrides on the section preset. Keep its generated IDs.
  let overrides = new Map<string, Record<string, unknown>>();
  let stories = section.children
    ?.map(({ id }) => items.get(id))
    .filter((item) => item?.type === IMAGE_WITH_TEXT_BLOCK_TYPES.story);
  for (let [index, preset] of IMAGE_WITH_TEXT_STORY_PRESETS.entries()) {
    let story = stories?.[index];
    if (!story) continue;

    for (let [leafIndex, { type, ...values }] of preset.children.entries()) {
      let leafRef = story.children?.[leafIndex];
      let leaf = leafRef && items.get(leafRef.id);
      if (leaf?.type === type) overrides.set(leaf.id, values);
    }
  }

  return {
    ...data,
    page: {
      ...data.page,
      items: data.page.items.map((item) => {
        let values = overrides.get(item.id);
        return values ? { ...item, data: { ...item.data, ...values } } : item;
      }),
    },
  };
}
