import type { WeaverseNextLoaderData } from "@weaverse/hydrogen/next";
import { ACCORDION_ROW_PRESETS } from "@/sections/accordion/schema";
import { SLIDESHOW_SLIDE_PRESETS } from "@/sections/slideshow/schema";

const GROUP_PRESETS = {
  accordion: ACCORDION_ROW_PRESETS,
  slideshow: SLIDESHOW_SLIDE_PRESETS,
};

export function applyContentBlockPreviewPreset(data: WeaverseNextLoaderData) {
  let sectionType = data.configs?.sectionType;
  if (
    data.configs?.isPreviewMode !== true ||
    data.page.id !== "weaverse-preview-page" ||
    (sectionType !== "accordion" && sectionType !== "slideshow")
  ) {
    return data;
  }

  let items = new Map(data.page.items.map((item) => [item.id, item]));
  let root = data.page.rootId ? items.get(data.page.rootId) : undefined;
  let sectionRef = root?.children?.[0];
  let section = sectionRef && items.get(sectionRef.id);
  if (section?.type !== sectionType) return data;

  // The SDK seeds the tree from each item schema's own preset. Restore the
  // section's per-row or per-slide leaf overrides on those generated IDs.
  let overrides = new Map<string, Record<string, unknown>>();
  for (let [index, preset] of GROUP_PRESETS[sectionType].entries()) {
    let groupRef = section.children?.[index];
    let group = groupRef && items.get(groupRef.id);
    if (group?.type !== preset.type) continue;

    for (let [leafIndex, { type, ...values }] of preset.children.entries()) {
      let leafRef = group.children?.[leafIndex];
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
