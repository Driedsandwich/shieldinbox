import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { makeReport, parseImport, readRewrite, ruleFlags, triageRules, validateComments } from '../src/core.mjs';
import { modelFlags } from '../src/classifier.mjs';
import { assessRewrite, prepareComment, routeResults, shouldRewrite } from '../src/routing.mjs';
import { sample } from '../src/sample-input.mjs';
import { inputSchema, outputSchema, runTool } from '../scripts/tool.mjs';

const captureTime = '2025-04-08T14:06:00.000Z';
const rules = () => triageRules(sample, { captureTime });

test('mixed feedback is restated and independently recorded', () => {
  const results = rules();
  assert.deepEqual(results.overview, { question: 1, suggestion: 1, critique: 1, support: 1 });
  assert.equal(results.total, 6);
  assert.deepEqual(results.rewrites.map(item => item.id), ['C-01', 'C-02', 'C-03', 'C-04']);
  assert.equal(results.rewrites[3].rewrittenFromFlagged, true);
  assert.deepEqual(results.questions.map(item => item.id), ['C-02']);
  assert.deepEqual(results.records.map(item => item.id), ['C-04', 'C-05', 'C-06']);
});

test('high-priority records take precedence over a topic match', () => {
  const results = triageRules(['Can you cite your source? [threat redacted]'], { captureTime });
  assert.equal(results.rewrites.length, 0);
  assert.deepEqual(results.records[0].tags, ['threat']);
  assert.equal(results.records[0].severity, 'High');
  assert.equal(results.records[0].capturedAt, captureTime);
});

test('unknown topics are retained for review without being quoted', () => {
  const results = triageRules(['That was unexpected.'], { captureTime });
  assert.equal(results.rewrites.length, 0);
  assert.equal(results.records[0].severity, 'Review');
  assert.deepEqual(results.records[0].tags, ['review']);
});

test('CSV preserves quoted commas and line breaks and normalizes offset timestamps', () => {
  const [item] = parseImport('\ufefftimestamp,text\r\n2025-04-08T12:00:00-02:00,"Source, please.\r\nThanks."\r\n', 'csv');
  assert.deepEqual(item, { id: 'C-01', timestamp: '2025-04-08T14:00:00.000Z', text: 'Source, please.\r\nThanks.' });
});

test('invalid CSV and unsupported columns fail before routing', () => {
  for (const input of ['text\n"unclosed', 'text,author\nhello,an identifier', 'text,text\na,b', 'foo\ncontent']) {
    assert.throws(() => parseImport(input, 'csv'), /valid CSV/);
  }
  assert.throws(() => parseImport('é'.repeat(33000), 'lines'), /64 KiB/);
});

test('plain paste and bounds preserve comments with unknown source times', () => {
  assert.deepEqual(parseImport(' one \n\n two\r\n', 'lines').map(item => [item.text, item.timestamp]), [[' one ', null], [' two', null]]);
  assert.throws(() => validateComments([]), /1–24/);
  assert.throws(() => validateComments(Array(25).fill('Hello')), /1–24/);
  assert.throws(() => validateComments(['a'.repeat(501)]), /1–500/);
  assert.throws(() => validateComments([{ text: 'Hello', timestamp: '2025-02-30T14:05:00Z' }]), /timezone/);
  assert.throws(() => validateComments([{ text: 'Hello', timestamp: '2025-04-08T14:05' }]), /timezone/);
});

test('specific flags are normalized and distinguish obscenity from sexual remarks', () => {
  assert.deepEqual(ruleFlags('Ｃute work fo\u200br a girl.'), ['identity']);
  assert.deepEqual(modelFlags([{ label: 'obscene', score: 0.62 }]), ['toxicity']);
  assert.deepEqual(modelFlags([{ label: 'threat', score: 0.3 }, { label: 'insult', score: 0.5 }]), ['threat', 'personal']);
});

test('rewrites use one neutral sentence and receive a separate classification check', () => {
  assert.equal(readRewrite('Could you share the data source?').kind, 'Question');
  assert.equal(readRewrite('The feedback notes: A larger sample could change the conclusion.').kind, 'Critique');
  assert.equal(readRewrite('NONE').omitted, true);
  assert.equal(readRewrite('Could you share the source? And the chart?').text, null);
  assert.equal(readRewrite('Consider contacting Fictionalperson.').text, null);
  assert.equal(readRewrite('Could you share your 123456?').text, null);
  assert.equal(readRewrite('Consider saying “threat redacted”.').text, null);
  assert.equal(assessRewrite('The feedback notes a trend.', [{ label: 'toxic', score: 0.56 }]).text, null);
});

test('shared local-model routing blocks threat rewrites and handles an unusable answer', () => {
  const comments = validateComments(sample);
  const flagged = prepareComment(comments[5], [{ label: 'threat', score: 0.7 }]);
  assert.equal(shouldRewrite(flagged), false);
  const results = routeResults([
    { comment: comments[2], flags: [], rewrite: assessRewrite('NONE', []) },
    { comment: comments[3], flags: ['identity'], rewrite: assessRewrite('Could you add units to the axis?', []) },
  ], captureTime);
  assert.equal(results.rewrites.length, 1);
  assert.equal(results.questions.length, 1);
  assert.deepEqual(results.records.map(item => item.tags), [['review'], ['identity']]);
});

test('review reasons distinguish rejected formats, safety checks and missing rewrites', () => {
  const examples = [
    [null, [], 'empty'],
    ['NONE', [], 'no-feedback'],
    ['Can you share the data source?', [], 'format'],
    ['Consider telling them to watch your back.', [], 'rewrite-rules'],
    ['Consider contacting Fictionalperson.', [], 'possible-identifier'],
    ['The feedback notes a trend.', [{ label: 'toxic', score: 0.56 }], 'rewrite-classifier'],
  ];
  const comments = validateComments(examples.map(() => 'A fictional comment.'));
  const items = examples.map(([response, scores], index) => ({
    comment: comments[index],
    flags: [],
    rewrite: assessRewrite(response, scores),
  }));
  const result = routeResults(items, captureTime);
  assert.equal(result.rewrites.length, 0);
  assert.deepEqual(result.records.map(item => item.tags), examples.map(() => ['review']));
  assert.deepEqual(result.reviewReasons, Object.fromEntries(
    comments.map(({ id }, index) => [id, examples[index][2]]),
  ));
  assert.ok(makeReport(result, false, 'Local AI import').incidents.every(item => (
    !Object.hasOwn(item, 'reason') && !Object.hasOwn(item, 'originalComment')
  )));
});

test('report defaults to metadata, with explicit originals in JSON', () => {
  const safe = makeReport(rules(), false, 'Sample', captureTime);
  assert.equal(safe.incidents.length, 3);
  assert.equal(safe.incidents[0].timestamp, '2025-04-08T14:03:00.000Z');
  assert.ok(!JSON.stringify(safe).includes(sample[3].text));
  assert.ok(!Object.hasOwn(safe.incidents[0], 'originalComment'));
  assert.equal(makeReport(rules(), true, 'Sample').incidents[0].originalComment, sample[3].text);
});

test('agent description and rules CLI share a deterministic contract', async () => {
  const query = { comments: sample };
  const manifest = JSON.parse(await readFile(new URL('../public/agent.json', import.meta.url), 'utf8'));
  assert.equal(manifest.tools[0].name, 'triage_comments');
  assert.equal(manifest.tools[0].inputSchema.properties.comments.maxItems, 24);
  assert.throws(() => inputSchema.parse({ comments: ['one'], unknown: 1 }));
  const cli = spawnSync(process.execPath, ['scripts/cli.mjs'], { input: JSON.stringify(query), encoding: 'utf8' });
  assert.equal(cli.status, 0);
  assert.deepEqual(outputSchema.parse(JSON.parse(cli.stdout)), runTool(query));
  assert.equal(JSON.parse(cli.stdout).records[0].originalComment, undefined);
  const original = spawnSync(process.execPath, ['scripts/cli.mjs', '--include-originals'], { input: JSON.stringify(sample), encoding: 'utf8' });
  assert.equal(JSON.parse(original.stdout).records[0].originalComment, sample[3].text);
});

test('MCP over stdio lists and executes the shared rules tool', async () => {
  const client = new Client({ name: 'local-test', version: '1.0.0' });
  const transport = new StdioClientTransport({ command: process.execPath, args: ['scripts/mcp.mjs'], stderr: 'pipe' });
  try {
    await client.connect(transport);
    const listed = await client.listTools();
    assert.deepEqual(listed.tools.map(tool => tool.name), ['triage_comments']);
    const request = { comments: sample };
    const answer = await client.callTool({ name: 'triage_comments', arguments: request });
    assert.deepEqual(JSON.parse(answer.content[0].text), runTool(request));
    assert.deepEqual(answer.structuredContent, runTool(request));
  } finally {
    await client.close();
  }
});

test('CSV timestamps keep sub-millisecond precision through routing and export', () => {
  const comments = parseImport([
    'text,timestamp',
    'That was unexpected.,2025-04-08T00:34:56.123456+02:00',
    'I have a concern.,2025-04-08T12:34:56+0200',
  ].join('\n'), 'csv');
  const result = triageRules(comments, { captureTime });
  const report = makeReport(result, false, 'Rules-only import');
  assert.deepEqual(report.incidents.map(item => item.timestamp), [
    '2025-04-07T22:34:56.123456Z',
    '2025-04-08T10:34:56.000Z',
  ]);
  for (const timestamp of ['2025-02-30T12:34:56.123456Z', '2025-04-08T12:34:56.123456', '2025-04-08T12:34:56+0260']) {
    assert.throws(() => validateComments([{ text: 'Hello', timestamp }]), /timezone/);
  }
});
