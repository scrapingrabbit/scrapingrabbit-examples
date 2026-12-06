// Run: node --test scripts/params.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";

import { exampleParams, requestTimeoutSeconds } from "./params.mjs";

const param = (name, extra = {}) => ({ name, in: "query", schema: { type: "string" }, ...extra });

test("required params get their example; optional ones are left out", () => {
  const operation = { operationId: "a", parameters: [param("url", { required: true, example: "https://x.test" }), param("lang", { example: "en" })] };
  assert.deepEqual(exampleParams(operation), [["url", "https://x.test"]]);
});

test("a required param without an example fails loudly", () => {
  assert.throws(() => exampleParams({ operationId: "a", parameters: [param("url", { required: true })] }), /a: no example value for required parameter url/);
});

test("x-one-of: the first name that has an example is sent", () => {
  const operation = {
    operationId: "ads",
    "x-one-of": { names: ["advertiser_id", "domain"], exactly: false },
    parameters: [param("advertiser_id"), param("domain", { example: "nike.com" }), param("region", { example: "us" })],
  };
  assert.deepEqual(exampleParams(operation), [["domain", "nike.com"]]);
  const place = { operationId: "place", "x-one-of": { names: ["query", "data_id"], exactly: true }, parameters: [param("query", { example: "Blue Bottle" }), param("data_id", { example: "0x1:0x2" })] };
  assert.deepEqual(exampleParams(place), [["query", "Blue Bottle"]]);
});

test("x-one-of with no example on any name fails loudly", () => {
  const operation = { operationId: "photos", "x-one-of": { names: ["data_id", "url"], exactly: true }, parameters: [param("data_id"), param("url")] };
  assert.throws(() => exampleParams(operation), /photos: x-one-of \(data_id, url\) has no example/);
});

test("x-one-of naming a param the operation does not have fails loudly", () => {
  const operation = { operationId: "p", "x-one-of": { names: ["nope"], exactly: true }, parameters: [param("query", { example: "q" })] };
  assert.throws(() => exampleParams(operation), /p: x-one-of \(nope\) has no example/);
});

test("the Python example's timeout outlasts the operation's gateway time limit", () => {
  assert.equal(requestTimeoutSeconds({ "x-timeout-seconds": 30 }), 60);
  assert.equal(requestTimeoutSeconds({ "x-timeout-seconds": 70 }), 90);
  assert.equal(requestTimeoutSeconds({}), 60);
});
