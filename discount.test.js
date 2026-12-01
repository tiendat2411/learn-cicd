const test = require("node:test");
const assert = require("node:assert/strict");
const { calculateDiscount } = require("./discount");

test("applies 10% discount correctly", () => {
  assert.equal(calculateDiscount(100000, 10), 90000);
});

test("throws error when discount exceeds 100%", () => {
  assert.throws(() => calculateDiscount(100000, 120));
});
