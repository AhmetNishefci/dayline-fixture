import test from "node:test";
import assert from "node:assert/strict";
import { netPay } from "./payroll.js";

test("net pay applies tax", () => {
  assert.equal(netPay(10, 20, 0.5), 100);
});
