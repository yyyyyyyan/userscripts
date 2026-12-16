import { readFile } from 'node:fs/promises';
import { test, expect } from '@playwright/test';

import { launchWithViolentmonkey } from './harness.mjs';

const source = await readFile(
  new URL('../../scripts/google-direct-links/google-direct-links.user.js', import.meta.url),
  'utf8',
);

test('the native context menu sees the destination of a search result', async () => {
  const vm = await launchWithViolentmonkey();
  try {
    await vm.install(source);
    const page = await vm.context.newPage();
    const target = 'https://example.org/a%2Fb?x=1&next=a%2Bb#section';
    const encoded = encodeURIComponent(target);
    const google = 'https://www.google.com/chrome/';
    const wrappedGoogle = '/url?q=' + encodeURIComponent(google);
    await page.route('**/*', (route) =>
      route.fulfill({
        contentType: 'text/html',
        body: `
          <a id="wrapped" href="/url?sa=t&url=${encoded}&ved=abc"><span>Result</span></a>
          <a id="direct" href="${target}" onmousedown="this.href='/url?broken'">Direct</a>
          <a id="google" href="${google}" onmousedown="this.href='/url?broken'">Google</a>
          <a id="wrapped-google" href="${wrappedGoogle}" onmousedown="this.href='/url?broken'">Chrome</a>
          <a id="external" href="https://example.org/url?q=${encoded}">External</a>
          <a id="unsafe" href="/url?q=javascript:alert(1)">Invalid</a>
        `,
      }),
    );
    await page.goto('https://www.google.com/search?q=test');
    await page.locator('#wrapped span').click({ button: 'right' });
    await expect(page.locator('#wrapped')).toHaveAttribute('href', target);
    await page.locator('#direct').click({ button: 'right' });
    await expect(page.locator('#direct')).toHaveAttribute('href', target);

    for (const selector of ['#google', '#wrapped-google']) {
      const link = page.locator(selector);
      await link.click({ button: 'right' });
      await expect(link).toHaveAttribute('href', google);
    }

    await page.evaluate((href) => {
      const link = document.createElement('a');
      link.href = href;
      link.id = 'late';
      document.body.append(link);
    }, `/url?q=${encoded}`);
    const allowed = await page
      .locator('#late')
      .evaluate((link) =>
        link.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true })),
      );
    expect(allowed).toBe(true);
    await expect(page.locator('#late')).toHaveAttribute('href', target);

    for (const selector of ['#external', '#unsafe']) {
      const link = page.locator(selector);
      const before = await link.getAttribute('href');
      await link.click({ button: 'right' });
      await expect(link).toHaveAttribute('href', before);
    }
  } finally {
    await vm.close();
  }
});
