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

test("invite copy and the workbench lamp follow real action states", async ({ context, page }) => {
  const group = await createGroup(context, { organizerParticipates: true });
  await page.goto(`/o/${group.groupId}`);
  await expect(page.locator(".workbench-lamp")).toHaveCount(0);
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("button", { name: "Copy Invite link", exact: true }).click();
  await expect(page.getByRole("button", { name: "Copied Invite link", exact: true })).toBeVisible();
  const copiedCorrectly = await page.evaluate(async (value) => (await navigator.clipboard.readText()) === value, group.inviteUrl);
  expect(copiedCorrectly).toBe(true);
  await joinApi(context.request, group.inviteCode, "Rowan", email("motion-rowan"));
  await joinApi(context.request, group.inviteCode, "Lee", email("motion-lee"));
  await page.reload();
  await expect(page.getByRole("link", { name: "Draw names", exact: true }).filter({ has: page.locator("svg.lucide-lamp-desk") }).first()).toHaveClass(/workbench-lamp/);
});

test("@mobile arrows carry the elf to every house and back without leaving the village", async ({ page, context }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  const group = await createGroup(context, { organizerParticipates: true });
  await page.goto(`/p/${group.organizerParticipantId}`);
  const nav = page.getByRole("group", { name: "Explore village houses" });
  const next = nav.getByRole("button", { name: "Next house" });
  const previous = nav.getByRole("button", { name: "Previous house" });
  const guide = page.locator(".village-guide");
  await expect(previous).toBeDisabled();
  const elfPosition = () => guide.evaluate((el) => (el as HTMLElement).offsetLeft);
  const start = await elfPosition();
  await next.click();
  await expect(nav).toContainText("Post Office");
  await expect.poll(elfPosition).toBeGreaterThan(start);
  const middle = await elfPosition();
  await next.click();
  await expect(nav).toContainText("Gift House");
  await expect(next).toBeDisabled();
  await expect.poll(elfPosition).toBeGreaterThan(middle);
  await previous.click();
  await previous.click();
  await expect(nav).toContainText("Workshop");
  await expect(previous).toBeDisabled();
  await expect.poll(elfPosition).toBe(start);
});

test("@mobile the ribbon and stamp cutouts replay from the keyboard and settle with reduced motion", async ({ page }) => {
  for (const scene of [
    { route: "/", button: "Pull the ribbon", settled: "ElfPostPull" },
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
