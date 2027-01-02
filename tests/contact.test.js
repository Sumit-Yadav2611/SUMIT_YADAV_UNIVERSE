import test from "node:test";
import assert from "node:assert/strict";
import { draftLinks } from "../src/contact.js";

const recipient = "sumitkrishna1126@gmail.com";
const sample = {
  name: "Sam & Co", from: "sam+jobs@example.org",
  message: "A role in C++?\nLet's talk. नमस्ते &bcc=other@example.org #testing",
};

test("both services preserve the exact recipient, subject, multiline body and signature", () => {
  const { gmail, outlook, body } = draftLinks(sample);
  assert.equal(body, sample.message + "\n\nSam & Co\nsam+jobs@example.org");
  for (const url of [new URL(gmail), new URL(outlook)]) {
    const params = url.searchParams;
    assert.deepEqual(params.getAll("to"), [recipient]);
    assert.equal(params.get(url.hostname === "mail.google.com" ? "su" : "subject"), "Portfolio enquiry from Sam & Co");
    assert.equal(params.get("body"), body);
    assert.equal(params.has("bcc"), false);
    assert.equal(url.hash, "");
  }
});

test("links open the compose views even when the visitor writes in webmail", () => {
  const { gmail, outlook } = draftLinks({ name: "", from: "", message: "" });
  assert.equal(new URL(gmail).origin, "https://mail.google.com");
  assert.equal(new URL(gmail).searchParams.get("view"), "cm");
  assert.equal(new URL(outlook).origin, "https://outlook.live.com");
  assert.equal(new URL(outlook).pathname, "/mail/0/deeplink/compose");
  for (const url of [gmail, outlook]) {
    const params = new URL(url).searchParams;
    assert.equal(params.get("to"), recipient);
    assert.equal(params.get("body"), "");
  }
});

test("optional fields leave no empty signature lines or extra subject lines", () => {
  const { gmail, body } = draftLinks({ name: "  Sam\nK.  ", from: " ", message: " Hello!  " });
  assert.equal(body, "Hello!\n\nSam K.");
  assert.equal(new URL(gmail).searchParams.get("su"), "Portfolio enquiry from Sam K.");
});
