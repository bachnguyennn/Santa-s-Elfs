import { createGroup, expect, test } from "./helpers";

test("wishlist saves keep newer edits and draw the pencil check only after success", async ({ context, page }) => {
  const group = await createGroup(context, { organizerParticipates: true });
  const id = group.organizerParticipantId!;
  await page.goto(`/p/${id}/profile`);
  const about = page.locator("#about");
  const save = page.getByRole("button", { name: "Save profile" });
  const status = page.getByRole("status").filter({ hasText: /Saving|saved|unsaved/i });
  let release!: () => void;
  const held = new Promise<void>(resolve => { release = resolve; });
  let calls = 0;
  await page.route(`**/api/p/${id}/profile`, async route => {
    calls++;
    if (calls === 1) await held;
    if (calls === 2) {
      await route.fulfill({ status: 503, json: { error: { code: "INTERNAL", message: "Please try again." } } });
      return;
    }
    await route.continue();
  });
  await about.fill("Books");
  await save.click();
  await expect(status).toHaveText("Saving…");
  await expect(page.getByRole("button", { name: "Saving…" })).toBeFocused();
  await page.locator("form").evaluate(form => (form as HTMLFormElement).requestSubmit());
  await about.fill("Books and tea");
  release();
  await expect(status).toHaveText("Unsaved changes");
  await expect(about).toHaveValue("Books and tea");
  expect(calls).toBe(1);
  await save.click();
  await expect(page.locator("form").getByRole("alert")).toContainText("Please try again");
  await expect(about).toHaveValue("Books and tea");
  await expect(page.locator(".wishlist-check-pencil")).toHaveCount(0);
  await page.getByRole("button", { name: "Retry save" }).click();
  await expect(status).toHaveText("Saved");
  await expect(save).toBeFocused();
  await expect(page.locator(".wishlist-check-pencil")).toHaveCSS("animation-name", "wishlist-pencil");
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await about.fill(`Tea and books, ${width}`);
    await save.scrollIntoViewIfNeeded();
    const before = await save.boundingBox();
    await save.press("Enter");
    await expect(status).toHaveText("Saved");
    await expect(page.locator(".wishlist-check-pencil")).toHaveCSS("animation-name", "none");
    expect(await save.boundingBox()).toEqual(before);
    await status.locator("..").screenshot({ path: test.info().outputPath(`saved-${width}.png`) });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await page.reload();
  await expect(about).toHaveValue("Tea and books, 1440");
});
