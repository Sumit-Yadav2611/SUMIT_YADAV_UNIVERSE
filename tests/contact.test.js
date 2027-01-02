import test from "node:test";
import assert from "node:assert/strict";
import contact from "../api/contact.js";
import { email } from "../src/profile.js";

const sample = { name: " Sam ", email: "sam+role@example.org", message: " Let's work together! " };
const origin = "https://sumit-yadav-universe.vercel.app";
async function request(body = sample, options = {}) {
  const headers = { origin, "content-type": "application/json", ...options.headers };
  const res = {
    setHeader() {},
    status(n) { this.statusCode = n; return this; },
    json({ code }) { return [this.statusCode, code]; },
  };
  return contact({ method: options.method ?? "POST", headers, body }, res);
}

test("rejects invalid submissions without sending mail", async t => {
  const mail = t.mock.method(globalThis, "fetch", () => assert.fail("Unexpected mail"));
  assert.deepEqual(await request(sample, { method: "GET" }), [405, "method"]);
  assert.deepEqual(await request(sample, { headers: { origin: "https://example.org" } }), [403, "origin"]);
  assert.deepEqual(await request(sample, { headers: { "content-type": "text/plain" } }), [415, "format"]);
  for (const fields of [{ name: "  " }, { name: "a\nBcc: me" }, { email: "no@" }, { website: "spam" },
    { email: "a@test.org,b@test.org" }, { message: "  " }, { message: "a".repeat(1501) }]) {
    assert.deepEqual(await request({ ...sample, ...fields }), [400, "invalid"]);
  }
  assert.equal(mail.mock.calls.length, 0);
});

test("forwards only contact details, with the visitor as reply address", async t => {
  const mail = t.mock.method(globalThis, "fetch", async () => Response.json({ success: "true" }));
  assert.deepEqual(await request({ ...sample, _cc: "other@example.com", to: "third@example.com" }), [200, "accepted"]);
  const [url, opts] = mail.mock.calls[0].arguments;
  assert.equal(url, "https://formsubmit.co/ajax/" + email);
  assert.equal(opts.method, "POST");
  assert.deepEqual(JSON.parse(opts.body), {
    name: "Sam", email: sample.email, message: sample.message.trim(),
    _subject: "Portfolio enquiry from Sam", _url: origin + "/", _template: "table",
  });
});

test("never reports activation, throttling or provider errors as successful delivery", async t => {
  const mail = t.mock.method(globalThis, "fetch", async () => Response.json({ success: true, message: "Please activate" }));
  assert.deepEqual(await request(), [503, "activation"]);
  mail.mock.mockImplementation(async () => Response.json({ success: "false" }));
  assert.deepEqual(await request(), [502, "rejected"]);
  mail.mock.mockImplementation(async () => new Response(null, { status: 429 }));
  assert.deepEqual(await request(), [429, "limited"]);
  mail.mock.mockImplementation(async () => new Response("html"));
  assert.deepEqual(await request(), [502, "unavailable"]);
  mail.mock.mockImplementation(async () => { throw new DOMException("Network", "TimeoutError"); });
  assert.deepEqual(await request(), [504, "timeout"]);
});
