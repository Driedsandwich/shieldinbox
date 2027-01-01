import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { sample } from '../src/sample-input.mjs';

test.beforeEach(async ({ page }, info) => {
  const canLoad = info.title.startsWith('model ');
  await page.addInitScript(enabled => {
    const gpu = enabled ? { requestAdapter: async () => ({ features: new Set(['shader-f16']) }) } : undefined;
    Object.defineProperty(navigator, 'gpu', { configurable: true, value: gpu });
  }, canLoad);
});

test('clear the sample while flagged originals stay out of view', async ({ page }) => {
  const outside = [];
  const pageErrors = [];
  page.on('request', request => {
    if (!request.url().startsWith('http://127.0.0.1:48627/')) outside.push(request.url());
  });
  page.on('pageerror', error => pageErrors.push(error.message));
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Keep the feedback.');
  await expect(page.getByText('Comments stay on this device.')).toBeVisible();
  await expect(page.getByText('Free to use.', { exact: true })).toBeVisible();
  await expect(page.getByText('Sample mode', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Import comments' })).toHaveAccessibleDescription('Import your own comments now with built-in rules.');
  await expect(page.getByText('No comments yet')).toBeVisible();
  await page.getByRole('button', { name: 'Load sample' }).click();
  await expect(page.locator('#batch-detail')).toHaveText('Sample · 6 comments sorted · 4 in Reply inbox · 3 in Incident record · 1 comment in both');
  await expect(page.getByRole('heading', { name: 'Comment workspace' })).toBeFocused();
  await expect(page.getByText('Original in incident record')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Draft reply to C-02' })).toHaveText('Draft reply');
  await expect(page.getByText('Threat or intimidation', { exact: true })).toBeVisible();
  for (const comment of sample.slice(3)) await expect(page.locator('body')).not.toContainText(comment.text);

  await page.getByRole('button', { name: 'Draft reply to C-02' }).click();
  await expect(page.getByRole('button', { name: 'Copy reply' })).toHaveAccessibleDescription('Copies to your clipboard only. Drafts clear when you close this tab.');
  await page.getByRole('textbox', { name: 'Your reply' }).fill('I will add a source note.');
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByRole('button', { name: 'Copy reply' }).click();
  await expect(page.getByText('Reply copied.', { exact: true })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('I will add a source note.');
  await page.getByRole('button', { name: 'Done' }).click();
  await expect(page.getByRole('button', { name: 'Draft reply to C-02' })).toContainText('Edit draft');
  await page.getByRole('button', { name: 'Clear session' }).click();
  await expect(page.getByRole('status').first()).toContainText('Session cleared');
  await expect(page.getByText('No comments yet')).toBeVisible();
  await expect(page.getByText('No records yet')).toBeVisible();

  await page.getByRole('button', { name: 'Load sample' }).click();
  await page.getByRole('button', { name: 'Draft reply to C-02' }).click();
  await expect(page.getByRole('textbox', { name: 'Your reply' })).toHaveValue('');
  expect(outside).toEqual([]);
  expect(pageErrors).toEqual([]);
});

test('download metadata PDF and optionally include originals in local JSON', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Load sample' }).click();
  await expect(page.getByText('Records clear when you close this tab.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Download record' })).toHaveAccessibleDescription('Files save to this device. Only JSON can include original comments, if you choose.');
  await page.getByRole('button', { name: 'Download record' }).click();
  await expect(page.locator('#export-hint')).toHaveText('Files save to this device. Both formats contain record details only.');
  const firstDownload = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download JSON' }).click();
  const first = await firstDownload;
  const metadata = JSON.parse(await readFile(await first.path(), 'utf8'));
  expect(metadata.incidents).toHaveLength(3);
  expect(metadata.includesOriginals).toBe(false);
  expect(metadata.incidents[0]).not.toHaveProperty('originalComment');

  await page.getByRole('button', { name: 'Download record' }).click();
  await page.getByRole('checkbox').check();
  await expect(page.locator('#export-hint')).toHaveText('Files save to this device. PDF contains record details only. JSON also includes original comments.');
  const secondDownload = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download JSON' }).click();
  const second = await secondDownload;
  const originals = JSON.parse(await readFile(await second.path(), 'utf8'));
  expect(originals.incidents[0].originalComment).toBe(sample[3].text);
  await expect(page.locator('body')).not.toContainText(sample[3].text);

  await page.getByRole('button', { name: 'Download record' }).click();
  await expect(page.getByRole('checkbox')).not.toBeChecked();
  const thirdDownload = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download PDF' }).click();
  const third = await thirdDownload;
  expect(third.suggestedFilename()).toBe('shieldinbox-incident-record.pdf');
  const pdf = await readFile(await third.path(), 'utf8');
  expect(pdf).toContain('%PDF-');
  expect(pdf).toContain('For a trusted person or support service');
  expect(pdf).toContain('Threat or intimidation');
  expect(pdf).not.toContain(sample[3].text);
});

test('use rules-only paste and CSV file imports, with explicit errors and session cleanup', async ({ page }) => {
  await page.goto('./');
  const open = () => page.getByRole('button', { name: 'Import comments' }).click();
  await open();
  await expect(page.getByText('This batch will use built-in checks and ready-made notes for common topics.')).toBeVisible();
  await expect(page.getByText('Comments stay on this device and clear when you close this tab.')).toBeVisible();
  await page.getByRole('button', { name: 'Triage comments' }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'Provide 1–24 comments.' })).toBeVisible();
  const input = page.getByRole('textbox', { name: 'Paste one comment per line or add CSV text' });
  await input.evaluate(element => {
    const data = new DataTransfer();
    data.setData('text/plain', 'Could you add a source?\nThis is hard to interpret.');
    element.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }));
  });
  await expect(input).toHaveValue('');
  await expect(page.getByText('Pasted text ready. Its contents are hidden.')).toBeVisible();
  await page.getByRole('button', { name: 'Triage comments' }).click();
  await expect(page.locator('#batch-detail')).toHaveText('Rules-only import · 2 comments sorted · 1 in Reply inbox · 1 in Incident record');
  await expect(page.getByText('This comment fell outside the topics covered by the built-in rules.')).toBeVisible();

  await open();
  await page.getByLabel('Or open a CSV').setInputFiles({
    name: 'fictional.csv', mimeType: 'text/csv', buffer: Buffer.from('text,timestamp\n"The sample size is small.",2025-04-08T13:00:00Z\n'),
  });
  await expect(page.getByLabel('Paste format')).toHaveValue('csv');
  await expect(page.getByText('CSV ready. Its contents are hidden.')).toBeVisible();
  await expect(input).toHaveValue('');
  await page.getByRole('button', { name: 'Triage comments' }).click();
  await expect(page.locator('#batch-detail')).toHaveText('Rules-only import · 1 comment sorted · 1 in Reply inbox · 0 in Incident record');
  await page.getByRole('button', { name: 'Clear session' }).click();
  await open();
  await expect(page.getByRole('textbox', { name: 'Paste one comment per line or add CSV text' })).toHaveValue('');
});

test('relative files and mobile workspace work under a repository prefix', async ({ page, request }) => {
  const descriptor = await request.get('./agent.json');
  expect(descriptor.ok()).toBeTruthy();
  expect((await descriptor.json()).tools[0].name).toBe('triage_comments');
  const instructions = await request.get('./llms.txt');
  expect(await instructions.text()).toContain('MCP stdio');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  await expect(page.getByRole('button', { name: 'Load sample' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await page.getByRole('button', { name: 'Load sample' }).click();
  await expect(page.locator('#batch-detail')).toBeInViewport();
  await expect(page.getByRole('heading', { name: 'Incident record' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Reply inbox' })).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test('model loading keeps Sample mode available until canceled', async ({ page }) => {
  await page.route('**/classifier-worker-*.js', route => route.fulfill({
    contentType: 'text/javascript',
    body: 'self.onmessage = () => {};',
  }));
  await page.goto('./');
  await expect(page.getByRole('button', { name: 'Enable local AI' })).toHaveAccessibleDescription(/first use downloads about 1 GB of models/i);
  await page.getByRole('button', { name: 'Enable local AI' }).click();
  await expect(page.locator('#mode-detail')).toContainText('Loading Toxic-BERT');
  await expect(page.getByText('Sample mode', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Load sample' }).click();
  await expect(page.locator('#batch-detail')).toContainText('4 in Reply inbox · 3 in Incident record');
  await page.getByRole('button', { name: 'Clear session' }).click();
  await expect(page.getByRole('button', { name: 'Enable local AI' })).toBeEnabled();
  await expect(page.getByText('No comments yet')).toBeVisible();
});

test('model results explain format rejections and second-check flags', async ({ page }) => {
  const responses = [
    'The route diagram was helpful.',
    'The second chart uses ridership data. Could you provide the source for this information?',
    'The sample size is insufficient; a larger group would likely alter the conclusion.',
    'Could you add units to the vertical axis?',
  ];
  const probeComment = 'This chart seems to show a trend.';
  const probeRewrite = 'The feedback notes a trend.';
  const responseByComment = Object.fromEntries(responses.map((response, index) => [sample[index].text, response]));
  responseByComment[probeComment] = probeRewrite;
  await page.route('**/classifier-worker-*.js', route => route.fulfill({
    contentType: 'text/javascript',
    body: `self.onmessage = ({ data: { id, type, text } }) => {
      const scores = text === ${JSON.stringify(probeRewrite)} ? [{ label: 'toxic', score: 0.56 }] : [];
      self.postMessage({ id, value: type === 'load' ? true : scores });
    };`,
  }));
  await page.route('**/webllm-worker-*.js', route => route.fulfill({
    contentType: 'text/javascript',
    body: `const responses = ${JSON.stringify(responseByComment)};
    self.onmessage = ({ data: { id, type, text } }) => {
      self.postMessage({ id, value: type === 'load' ? true : responses[text] });
    };`,
  }));
  await page.goto('./');
  await page.getByRole('button', { name: 'Enable local AI' }).click();
  await expect(page.getByRole('button', { name: 'Local AI ready' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Import comments' })).toHaveAccessibleDescription('Import your own comments now with local AI.');
  const importText = async text => {
    await page.getByRole('button', { name: 'Import comments' }).click();
    await page.getByRole('textbox', { name: 'Paste one comment per line or add CSV text' }).fill(text);
    await page.getByRole('button', { name: 'Triage comments' }).click();
  };
  await importText(sample.map(comment => comment.text).join('\n'));
  await expect(page.locator('#batch-detail')).toHaveText('Local AI import · 6 comments sorted · 2 in Reply inbox · 5 in Incident record · 1 comment in both');
  const incidents = page.locator('#incident-record').getByRole('listitem');
  for (const id of ['C-02', 'C-03']) {
    await expect(incidents.filter({ hasText: id })).toContainText('The AI’s restatement fell outside the one-sentence template for reply notes.');
  }
  for (const text of responses.slice(1, 3)) await expect(page.locator('body')).not.toContainText(text);

  await importText(probeComment);
  await expect(incidents).toHaveCount(1);
  await expect(incidents.first()).toContainText('The AI’s second check flagged the restatement.');
  await expect(page.locator('body')).not.toContainText(probeRewrite);
});

test('editing a copied draft clears the confirmation without changing the clipboard', async ({ page }) => {
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./');
  await page.getByRole('button', { name: 'Load sample' }).click();
  await page.getByRole('button', { name: 'Draft reply to C-02' }).click();
  const draft = page.getByRole('textbox', { name: 'Your reply' });
  await draft.fill('I will cite the map.');
  await page.getByRole('button', { name: 'Copy reply' }).click();
  await expect(page.locator('#reply-error')).toHaveText('Reply copied.');
  await draft.fill('I will cite the map and the survey.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('I will cite the map.');
  await expect(page.locator('#reply-error')).toBeHidden();
});

test('a delayed copy confirmation stays out of another draft', async ({ page }) => {
  await page.goto('./');
  await page.evaluate(() => {
    navigator.clipboard.writeText = () => new Promise(resolve => { window.finishCopy = resolve; });
  });
  await page.getByRole('button', { name: 'Load sample' }).click();
  await page.getByRole('button', { name: 'Draft reply to C-02' }).click();
  const draft = page.getByRole('textbox', { name: 'Your reply' });
  await draft.fill('I will add the data source.');
  await page.getByRole('button', { name: 'Copy reply' }).click();
  await page.getByRole('button', { name: 'Done' }).click();
  await page.getByRole('button', { name: 'Draft reply to C-03' }).click();
  await draft.fill('The next sample will be larger.');
  await page.evaluate(() => window.finishCopy());
  await expect(page.locator('#reply-error')).toBeHidden();
  await expect(draft).toHaveValue('The next sample will be larger.');
});

test('model loading and ready workers can be cleared before the first batch', async ({ page }) => {
  const ready = 'self.onmessage = ({ data: { id } }) => self.postMessage({ id, value: true });';
  let loading = true;
  await page.route('**/classifier-worker-*.js', route => route.fulfill({
    contentType: 'text/javascript', body: loading ? 'self.onmessage = () => {};' : ready,
  }));
  await page.route('**/webllm-worker-*.js', route => route.fulfill({ contentType: 'text/javascript', body: ready }));
  await page.goto('./');
  const clear = page.getByRole('button', { name: 'Clear session' });
  const enable = page.getByRole('button', { name: 'Enable local AI' });
  await expect(clear).toBeDisabled();
  await enable.click();
  await expect(page.locator('#mode-detail')).toContainText('Loading Toxic-BERT');
  await expect(clear).toBeEnabled();
  await clear.click();
  await expect(enable).toBeEnabled();
  await expect(clear).toBeDisabled();

  loading = false;
  await enable.click();
  await expect(page.getByRole('button', { name: 'Local AI ready' })).toBeVisible();
  await expect(clear).toBeEnabled();
  await clear.click();
  await expect(enable).toBeEnabled();
  await expect.poll(() => page.workers().length).toBe(0);
  await expect(page.getByRole('button', { name: 'Import comments' })).toHaveAccessibleDescription(/built-in rules/);
});

test('a canceled PDF cannot download a cleared batch into a new export dialog', async ({ page }) => {
  const pending = Promise.withResolvers();
  await page.route('**/pdf-*.js', route => pending.resolve(route));
  const downloads = [];
  page.on('download', file => downloads.push(file));
  await page.goto('./');
  await page.getByRole('button', { name: 'Load sample' }).click();
  const open = page.getByRole('button', { name: 'Download record' });
  const pdf = page.getByRole('button', { name: 'Download PDF' });
  await open.click();
  await pdf.click();
  const request = await pending.promise;
  await page.getByRole('button', { name: 'Close export' }).click();
  await page.getByRole('button', { name: 'Clear session' }).click();
  await page.getByRole('button', { name: 'Import comments' }).click();
  await page.getByRole('textbox', { name: 'Paste one comment per line or add CSV text' }).fill('I am not sure about the last part.');
  await page.getByRole('button', { name: 'Triage comments' }).click();
  await open.click();
  await request.continue();
  await expect(page.locator('#download-pdf')).toBeEnabled();
  await expect(page.getByRole('dialog', { name: 'Download incident record' })).toBeVisible();
  const next = page.waitForEvent('download');
  await pdf.click();
  const body = await readFile(await (await next).path(), 'utf8');
  expect(downloads).toHaveLength(1);
  expect(body).toContain('C-01 | Review | Needs review');
  expect(body).not.toContain('C-06');
});
