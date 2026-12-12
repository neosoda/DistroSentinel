import { test } from "node:test";
import assert from "node:assert/strict";
import { csvCell } from "../src/utils/csv.ts";

test("CSV preserves commas, quotes, CR and LF", () => {
  assert.equal(csvCell('a,b'), '"a,b"');
  assert.equal(csvCell('a"b'), '"a""b"');
  assert.equal(csvCell('a\rb'), '"a\rb"');
  assert.equal(csvCell('a\nb'), '"a\nb"');
  assert.equal(csvCell(null), '');
});
test("CSV neutralizes potential spreadsheet formulas", () => {
  for (const value of ['=1+1', '+1', '-1', '@SUM(A1)', '  =1', '\t=1']) {
    assert.equal(csvCell(value), "'" + value);
  }
  assert.equal(csvCell('Linux - BSD'), 'Linux - BSD');
});
