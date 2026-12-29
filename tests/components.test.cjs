const assert = require("node:assert/strict");
const test = require("node:test");
const { JSDOM } = require("jsdom");
const { window } = new JSDOM('<div id="root"></div>', {
  url: "https://example.org/",
  pretendToBeVisual: true,
});
for (const k of [
  "window",
  "document",
  "HTMLElement",
  "HTMLInputElement",
  "Node",
  "Event",
  "MouseEvent",
  "getComputedStyle",
  "requestAnimationFrame",
  "cancelAnimationFrame",
  "location",
  "history",
  "self",
])
  globalThis[k] = window[k];
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
globalThis.matchMedia = window.matchMedia = () => ({
  matches: true,
  addEventListener() {},
  removeEventListener() {},
});
window.HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};
window.HTMLDialogElement.prototype.close = function () {
  this.open = false;
};
globalThis.IntersectionObserver = window.IntersectionObserver = class {
  observe() {}
  disconnect() {}
  unobserve() {}
};
const React = require("react"),
  { act } = React,
  { createRoot } = require("react-dom/client");
const bundle = require("./bundle.cjs");
const { Accordion, ContactForm, Portfolio, Exhibit, Navigation, Top } = bundle(
  'export {default as Accordion} from "./components/Accordion";export {default as ContactForm} from "./components/ContactForm";export {default as Portfolio} from "./components/Portfolio";export {default as Exhibit} from "./components/Exhibit";export {Navigation,Top} from "./components/Navigation"',
);
const $ = (selector) => document.querySelector(selector),
  all = (selector) => [...document.querySelectorAll(selector)];
const click = async (el) =>
  act(async () => {
    el.click();
  });
const root = createRoot($("#root"));
const mount = async (c, props = {}) =>
  act(async () => root.render(React.createElement(c, props)));
test.after(async () => {
  await act(async () => root.unmount());
  window.close();
});
test("Accordion opens, switches and collapses", async () => {
  await mount(Accordion, {
    items: [
      ["One", "First"],
      ["Two", "Second"],
    ],
  });
  const buttons = all("button");
  await click(buttons[0]);
  assert.equal(buttons[0].ariaExpanded, "true");
  await click(buttons[1]);
  assert.equal(buttons[0].ariaExpanded, "false");
  await click(buttons[1]);
  assert.equal(buttons[1].ariaExpanded, "false");
});
test("Portfolio filters and horizontal showcase controls", async () => {
  await mount(Portfolio);
  const filters = all("button");
  assert.equal(filters.length, 8);
  const found = new Set();
  for (const button of filters.slice(1)) {
    await click(button);
    assert.equal(all(".project").length, 1);
    found.add($(".project").href);
  }
  assert.equal(found.size, 7);
  await click(filters[0]);
  assert.equal(all(".project").length, 7);
  await mount(Portfolio, { featured: true });
  let calls = 0;
  $(".rail").scrollTo = () => {
    calls++;
  };
  await click($('[aria-label="Next project"]'));
  await click($('[aria-label="Previous project"]'));
  assert.equal(calls, 2);
});
test("Reduced-motion sculpture controls wrap correctly", async () => {
  await mount(Exhibit);
  const [prev, next] = all("button");
  await click(prev);
  assert.match($(".poster").src, /form-2/);
  await click(next);
  assert.match($(".poster").src, /form-0/);
  await click(next);
  assert.match($(".poster").src, /form-1/);
});
test("Mobile menu, navigation, back to top", async (t) => {
  await mount(Navigation);
  await click($(".hamburger"));
  assert.ok($("dialog").open);
  assert.equal(all("dialog nav a").length, 5);
  await click($("dialog button"));
  await new Promise((done) => setTimeout(done, 10));
  assert.ok(!$("dialog").open);
  const mock = t.mock.method(window, "scrollTo", () => {});
  await mount(Top);
  await click($("button"));
  assert.equal(mock.mock.calls[0].arguments[0].top, 0);
});
test("Form handles service selection, validation, failure, retry, success and reset", async (t) => {
  await mount(ContactForm, { initial: "crm-solutions" });
  assert.equal($("#service").value, "crm-solutions");
  const mock = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ ok: false }, { status: 503 }),
  );
  await click($("button"));
  assert.equal(mock.mock.callCount(), 0);
  assert.equal(all("[aria-invalid=true]").length, 4);
  for (const [k, v] of Object.entries({
    name: "Test Person",
    email: "test@example.org",
    phone: "+911234567890",
    description: "I need a CRM integration.",
  })) {
    const el = $("#" + k);
    await act(async () => {
      Object.getOwnPropertyDescriptor(
        Object.getPrototypeOf(el),
        "value",
      ).set.call(el, v);
      el.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }
  await click($("button"));
  assert.ok($("[role=alert]"));
  assert.equal($("#name").value, "Test Person");
  assert.equal(mock.mock.callCount(), 1);
  mock.mock.mockImplementation(async () => Response.json({ ok: true }));
  await click($("button"));
  assert.ok($("[role=status]"));
  await click($("button"));
  assert.equal($("#name").value, "");
});

test("All sculpture meshes have valid normals and fit the camera on mobile and desktop", () => {
  const { sculpture } = bundle(
    'export {sculpture} from "./lib/sculpture"',
    "bundle",
  );
  for (const variant of [0, 1, 2])
    for (const small of [true, false]) {
      const geo = sculpture(variant, small);
      const { normal, position, shade } = geo.attributes;
      assert.ok(geo.index.count > 0);
      assert.ok(geo.index.array.every((i) => i < position.count));
      assert.equal(shade.count, position.count);
      assert.ok(shade.array.every((a) => a > 0 && a <= 1));
      assert.ok(
        position.array.every((v) => Number.isFinite(v) && Math.abs(v) < 1),
      );
      assert.ok(normal.array.every(Number.isFinite));
      if (small) assert.ok(position.count < 25000);
      geo.dispose();
    }
});
