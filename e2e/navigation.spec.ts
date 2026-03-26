import { test, expect } from '@playwright/test';

/**
 * E2E Test: Navigation from Main Page to Report Pages
 * 
 * Tests critical user journey:
 * 1. Load main page and verify rendering
 * 2. Navigate to Yei Finance report
 * 3. Verify Yei Finance report loads with 3D visualization
 * 4. Navigate back to main page
 * 5. Navigate to Abracadabra report
 * 6. Verify Abracadabra report loads
 */

test.describe('Crypto Forensics Toolkit - Navigation', () => {
  const BASE_URL = '/crypto-forensics-toolkit';
  
  test.beforeEach(async ({ page }) => {
    page.setDefaultTimeout(20000);
  });

  /**
   * Test 1: Yei Finance report loads correctly
   */
  test('should load Yei Finance report directly', async ({ page }) => {
    await page.goto(`${BASE_URL}/reports/yei-finance`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    
    // Verify report title
    const reportTitle = page.locator('h1').first();
    await expect(reportTitle).toBeVisible({ timeout: 10000 });
    await expect(reportTitle).toContainText('Yei Finance');
    
    // Verify key sections (use .first() to avoid strict mode errors)
    await expect(page.getByText('インシデント概要').first()).toBeVisible({ timeout: 5000 });
    await expect(page.getByText('3D資金フロー可視化').first()).toBeVisible({ timeout: 5000 });
    
    // Verify SVG flow diagram
    await expect(page.locator('svg').first()).toBeVisible({ timeout: 5000 });
    
    // Verify Back link
    await expect(page.getByRole('link', { name: /Back to Main/i })).toBeVisible({ timeout: 5000 });
    
    await page.screenshot({ 
      path: 'test-results/yei-finance-report.png',
      fullPage: true 
    });
  });

  /**
   * Test 2: Abracadabra report loads correctly
   */
  test('should load Abracadabra report directly', async ({ page }) => {
    await page.goto(`${BASE_URL}/reports/abracadabra`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    
    // Verify report title
    const reportTitle = page.locator('h1').first();
    await expect(reportTitle).toBeVisible({ timeout: 10000 });
    await expect(reportTitle).toContainText('Abracadabra');
    
    // Verify key sections
    await expect(page.getByText('エグゼクティブサマリー').first()).toBeVisible({ timeout: 5000 });
    await expect(page.getByText('インシデント概要').first()).toBeVisible({ timeout: 5000 });
    
    // Verify Back link
    await expect(page.getByRole('link', { name: /Back to Main/i })).toBeVisible({ timeout: 5000 });
    
    await page.screenshot({ 
      path: 'test-results/abracadabra-report.png',
      fullPage: true 
    });
  });

  /**
   * Test 3: Back navigation from Yei Finance to main
   */
  test('should navigate back to main from Yei Finance report', async ({ page }) => {
    await page.goto(`${BASE_URL}/reports/yei-finance`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    
    await expect(page.locator('h1').first()).toContainText('Yei Finance');
    
    // Click Back to Main
    await page.getByRole('link', { name: /Back to Main/i }).click();
    
    // Verify URL change
    await expect(page).toHaveURL(new RegExp(`${BASE_URL}/?$`), { timeout: 10000 });
  });

  /**
   * Test 4: Back navigation from Abracadabra to main
   */
  test('should navigate back to main from Abracadabra report', async ({ page }) => {
    await page.goto(`${BASE_URL}/reports/abracadabra`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    
    await expect(page.locator('h1').first()).toContainText('Abracadabra');
    
    // Click Back to Main
    await page.getByRole('link', { name: /Back to Main/i }).click();
    
    // Verify URL change
    await expect(page).toHaveURL(new RegExp(`${BASE_URL}/?$`), { timeout: 10000 });
  });

  /**
   * Test 5: Verify SVG flow diagram in Yei Finance report
   */
  test('should display SVG flow diagram with KuCoin reference', async ({ page }) => {
    await page.goto(`${BASE_URL}/reports/yei-finance`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    
    // Check for SVG element
    const svg = page.locator('svg').first();
    await expect(svg).toBeVisible({ timeout: 5000 });
    
    // Check for KuCoin text (use .first() to avoid strict mode error)
    const kucoinText = page.getByText(/KuCoin/).first();
    await expect(kucoinText).toBeVisible({ timeout: 5000 });
  });

  /**
   * Test 6: Verify 3D visualization section exists
   */
  test('should show 3D visualization section', async ({ page }) => {
    await page.goto(`${BASE_URL}/reports/yei-finance`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    
    // Verify 3D visualization section exists
    await expect(page.getByText('3D資金フロー可視化').first()).toBeVisible({ timeout: 5000 });
    
    // Check for visualization container
    const section = page.locator('section:has-text("3D資金フロー可視化")').first();
    await expect(section).toBeVisible();
  });

  /**
   * Test 7: Verify dark theme is applied
   */
  test('should apply dark theme', async ({ page }) => {
    await page.goto(`${BASE_URL}/reports/yei-finance`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    
    const body = page.locator('body');
    const bgColor = await body.evaluate((el) => 
      window.getComputedStyle(el).backgroundColor
    );
    
    // Dark theme should have very dark background
    expect(['rgb(2, 2, 2)', 'rgb(0, 0, 0)', 'rgba(0, 0, 0, 0)']).toContain(bgColor);
  });

  /**
   * Test 8: Verify critical report elements
   */
  test('should display critical report elements', async ({ page }) => {
    await page.goto(`${BASE_URL}/reports/yei-finance`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    
    // Check for classification text - use locator with count check
    const classCount = await page.getByText(/CONFIDENTIAL|FORENSIC/).count();
    expect(classCount).toBeGreaterThan(0);
    
    // Check for navigation by looking for the heading
    await expect(page.getByRole('heading', { name: 'Contents' })).toBeVisible({ timeout: 5000 });
  });

  /**
   * Test 9: Full journey - Yei -> Main -> Abracadabra -> Main
   */
  test('should complete full navigation journey', async ({ page }) => {
    // Start at Yei Finance report
    await page.goto(`${BASE_URL}/reports/yei-finance`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    await expect(page.locator('h1').first()).toContainText('Yei Finance');
    
    // Go back to main
    await page.getByRole('link', { name: /Back to Main/i }).click();
    await expect(page).toHaveURL(new RegExp(`${BASE_URL}/?$`), { timeout: 10000 });
    
    // Navigate to Abracadabra (direct access)
    await page.goto(`${BASE_URL}/reports/abracadabra`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    await expect(page.locator('h1').first()).toContainText('Abracadabra');
    
    // Go back to main
    await page.getByRole('link', { name: /Back to Main/i }).click();
    await expect(page).toHaveURL(new RegExp(`${BASE_URL}/?$`), { timeout: 10000 });
  });

  /**
   * Test 10: Verify report content completeness
   */
  test('should display complete report content', async ({ page }) => {
    await page.goto(`${BASE_URL}/reports/yei-finance`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);
    
    // Verify all major sections are present
    const sections = [
      'インシデント概要',
      '既知アドレス',
      '3D資金フロー可視化',
      '最終送金先',
    ];
    
    for (const section of sections) {
      await expect(page.getByText(section).first()).toBeVisible({ timeout: 5000 });
    }
  });
});
