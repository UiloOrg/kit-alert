import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('alert：类型、图标、操作区、关闭文本与布局', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const alerts = page.locator('#app .u-alert');
  await expect(alerts).toHaveCount(6);
  await expect(page.locator('#app .u-alert[role="alert"]')).toHaveCount(5);
  await expect(page.locator('#app .u-alert[role="status"]')).toHaveCount(1);
  await expect(page.locator('#app .u-alert__icon')).toHaveCount(6);

  const closable = page.locator('#app .u-alert--danger');
  await expect(closable.locator('.u-alert__close')).toHaveText('知道了');
  await expect(closable.locator('.u-alert__close')).toHaveClass(/u-alert__close--text/);
  await expect(closable.locator('.u-alert__action')).toContainText('撤销');

  const banner = page.locator('#app .u-alert--banner');
  await expect(banner).toHaveClass(/u-alert--filled/);
  await expect(banner).toHaveClass(/u-alert--warning/);

  const centered = page.locator('#app .u-alert--center');
  await expect(centered).toHaveClass(/u-alert--success/);
  await expect(centered).toHaveAttribute('role', 'status');
  await captureStep(page, testInfo, '01-entry');
  expect(errors).toEqual([]);
});
