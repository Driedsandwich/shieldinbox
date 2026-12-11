import { readRewrite } from './core.mjs';
import { assessRewrite, prepareComment, routeResults, shouldRewrite } from './routing.mjs';

function connectWorker(worker, signal, onProgress) {
  const requests = new Map();
  let nextId = 0;
  function fail(error) {
    for (const request of requests.values()) request.reject(error);
    requests.clear();
  }
  worker.onmessage = ({ data: { id, value, error, progress } }) => {
    if (typeof progress === 'number') {
      onProgress?.(progress);
      return;
    }
    const request = requests.get(id);
    requests.delete(id);
    if (error) request?.reject(new Error('A local model could not complete the request.'));
    else request?.resolve(value);
  };
  worker.addEventListener('error', () => fail(new Error('A local model worker stopped.')));
  signal.addEventListener('abort', () => {
    worker.terminate();
    fail(signal.reason);
  }, { once: true });
  return async (type, text) => {
    signal.throwIfAborted();
    return new Promise((resolve, reject) => {
      const id = ++nextId;
      requests.set(id, { resolve, reject });
      worker.postMessage({ id, type, text });
    });
  };
}

export async function loadLocalModels(onProgress, signal) {
  signal.throwIfAborted();
  const classifierWorker = new Worker(new URL('./classifier-worker.js', import.meta.url), { type: 'module' });
  const classify = connectWorker(classifierWorker, signal);
  onProgress('Loading Toxic-BERT classifier (110 MB).');
  await classify('load');

  const llmWorker = new Worker(new URL('./webllm-worker.js', import.meta.url), { type: 'module' });
  const generate = connectWorker(llmWorker, signal, progress => {
    onProgress(`Loading Qwen rewriter (about 870 MB) · ${Math.min(100, Math.round(progress * 100))}%.`);
  });
  onProgress('Loading Qwen rewriter (about 870 MB).');
  await generate('load');

  return {
    async triage(comments, capturedAt, onComment) {
      const results = [];
      for (const [index, comment] of comments.entries()) {
        onComment(index + 1);
        const scores = await classify('classify', comment.text);
        const flags = prepareComment(comment, scores);
        let rewrite = null;
        if (shouldRewrite(flags)) {
          const content = await generate('rewrite', comment.text);
          const parsed = readRewrite(content);
          const rewriteScores = parsed.text ? await classify('classify', parsed.text) : [];
          rewrite = assessRewrite(content, rewriteScores);
        }
        results.push({ comment, flags, rewrite });
      }
      return routeResults(results, capturedAt);
    },
  };
}
