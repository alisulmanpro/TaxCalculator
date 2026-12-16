import { test } from "node:test";
import assert from "node:assert/strict";
import { shareLevel, slabLevel } from "../lib/tax-level.ts";

test("tax figures are coloured by how heavy they are", () => {
  assert.deepEqual([0, 4.99, 5, 11.99, 12, 30].map(shareLevel), ["low", "low", "mid", "mid", "high", "high"]);
  assert.deepEqual([0, 1, 11, 20, 25, 35].map(slabLevel), ["low", "low", "mid", "mid", "high", "high"]);
});
