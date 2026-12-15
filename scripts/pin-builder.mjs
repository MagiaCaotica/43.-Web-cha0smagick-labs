// Rellena el pin builder real de Pinterest y publica. Lo comparten pin-browser.mjs
// (local, CDP) y pin-cloud.mjs (GitHub Actions, Chromium headless con cookies).
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function publishPinOnPage(page, { meta, filePath, log = () => {} }) {
  const BUILDER = 'https://co.pinterest.com/pin-builder/';
  await page.goto(BUILDER, { waitUntil: 'domcontentloaded' });
  await sleep(4500);

  const onboarding = page.locator('button:has-text("Entendido")');
  if (await onboarding.count()) await onboarding.first().click({ timeout: 2500 }).catch(() => {});

  const isVideo = /\.mp4$/i.test(filePath);
  await page.locator('input[type=file]').first().setInputFiles(filePath);
  await sleep(isVideo ? 15000 : 8000);

  await page.fill('textarea[id^="pin-draft-title-"]', String(meta.title || '').slice(0, 100));
  const desc = page.locator('[id^="pin-draft-description-"] [contenteditable="true"]').first();
  if (await desc.count()) {
    await desc.click();
    await sleep(250);
    await page.keyboard.press('Control+A').catch(() => {});
    await page.keyboard.insertText(String(meta.description || meta.title || '').slice(0, 500));
    await sleep(300);
  }
  await page.fill('textarea[id^="pin-draft-link-"]', meta.url || '');
  await sleep(1200);

  if (meta.board) {
    await page.locator('[data-test-id="board-dropdown-select-button"]').first().click();
    await sleep(900);
    const row = page.locator(`[data-test-id="board-row-${meta.board}"]`).first();
    await row.waitFor({ state: 'visible', timeout: 6000 });
    await row.click();
    await sleep(1000);
  }

  await page.locator('[data-test-id="board-dropdown-save-button"]').first().click();
  const done = page.locator(
    '[role=dialog]:has-text("Has creado un Pin"), [role=dialog]:has-text("created a Pin"), [role=dialog]:has-text("Pin creado")',
  );
  await done.first().waitFor({ state: 'visible', timeout: isVideo ? 60000 : 30000 });
  log('publicado', meta.slug || meta.title, '-> tablero:', meta.board || '(por defecto)');
}
