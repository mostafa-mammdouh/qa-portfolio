import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
import { preview } from "vite";
const server = process.env.PUBLIC_URL
  ? null
  : await preview({
      preview: { port: 4173, strictPort: true, host: "127.0.0.1" },
    });
const b = await chromium.launch();
try {
  const c = await b.newContext({ reducedMotion: "reduce" }),
    p = await c.newPage();
  p.setDefaultTimeout(10000);
  const errors = [];
  p.on("pageerror", (err) => errors.push(err.message));
  for (const width of [390, 1440, 320, 768]) {
    await p.setViewportSize({ width, height: 940 });
    await p.goto(process.env.PUBLIC_URL || "http://127.0.0.1:4173/");
    await p.locator("h1").waitFor();
    await p.evaluate(() => document.fonts.ready);
    if (width === 1440 || width === 390)
      await p.screenshot({ path: width + ".png" });
    await p.locator(".note").click();
    assert.equal(new URL(p.url()).hash, "#checkout");
    await p
      .locator("#checkout")
      .getByText("All 55 checks passed", { exact: false })
      .waitFor();
    if (width < 768) await p.locator("button").click();
    await p.locator("nav a").first().click();
    assert.equal(new URL(p.url()).hash, "#about");
    await p.evaluate(() =>
      document.querySelectorAll("details").forEach((d) => (d.open = true)),
    );
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "Overflow " + width,
    );
    if (width === 1440 || width === 390) {
      const result = await new AxeBuilder({ page: p }).analyze();
      assert.deepEqual(
        result.violations.map((v) => [v.id, v.nodes[0].target]),
        [],
      );
    }
  }
  for (const href of new Set(
    await p
      .locator("a")
      .evaluateAll((a) => a.map((x) => x.getAttribute("href"))),
  )) {
    if (href.startsWith("#")) assert.equal(await p.locator(href).count(), 1);
    if (href.startsWith("./")) {
      const r = await c.request.get(new URL(href, p.url()).href);
      assert(r.ok(), href);
      const bytes = await r.body();
      assert(bytes.length > 100);
      if (href.endsWith(".zip"))
        assert.equal(bytes.subarray(0, 4).toString("hex"), "504b0304", href);
      if (href.endsWith(".pdf"))
        assert.equal(bytes.subarray(0, 4).toString(), "%PDF");
    }
  }
  // Check each published snapshot against the corresponding project row.
  const rows = p.locator(".runs article");
  assert.equal(await rows.count(), 4);
  const reportPage = await c.newPage();
  let verifiedPasses = 0;
  for (const row of await rows.all()) {
    const project = row.locator("a").first();
    const url = new URL(await project.getAttribute("href"), p.url()).href;
    await reportPage.goto(url);
    assert.equal(
      await reportPage.locator("main b").innerText(),
      await row.locator("strong").innerText(),
    );
    assert.equal(
      await reportPage.locator("a").first().getAttribute("href"),
      await row.locator("a").last().getAttribute("href"),
    );
    const count = parseInt(await row.locator("strong").innerText(), 10);
    assert.equal(await reportPage.locator("tbody tr").count(), count);
    verifiedPasses += count;
    assert(
      (await reportPage.locator("td:last-child").allTextContents()).every(
        (x) => x === "passed",
      ),
    );
    await reportPage.setViewportSize({ width: 320, height: 800 });
    assert(
      await reportPage.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      url,
    );
    const scan = await new AxeBuilder({ page: reportPage }).analyze();
    assert.deepEqual(
      scan.violations.map((v) => v.id),
      [],
    );
  }
  assert.equal(
    await p.locator(".totals strong").innerText(),
    `${verifiedPasses} passed`,
  );
  await reportPage.close();
  for (const id of ["walkthrough", "reports", "checkout"]) {
    const direct = await c.newPage();
    await direct.goto(new URL("#" + id, p.url()).href);
    const target = direct.locator("#" + id);
    await target.waitFor();
    await direct.evaluate(() => document.fonts.ready);
    const box = await target.boundingBox();
    assert(box && box.y >= -100 && box.y < 200, "Direct link to " + id);
    await direct.close();
  }
  const tour = p.locator("#walkthrough video");
  const media = await tour.evaluate(async (video) => {
    await video.play();
    video.pause();
    return [video.videoWidth, video.videoHeight, Math.round(video.duration)];
  });
  assert.deepEqual(media, [1600, 900, 71]);
  const clip = p.waitForEvent("download");
  await p.locator(".tour-download").click();
  assert.equal((await clip).suggestedFilename(), "qa-walkthrough.mp4");
  const download = p.waitForEvent("download");
  await p.locator("a[download]").first().click();
  assert.equal((await download).suggestedFilename(), "Mostafa-Mamdouh.pdf");
  assert.deepEqual(errors, []);
  console.log("Passed layout, axe, links, video playback, MP4 and CV downloads");
} finally {
  await b.close();
  await server?.close();
}
