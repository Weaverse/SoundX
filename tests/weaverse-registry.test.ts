import assert from "node:assert/strict";
import { test } from "node:test";

import { WEAVERSE_COMPONENTS } from "../src/lib/weaverse/components";
import { SECTION_SCHEMAS } from "../src/lib/weaverse/section-schemas";

test("Client registry matches the schema list", () => {
  let clientTypes = WEAVERSE_COMPONENTS.map((entry) => entry.schema.type);
  let schemaTypes = SECTION_SCHEMAS.map((schema) => schema.type);

  assert.deepEqual(clientTypes.toSorted(), schemaTypes.toSorted());
});

test("Registries contain no duplicate component types", () => {
  let clientTypes = WEAVERSE_COMPONENTS.map((entry) => entry.schema.type);
  let schemaTypes = SECTION_SCHEMAS.map((schema) => schema.type);

  assert.equal(new Set(clientTypes).size, clientTypes.length);
  assert.equal(new Set(schemaTypes).size, schemaTypes.length);
});

test("Retired sections and their blocks are absent from the registries", () => {
  let retiredTypes = /^(newsletter|promotion-grid)(--|$)/;
  let schemas = [
    ...SECTION_SCHEMAS,
    ...WEAVERSE_COMPONENTS.map(({ schema }) => schema),
  ];

  for (let schema of schemas) {
    assert.doesNotMatch(schema.type, retiredTypes);
    for (let childType of schema.childTypes ?? []) {
      assert.doesNotMatch(childType, retiredTypes);
    }
  }
});

test("Client registry uses the declared schema objects", () => {
  for (let schema of SECTION_SCHEMAS) {
    let entry = WEAVERSE_COMPONENTS.find(
      (component) => component.schema.type === schema.type,
    );

    assert.ok(entry, `Missing client component: ${schema.type}`);
    assert.strictEqual(entry.schema, schema);
  }
});

test("Registered section fields declare a default value", () => {
  for (let schema of SECTION_SCHEMAS) {
    for (let group of schema.settings ?? []) {
      for (let input of group.inputs) {
        if (!input.name) continue;
        assert.ok(
          Object.hasOwn(input, "defaultValue"),
          `${schema.type}.${input.name} has no explicit default`,
        );
      }
    }
  }
});

test("Featured Product registers legacy children with their original settings and disables adding them", () => {
  for (let name of [
    "shipping",
    "heading",
    "description",
    "shop-now",
    "note",
    "image",
  ]) {
    let canonical = WEAVERSE_COMPONENTS.find(
      ({ schema }) => schema.type === `featured-product--${name}`,
    );
    let legacy = WEAVERSE_COMPONENTS.find(
      ({ schema }) => schema.type === `featured-product-${name}`,
    );
    assert.ok(canonical);
    assert.ok(legacy);
    assert.equal(legacy.default, canonical.default);
    assert.deepEqual(legacy.schema, {
      ...canonical.schema,
      type: `featured-product-${name}`,
      enabled: false,
    });
  }

  let group = SECTION_SCHEMAS.find(
    ({ type }) => type === "featured-product-spec-group",
  );
  let row = SECTION_SCHEMAS.find(
    ({ type }) => type === "featured-product-spec-row",
  );
  assert.ok(group);
  assert.ok(row);
  assert.equal(group.enabled, false);
  assert.equal(row.enabled, false);
  assert.deepEqual(group.childTypes, [row.type]);
});
