const assert = require("node:assert/strict");
const test = require("node:test");
const fs = require("node:fs");
const { JSDOM } = require("jsdom");
const { window } = new JSDOM(
  fs.readFileSync(".next/server/app/index.html", "utf8"),
  { url: "https://example.org/", pretendToBeVisual: true },
);
for (const k of [
  "window",
  "Window",
  "document",
  "HTMLElement",
  "Element",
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
  "innerHeight",
  "innerWidth",
  "scrollY",
])
  globalThis[k] = window[k];
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
globalThis.matchMedia = window.matchMedia = (q) => ({
  matches: q.includes("no-preference"),
  addListener() {},
  removeListener() {},
  addEventListener() {},
  removeEventListener() {},
});
globalThis.ResizeObserver = window.ResizeObserver = class {
  observe() {}
  disconnect() {}
  unobserve() {}
};
window.scrollTo = () => {};
document
  .querySelectorAll("section:not(.hero),section:not(.hero) *,footer *")
  .forEach((el) => {
    el.getBoundingClientRect = () => new window.DOMRect(0, 1400, 800, 400);
  });
const React = require("react"),
  { act } = React,
  { createRoot } = require("react-dom/client");
const { Motion } = require("./bundle.cjs")(
  'export {default as Motion} from "./components/Motion"',
);
const { ScrollTrigger } = require("gsap/ScrollTrigger");
const { gsap } = require("gsap");
test("Home animations initialize and release ScrollTriggers on unmount", async (t) => {
  const container = document.createElement("div");
  document.body.prepend(container);
  const root = createRoot(container);
  t.after(async () => {
    ScrollTrigger.disable();
    gsap.ticker.sleep();
    window.close();
  });
  await act(async () => root.render(React.createElement(Motion)));
  assert.ok(ScrollTrigger.getAll().length > 4);
  await act(async () => root.unmount());
  assert.equal(ScrollTrigger.getAll().length, 0);
});
