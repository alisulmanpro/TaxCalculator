import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { officialSources } from "../lib/official-sources.ts";

test("every official source has a logo file in public/ with the declared pixel size", () => {
  assert.equal(officialSources.length, 3);
  for (const { id, logo } of officialSources) {
    assert.equal(logo.src, `/sources/${id}.png`);
    const png = readFileSync(`public${logo.src}`);
    // PNG header: width and height are the two big-endian numbers at bytes 16 and 20.
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [logo.width, logo.height], id);
  }
});
