import { createReadStream } from 'node:fs';
import { parseArgs } from 'node:util';
import { maxImportBytes } from '../src/core.mjs';
import { runTool } from './tool.mjs';

try {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { 'include-originals': { type: 'boolean' }, help: { type: 'boolean' } },
  });
  if (values.help) {
    console.log('Usage: node scripts/cli.mjs [--include-originals] [input.json]\nReads a JSON comment array or a triage_comments argument object from stdin or a local file.');
  } else {
    if (positionals.length > 1) throw new Error('Supply at most one file.');
    const input = positionals[0] ? createReadStream(positionals[0]) : process.stdin;
    const chunks = [];
    let bytes = 0;
    for await (const chunk of input) {
      bytes += chunk.length;
      if (bytes > maxImportBytes) throw new Error('Use a JSON input under 64 KiB.');
      chunks.push(chunk);
    }
    const decoded = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    const request = Array.isArray(decoded) ? { comments: decoded } : decoded;
    const normalized = values['include-originals'] ? { ...request, includeOriginals: true } : request;
    console.log(JSON.stringify(runTool(normalized), null, 2));
  }
} catch (error) {
  const detail = error instanceof SyntaxError || error.name === 'ZodError'
    ? 'Provide a valid comment array or triage_comments argument object.'
    : error.message;
  console.error(detail);
  process.exitCode = 1;
}
