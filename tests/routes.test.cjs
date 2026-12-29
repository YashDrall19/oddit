const assert = require("node:assert/strict");
const test = require("node:test");
const { existsSync } = require("node:fs");
const { Socket } = require("node:net");
const { JSDOM } = require("jsdom");
const next = require("next");
const {
  createRequestResponseMocks,
} = require("next/dist/server/lib/mock-request");

test("Production route graph, SEO, assets, and contact actions", async (t) => {
  const app = next({ dev: false, hostname: "localhost", port: 3000 });
  await app.prepare();
  t.after(() => app.close());
  async function get(url, expected = 200) {
    const bytes = [];
    const { req, res } = createRequestResponseMocks({
      url,
      headers: { host: "localhost:3000", "user-agent": "Googlebot" },
      socket: new Socket(),
      resWriter: (chunk) => {
        bytes.push(Buffer.from(chunk));
        return true;
      },
    });
    await app.getRequestHandler()(req, res);
    assert.equal(res.statusCode, expected, url);
    return Buffer.concat(bytes).toString();
  }
  const domain = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  const queue = new Set(["/"]),
    titles = new Set(),
    descriptions = new Set();
  for (const url of queue) {
    const { window } = new JSDOM(await get(url));
    const doc = window.document;
    assert.equal(doc.querySelectorAll("h1").length, 1, url);
    assert.ok(doc.title && !titles.has(doc.title), url);
    titles.add(doc.title);
    const desc = doc.querySelector("meta[name=description]")?.content;
    assert.ok(desc && !descriptions.has(desc), url);
    descriptions.add(desc);
    assert.ok(doc.querySelector('meta[property="og:title"]'), url);
    assert.ok(doc.querySelector('a[href="tel:+918377059488"]'));
    assert.ok(doc.querySelector('a[href="mailto:drall.yash@gmail.com"]'));
    assert.equal(
      new URL(doc.querySelector(".whatsapp").href).searchParams.get("text"),
      "Hello! I visited your website and would like to discuss a project.",
    );
    if (domain) {
      assert.equal(
        doc.querySelector('link[rel="canonical"]').href,
        domain + url,
      );
      assert.equal(
        doc.querySelector('meta[property="og:image"]').content,
        domain + "/share",
      );
    }
    const schema = [
      ...doc.querySelectorAll('script[type="application/ld+json"]'),
    ].map((s) => JSON.parse(s.textContent)["@type"]);
    assert.ok(schema.includes("Organization"));
    if (url.startsWith("/services/")) assert.ok(schema.includes("Service"));
    for (const el of doc.querySelectorAll("a")) {
      const href = el.getAttribute("href");
      assert.ok(href);
      if (href.startsWith("/")) queue.add(href.split("?")[0]);
      else if (href.startsWith("#"))
        assert.ok(doc.getElementById(href.slice(1)), href);
      else assert.match(href, /^(https:|mailto:|tel:)/);
    }
    for (const el of doc.images) {
      assert.ok(el.hasAttribute("alt"));
      assert.ok(existsSync("public" + el.src), el.src);
    }
    window.close();
  }
  assert.equal(queue.size, 19);
  for (const prefix of ["/services/", "/projects/"]) {
    assert.equal(
      [...queue].filter((path) => path.startsWith(prefix)).length,
      7,
    );
    await get(prefix + "does-not-exist", 404);
  }
  assert.match(await get("/robots.txt"), /User-Agent/i);
  const map = await get("/sitemap.xml");
  assert.match(map, /<urlset/);
  if (domain)
    for (const url of queue)
      assert.ok(map.includes("<loc>" + domain + url + "</loc>"));
  for (const url of queue) {
    if (!url.startsWith("/services/")) continue;
    const service = url.split("/").pop();
    const { window } = new JSDOM(await get("/contact?service=" + service));
    assert.equal(window.document.querySelector("#service").value, service);
    window.close();
  }
});
