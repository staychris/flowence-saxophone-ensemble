import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("首頁主要內容與導覽可用", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/洄想薩克斯風室內樂團/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("讓記憶");
  await expect(page.getByRole("heading", { name: /流動的記憶/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: /共同的聲音/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: /三種人生軌跡/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: /讓下一段聲音/ })).toBeVisible();

  await expect(page.locator("main > section")).toHaveCount(5);
  const sectionIds = await page.locator("main > section").evaluateAll((sections) =>
    sections.map((section) => section.id),
  );
  expect(sectionIds).toEqual(["top", "about", "members", "philosophy", "contact"]);
});

test("聯絡入口連至已發布的 Google 表單", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("link", { name: "洽詢演出與合作" })).toHaveAttribute(
    "href",
    /^https:\/\/docs\.google\.com\/forms\/d\/e\/.+\/viewform$/,
  );
  await expect(page.locator(".privacy-note")).toHaveText(
    "表單由 Google Forms 提供；所填資料僅用於評估與回覆合作提案。",
  );
});

test("團員英文名、角色與待確認說明正確", async ({ page }) => {
  await page.goto("/");

  const memberCards = page.locator("#members .member-list article");
  await expect(memberCards.nth(0)).toContainText(
    "黃建益Johnny團長使用樂器高音、中音、次中音、上低音薩克斯風",
  );
  await expect(memberCards.nth(0)).toContainText("薩克鐵人");
  await expect(memberCards.nth(1)).toContainText(
    "林奇蓉Chelsea團員使用樂器高音、中音、次中音、上低音薩克斯風",
  );
  await expect(memberCards.nth(1)).toContainText("自 2023 年上半年起跟隨黃建益");
  await expect(memberCards.nth(1)).toContainText("音樂以外有自己的正職工作");
  await expect(memberCards.nth(1)).toContainText("開放、多元而充滿探索精神");
  await expect(memberCards.nth(2)).toContainText(
    "郭品成Chris團員使用樂器中音、上低音薩克斯風",
  );
  await expect(memberCards.nth(2)).toContainText("自 2023 年下半年起");
  await expect(memberCards.nth(2)).toContainText("於 2026 年 6 月開始跟隨黃建益");
  await expect(memberCards.nth(2)).toContainText("真實而踏實的聲音視角");
  await expect(memberCards.nth(2)).toContainText("這也是投入洄想最單純、最珍貴的理由");
  await expect(page.locator(".member-note")).toHaveText(
    "本頁使用樂器與人物介紹已完成初步查證，仍為編輯初稿，待團員本人覆核後調整。",
  );
});

test("SEO 摘要使用目前的樂團定位", async ({ page }) => {
  await page.goto("/");

  const description = page.locator('meta[name="description"]');
  await expect(description).toHaveAttribute("content", /不同音樂養成與人生軌跡/);
  await expect(description).not.toHaveAttribute("content", /音樂愛好者/);
});

test("頁面沒有水平溢出", async ({ page }) => {
  await page.goto("/");

  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
  }));

  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
});

test("常見手機寬度的主要內容不超出視窗", async ({ page }) => {
  for (const width of [320, 375, 390, 430]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");

    const violations = await page
      .locator(".header-inner, .hero-copy, #hero-title, .hero-intro, .hero-actions, .hero-symbol")
      .evaluateAll((elements) =>
        elements.flatMap((element) => {
          const bounds = element.getBoundingClientRect();
          const tolerance = 1;
          return bounds.left < -tolerance || bounds.right > window.innerWidth + tolerance
            ? [
                {
                  element:
                    element.id ||
                    element.className ||
                    element.tagName.toLocaleLowerCase(),
                  left: bounds.left,
                  right: bounds.right,
                  viewport: window.innerWidth,
                },
              ]
            : [];
        }),
      );

    expect(violations, `${width}px 視窗存在內容裁切`).toEqual([]);
  }
});

test("平板與桌機的 Hero 按鈕不遮擋直排 Scroll", async ({ page }) => {
  for (const width of [768, 1024, 1440, 2048]) {
    await page.setViewportSize({ width, height: 1152 });
    await page.goto("/");

    const spacing = await page.evaluate(() => {
      const actions = document.querySelector<HTMLElement>(".hero-actions");
      const scrollCue = document.querySelector<HTMLElement>(".scroll-cue");
      if (!actions || !scrollCue) return null;

      const actionsBounds = actions.getBoundingClientRect();
      const scrollBounds = scrollCue.getBoundingClientRect();
      return {
        actionsLeft: actionsBounds.left,
        scrollRight: scrollBounds.right,
      };
    });

    expect(spacing, `${width}px 缺少 Hero 操作區或 Scroll 提示`).not.toBeNull();
    expect(
      spacing!.actionsLeft - spacing!.scrollRight,
      `${width}px 的按鈕與 Scroll 提示間距不足`,
    ).toBeGreaterThanOrEqual(24);
  }
});

test("首頁沒有 WCAG AA 自動檢測違規", async ({ page }) => {
  await page.goto("/");

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  expect(results.violations).toEqual([]);
});

test("手機選單可開啟並跳轉", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.includes("mobile"), "僅驗證手機版");
  await page.goto("/");

  const menuButton = page.getByRole("button", { name: "開啟主選單" });
  await menuButton.click();
  await expect(menuButton).toHaveAttribute("aria-expanded", "true");

  await page.getByRole("link", { name: /聲音理念/ }).click();
  await expect(page).toHaveURL(/#philosophy$/);
  await expect(menuButton).toHaveAttribute("aria-expanded", "false");
});

test("404 頁面提供返回首頁入口", async ({ page }) => {
  await page.goto("/404.html");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("尚未在這裡響起");
  await expect(page.getByRole("link", { name: "回到首頁" })).toBeVisible();
});
