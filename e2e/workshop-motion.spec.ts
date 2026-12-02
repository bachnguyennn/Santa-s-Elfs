import { createGroup, email, expect, joinApi, test } from "./helpers";

test("the homepage closes with the postal recovery section at each layout size", async ({ page }) => {
  await page.goto("/");
  const section = page.getByRole("region", { name: "Already in an exchange?" });
  for (const width of [375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await section.scrollIntoViewIfNeeded();
    await expect(section.locator("img")).toHaveAttribute("src", "/art/ClosedEnv.webp");
    await expect(page.locator('img[data-art="workshop-plate"], img[data-art="village-street"]')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await section.screenshot({ path: test.info().outputPath(`postal-footer-${width}.png`) });
  }
  const link = section.getByRole("link", { name: "Recover my link" });
  await link.focus();
  await link.press("Enter");
  await expect(page).toHaveURL(/\/recover$/);
});

test("invite copy and draw readiness follow real action states", async ({ context, page }) => {
  const group = await createGroup(context, { organizerParticipates: true });
  await page.goto(`/o/${group.groupId}`);
  await expect(page.getByRole("heading", { name: "2 more people to go" })).toBeVisible();
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("button", { name: "Copy Invite link", exact: true }).click();
  await expect(page.getByRole("button", { name: "Copied Invite link", exact: true })).toBeVisible();
  const copiedCorrectly = await page.evaluate(async (value) => (await navigator.clipboard.readText()) === value, group.inviteUrl);
  expect(copiedCorrectly).toBe(true);
  await joinApi(context.request, group.inviteCode, "Rowan", email("motion-rowan"));
  await joinApi(context.request, group.inviteCode, "Lee", email("motion-lee"));
  await page.reload();
  await expect(page.getByRole("heading", { name: "Ready when you are" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Draw names", exact: true }).first()).toHaveAttribute("href", `/o/${group.groupId}/draw`);
});

test("@mobile exchange links show availability at every layout size", async ({ page, context }) => {
  const group = await createGroup(context, { organizerParticipates: true });
  await page.goto(`/p/${group.organizerParticipantId}`);
  const nav = page.getByRole("navigation", { name: "Village stops" });
  for (const width of [375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(nav).toContainText("Your envelope, after the draw");
    await expect(nav).toContainText("Letters, after the draw");
    await expect(nav.getByRole("link")).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await nav.screenshot({ path: test.info().outputPath(`exchange-links-${width}.png`) });
  }
  const wishlist = nav.getByRole("link", { name: /Gift House/ });
  await wishlist.focus();
  await wishlist.press("Enter");
  await expect(page).toHaveURL(/\/profile$/);
  await page.getByRole("link", { name: "SantaElf home" }).click();
  await expect(page).toHaveURL(url => url.pathname === "/");
});

test("@mobile the ribbon and stamp cutouts replay from the keyboard and settle with reduced motion", async ({ page }) => {
  for (const scene of [
    { route: "/", button: "Tie the bow", settled: "ElfPostPull" },
    { route: "/new", button: "Stamp the envelope", settled: "FlatStampedEnv" },
  ]) {
    for (const preference of ["no-preference", "reduce"] as const) {
      await page.emulateMedia({ reducedMotion: preference });
      await page.goto(scene.route);
      const button = page.getByRole("button", { name: scene.button, exact: true });
      const poses = button.locator(".workshop-cutouts");
      await expect(poses.locator(".cutout-ready")).toHaveCSS("opacity", "1");
      for (const key of ["Enter", "Space"]) {
        await button.press(key);
        if (preference === "no-preference") {
          // Inspect the middle drawing at a deterministic point in the sequence.
          const middle = await poses.evaluate(element => {
            const animations = element.getAnimations({ subtree: true });
            for (const animation of animations) animation.currentTime = 320;
            return getComputedStyle(element.querySelector(".cutout-action")!).opacity;
          });
          expect(middle).toBe("1");
        }
        await expect(poses.locator(".cutout-settled")).toHaveCSS("opacity", "1");
        await expect(poses.locator(".cutout-settled img")).toHaveAttribute("src", `/art/${scene.settled}.webp`);
        if (preference === "reduce") await expect(poses.locator(".cutout-action")).toHaveCSS("animation-name", "none");
        await expect(button).toBeFocused();
      }
      await expect.poll(() => poses.locator("img").evaluateAll(images => images.every(img => (img as HTMLImageElement).naturalWidth > 0))).toBe(true);
    }
  }
});
