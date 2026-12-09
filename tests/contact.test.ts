import { test } from "node:test";
import assert from "node:assert/strict";
import { buildPayload, CONTACT_ENDPOINT, mailtoHref, sendContactMessage, validateContact } from "../lib/contact.ts";

const good = { name: " Ali ", email: " ali@example.com ", message: " The result looks wrong. " };
const payload = buildPayload(good, "test-key", false);
const answer = (status: number, body: string) => (async () => new Response(body, { status })) as typeof fetch;

test("contact: empty, blank and half-typed values are refused, in form order", () => {
  assert.deepEqual(Object.keys(validateContact({ name: "  ", email: "", message: "\n" })), ["name", "email", "message"]);
  assert.deepEqual(Object.keys(validateContact({ ...good, email: "ali@example" })), ["email"]);
  assert.deepEqual(validateContact(good), {});
});

test("contact: the message is trimmed and sent to Web3Forms as JSON", async () => {
  let sent: { url: string; body: Record<string, unknown> } | undefined;
  const spy = (async (url: string | URL | Request, init?: RequestInit) => {
    sent = { url: String(url), body: JSON.parse(String(init?.body)) };
    return new Response('{"success":true}');
  }) as typeof fetch;
  assert.deepEqual(await sendContactMessage(payload, spy), { ok: true });
  assert.equal(sent?.url, CONTACT_ENDPOINT);
  assert.equal(sent?.body.access_key, "test-key");
  assert.equal(sent?.body.name, "Ali");
  assert.equal(sent?.body.email, "ali@example.com");
  assert.equal(sent?.body.botcheck, false);
});

test("contact: only a clear success counts as sent", async () => {
  assert.deepEqual(await sendContactMessage(payload, answer(200, '{"success":false}')), { ok: false, reason: "rejected" });
  assert.deepEqual(await sendContactMessage(payload, answer(500, "oops")), { ok: false, reason: "rejected" });
  assert.deepEqual(await sendContactMessage(payload, answer(200, "<html>")), { ok: false, reason: "rejected" });
  assert.deepEqual(await sendContactMessage(payload, answer(429, "{}")), { ok: false, reason: "rate-limit" });
  const down = (async () => {
    throw new TypeError("network down");
  }) as typeof fetch;
  assert.deepEqual(await sendContactMessage(payload, down), { ok: false, reason: "network" });
});

test("contact: the email fallback keeps what was typed", () => {
  const href = mailtoHref("contact@findtaxcalculator.com", good);
  assert.ok(href.startsWith("mailto:contact@findtaxcalculator.com?subject="));
  assert.ok(decodeURIComponent(href).includes("The result looks wrong.\n\nAli\nali@example.com"));
});
