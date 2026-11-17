import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const root = "test-results";
const base = (process.env.DESIGN_BASE_URL || "http://127.0.0.1:4174").replace(
  /\/$/,
  "",
);
const browser = await chromium.launch({
  ...(process.env.DESIGN_CHROME
    ? { executablePath: process.env.DESIGN_CHROME }
    : {}),
});
const errors = [];
await mkdir(root, { recursive: true });
async function capture(page, name) {
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${root}/proof-${name}.png` });
}
async function focusIs(page, id) {
  assert.equal(await page.evaluate(() => document.activeElement.id), id);
}
async function noOverflow(page, width) {
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
    false,
    `overflow at ${width}px`,
  );
}
function logErrors(page) {
  page.on("pageerror", (error) => errors.push(error.message));
}
try {
  const desktop = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce",
  });
  logErrors(desktop);
  await desktop.goto(`${base}/product-ui/website.html`);
  await capture(desktop, "website-1440");
  for (const width of [320, 390, 741, 768, 1440]) {
    await desktop.setViewportSize({ width, height: 1000 });
    await noOverflow(desktop, width);
    const headline = await desktop.locator("h1 span").boundingBox();
    assert.ok(
      headline.x + headline.width <= width,
      `clipped headline at ${width}px`,
    );
  }
  const compare = desktop.locator("summary");
  await compare.focus();
  await desktop.keyboard.press("Enter");
  assert.match(await desktop.locator(".comparison").innerText(), /03[\s\S]*04/);
  await desktop.locator(".evidence").scrollIntoViewIfNeeded();
  await capture(desktop, "website-comparison");
  await desktop.getByRole("link", { name: "Review a sample proof" }).click();
  assert.match(desktop.url(), /product-ui\/index.html$/);
  await capture(desktop, "workspace-1440");
  const selected = desktop.getByRole("button", { name: /Fold No. 4 sleeve/ });
  const trim = desktop.getByRole("checkbox", { name: /Trim and bleed/ });
  const edition = desktop.getByRole("checkbox", { name: /Edition number/ });
  const approve = desktop.getByRole("button", { name: "Approve proof" });
  assert.equal(await approve.isDisabled(), true);
  await trim.focus();
  await desktop.keyboard.press("Space");
  assert.equal(await approve.isDisabled(), true);
  await desktop.keyboard.press("Tab");
  await focusIs(desktop, "edition");
  await desktop.keyboard.press("Space");
  await desktop.keyboard.press("Tab");
  await focusIs(desktop, "approve");
  await desktop.keyboard.press("Enter");
  await focusIs(desktop, "undo");
  assert.match(await selected.innerText(), /Approved/);
  assert.match(
    await desktop.locator("#status").innerText(),
    /Fold No. 4 sleeve approved/,
  );
  await desktop.keyboard.press("Enter");
  await focusIs(desktop, "approve");
  assert.equal((await trim.isChecked()) && (await edition.isChecked()), true);
  assert.match(await selected.innerText(), /Needs review/);
  await desktop.getByLabel("Show").selectOption("approved");
  assert.equal(
    await desktop.getByText("No proofs match this filter.").isVisible(),
    true,
  );
  await desktop.getByRole("button", { name: "Show all proofs" }).click();
  await focusIs(desktop, "filter");
  assert.equal(await selected.isVisible(), true);

  const phone = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  logErrors(phone);
  await phone.goto(`${base}/product-ui/website.html`);
  await capture(phone, "website-390");
  await phone.getByRole("link", { name: "Review a sample proof" }).tap();
  const phoneFilter = phone.getByLabel("Show");
  const fold = phone.getByRole("button", { name: /Fold No. 4 sleeve/ });
  await phoneFilter.selectOption("pending");
  await fold.tap();
  await phone.getByRole("checkbox", { name: /Trim and bleed/ }).tap();
  await phone.getByRole("checkbox", { name: /Edition number/ }).tap();
  await phone.getByRole("button", { name: "Approve proof" }).tap();
  await phone.getByRole("button", { name: /Back to queue/ }).tap();
  assert.equal(await fold.isVisible(), false);
  assert.equal(
    await phone.locator("#result-count").innerText(),
    "1 of 2 proofs",
  );
  await phone.getByRole("button", { name: "Undo approval" }).tap();
  assert.equal(await phoneFilter.inputValue(), "pending");
  assert.equal(
    await phone.locator("#result-count").innerText(),
    "2 of 2 proofs",
  );
  assert.equal(
    await fold.evaluate((button) => button === document.activeElement),
    true,
  );
  await capture(phone, "workspace-restored-390");

  const blocked = phone.getByRole("button", { name: /Spring press sheet/ });
  await blocked.tap();
  await focusIs(phone, "proof-title");
  assert.equal(
    await phone
      .getByText("Image permission is missing.", { exact: false })
      .isVisible(),
    true,
  );
  await phone.getByRole("checkbox", { name: /Trim and bleed/ }).tap();
  await phone.getByRole("checkbox", { name: /Edition number/ }).tap();
  assert.equal(
    await phone.getByRole("button", { name: "Approve proof" }).isDisabled(),
    true,
  );
  await capture(phone, "workspace-blocked-390");
  await phone.setViewportSize({ width: 320, height: 800 });
  await noOverflow(phone, 320);
  await phone.getByRole("button", { name: /Back to queue/ }).tap();
  assert.equal(
    await blocked.evaluate((button) => button === document.activeElement),
    true,
  );
  assert.equal(
    await phone
      .getByRole("heading", { name: "Spring press sheet" })
      .isVisible(),
    false,
  );

  const noJs = await browser.newPage({ javaScriptEnabled: false });
  await noJs.goto(`${base}/product-ui/website.html`);
  await noJs.locator("summary").click();
  assert.equal(await noJs.locator(".comparison").isVisible(), true);
  await noJs.getByRole("link", { name: "Review a sample proof" }).click();
  assert.equal(
    await noJs.getByText("Turn on JavaScript", { exact: false }).isVisible(),
    true,
  );
  assert.deepEqual(errors, []);
  console.log(
    "Proof Desk: site-to-workspace handoff, keyboard approval/undo, filter recovery, touch drill-in and blocker, widths 320–1440, no-JS fallback",
  );
} finally {
  await browser.close();
}
