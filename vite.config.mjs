import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  resolve: { alias: [{ find: 'onnxruntime-web/webgpu', replacement: 'onnxruntime-web/wasm' }] },
  worker: { format: 'es' },
  build: { target: 'es2022' },
});
