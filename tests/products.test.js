import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { productIconGlyphs, productTagTypes } from "../src/data/productMetadata.js";

const products = JSON.parse(
  await readFile(new URL("../src/data/products.json", import.meta.url), "utf8"),
);

test("catalog product IDs are unique", () => {
  const ids = products.map(({ id }) => id);
  assert.equal(new Set(ids).size, ids.length);
});

test("catalog products satisfy the fields used by the product cards", () => {
  for (const product of products) {
    assert.ok(typeof product.id === "string" && product.id.trim());
    assert.ok(typeof product.name === "string" && product.name.trim());
    assert.ok(typeof product.description === "string" && product.description.trim());
    assert.ok(Number.isFinite(product.price) && product.price >= 0);
    assert.ok(["month", "one-time"].includes(product.period));
    assert.ok(typeof product.tag === "string" && product.tag.trim());
    assert.ok(productTagTypes.includes(product.tagType));
    assert.ok(Array.isArray(product.features) && product.features.length > 0);
    assert.ok(product.features.every((feature) => typeof feature === "string" && feature.trim()));
    assert.ok(Object.hasOwn(productIconGlyphs, product.icon));
  }
});
