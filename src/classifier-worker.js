import { env, pipeline } from '@huggingface/transformers';
import ortFactory from 'onnxruntime-web/ort-wasm-simd-threaded.mjs?url';
import ortWasm from 'onnxruntime-web/ort-wasm-simd-threaded.wasm?url';
import { classifierModel, classifierOptions, classifierRevision } from './classifier.mjs';

env.allowLocalModels = false;
env.backends.onnx.wasm.wasmPaths = {
  mjs: new URL(ortFactory, self.location.href).href,
  wasm: new URL(ortWasm, self.location.href).href,
};
env.backends.onnx.wasm.numThreads = 1;

let classify;
self.onmessage = async ({ data: { id, type, text } }) => {
  try {
    if (type === 'load') {
      classify = await pipeline('text-classification', classifierModel, {
        dtype: 'int8',
        device: 'wasm',
        revision: classifierRevision,
      });
      self.postMessage({ id, value: true });
    } else {
      self.postMessage({ id, value: await classify(text, classifierOptions) });
    }
  } catch {
    self.postMessage({ id, error: true });
  }
};
