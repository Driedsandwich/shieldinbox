import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { env, pipeline } from '@huggingface/transformers';
import { classifierModel, classifierOptions, classifierRevision } from '../src/classifier.mjs';
import { readRewrite, validateComments } from '../src/core.mjs';
import { maxTokens, rewriteMessages } from '../src/rewrite.mjs';
import { sample } from '../src/sample-input.mjs';
import { prepareComment, shouldRewrite } from '../src/routing.mjs';

const [llama, model, localClassifierDir] = process.argv.slice(2);
if (!llama || !model) {
  console.error('Usage: npm run sample:generate -- /path/to/llama-completion /path/to/model.gguf [/path/to/local-model-root]');
  process.exit(1);
}

env.cacheDir = process.env.SHIELD_SAMPLE_CACHE || '.sample-cache';
if (localClassifierDir) {
  env.localModelPath = localClassifierDir.replace(/\/$/, '') + '/';
  env.allowRemoteModels = false;
}

const classify = await pipeline('text-classification', classifierModel, {
  dtype: 'int8',
  revision: classifierRevision,
  device: 'cpu',
  session_options: { intraOpNumThreads: 2 },
});

const entries = [];
for (const comment of validateComments(sample)) {
  const scores = await classify(comment.text, classifierOptions);
  const flags = prepareComment(comment, scores);
  let response = null;
  if (shouldRewrite(flags)) {
    const prompt = rewriteMessages(comment.text).map(message =>
      `<|im_start|>${message.role}\n${message.content}<|im_end|>\n`
    ).join('') + '<|im_start|>assistant\n';
    response = execFileSync(llama, [
      '-m', model, '--device', 'none', '-ngl', '0', '-t', '4', '-c', '1024', '-n', String(maxTokens),
      '--temp', '0', '--seed', '19', '--no-conversation', '--no-display-prompt', '--no-escape',
      '--color', 'off', '--prompt', prompt,
    ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim().replace(/\s*\[end of text\]$/, '').trim();
  }
  process.stderr.write(comment.id + ' ' + (response ?? '(withheld by rule)') + '\n');
  const parsed = readRewrite(response);
  const rewriteScores = parsed.text ? await classify(parsed.text, classifierOptions) : [];
  entries.push({ id: comment.id, scores, response: response || null, rewriteScores });
}

writeFileSync(new URL('../src/sample-output.json', import.meta.url), JSON.stringify({
  generator: 'Qwen/Qwen2.5-1.5B-Instruct-GGUF (Q4_K_M, CPU via llama.cpp)',
  classifier: 'Xenova/toxic-bert (int8, ONNX Runtime CPU)',
  entries,
}, null, 2) + '\n');
