import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('alert：关闭按钮触发 close 且可隐藏', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage-alert');
  await expect(scope.locator('.u-alert')).toHaveCount(1);
  await scope.scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '01-before-close', {
    selector: '#coverage-alert .u-alert',
    kind: 'before',
  });

  const closeButton = scope.locator('.u-alert__close');
  await expect(closeButton).toBeVisible();
  await closeButton.click();
  await expect(scope.locator('.u-alert')).toHaveCount(0);
  await expect(scope.locator('#coverage-alert-count')).toHaveText('关闭次数：1');
  await captureStep(page, testInfo, '02-after-close', {
    selector: '#coverage-alert-count',
    kind: 'after',
  });

  expect(errors).toEqual([]);
});
