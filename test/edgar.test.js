import test from "node:test";
import assert from "node:assert/strict";
import { normalizeEdgarHit, searchEdgar } from "../src/edgar.js";

test("normalizeEdgarHit builds valid SEC filing URL", () => {
  const rec = normalizeEdgarHit({
    _id: "000123-26-000001:doc.xml",
    _source: { adsh: "000123-26-000001", form: "D", file_date: "2026-11-01", display_names: ["Acme Corp"], ciks: ["0001234567"] }
  });
  assert.equal(rec.form, "D");
  assert.ok(rec.secUrl.includes("sec.gov/Archives/edgar/data/1234567/"));
});

test("live smoke test queries SEC EDGAR EFTS", async () => {
  const items = await searchEdgar({ query: '"Form D"', forms: ["D"], maxResults: 3 });
  assert.ok(items.length > 0);
  assert.ok(items[0].form.startsWith("D"));
});
