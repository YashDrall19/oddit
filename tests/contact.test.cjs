const test = require("node:test");
const assert = require("node:assert/strict");
const bundle = require("./bundle.cjs");
const data = {
  name: "Test Person",
  email: "test@example.org",
  phone: "+91 1234567890",
  description: "A new website for our studio.",
  service: "website-development",
};
function setup(t) {
  const env = { ...process.env };
  t.after(() => {
    process.env = env;
  });
  for (const key of [
    "CONTACT_TO",
    "CONTACT_FROM",
    "CONTACT_WEBHOOK_URL",
    "CONTACT_WEBHOOK_TOKEN",
    "RESEND_API_KEY",
    "NEXT_PUBLIC_SITE_URL",
  ])
    delete process.env[key];
  const { POST } = bundle('export {POST} from "./app/api/contact/route"');
  return (body = data, headers = {}) =>
    POST(
      new Request("https://example.org/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...headers },
        body: typeof body === "string" ? body : JSON.stringify(body),
      }),
    );
}
test("Rejects spam and malformed, cross-site or oversized requests", async (t) => {
  const post = setup(t);
  for (const patch of [
    { name: "" },
    { description: "short" },
    { website: "spam" },
    { email: "bad" },
    { service: "fake" },
    { phone: "abcd" },
    { to: "other@example.org" },
  ])
    assert.equal((await post({ ...data, ...patch })).status, 422);
  assert.equal((await post("bad json")).status, 400);
  assert.equal(
    (await post(data, { origin: "https://other.example.org" })).status,
    403,
  );
  assert.equal(
    (await post(data, { "content-type": "text/plain" })).status,
    415,
  );
  assert.equal((await post("a".repeat(32769))).status, 413);
  assert.equal((await post()).status, 503);
});
test("Requires email provider acknowledgement and throttles repeated submissions", async (t) => {
  const post = setup(t);
  process.env.RESEND_API_KEY = "test";
  process.env.CONTACT_FROM = "sender@example.org";
  const mock = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ id: "test" }),
  );
  const ok = await post();
  assert.deepEqual(await ok.json(), { ok: true });
  const [url, options] = mock.mock.calls[0].arguments;
  assert.equal(url, "https://api.resend.com/emails");
  assert.equal(JSON.parse(options.body).reply_to, data.email);
  for (const result of [
    () => Response.json({}),
    () => new Response(null, { status: 500 }),
    () => {
      throw Error("timeout");
    },
  ]) {
    mock.mock.mockImplementation(result);
    assert.equal((await post()).status, 502);
  }
  assert.equal((await post()).status, 429);
  assert.equal(mock.mock.callCount(), 4);
});
test("Custom endpoint must explicitly accept the enquiry", async (t) => {
  const post = setup(t);
  process.env.CONTACT_WEBHOOK_URL = "https://example.org/receive";
  const mock = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ ok: false }),
  );
  assert.equal((await post()).status, 502);
  mock.mock.mockImplementation(() => Response.json({ ok: true }));
  assert.equal((await post()).status, 200);
  assert.equal(
    mock.mock.calls[0].arguments[0],
    process.env.CONTACT_WEBHOOK_URL,
  );
});
