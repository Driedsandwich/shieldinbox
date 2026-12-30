# ShieldInbox

**Safety & Accessibility** · A private inbox for young women who publish online

Questions, fair criticism and encouragement often appear beside harassment in the same thread. ShieldInbox turns the useful parts into reply-ready notes and keeps flagged originals in a separate incident record. For a mixed comment, a constructive suggestion and a hidden original can both survive.

### Try it in 30 seconds

1. Open [ShieldInbox](https://driedsandwich.github.io/shieldinbox/) and select **Load sample** to see an example thread about an illustrated transit map. The app moves to the workspace and shows six comments sorted, four in **Reply inbox**, three in **Incident record**, and one in both.
2. Find the data-source question or chart-axis suggestion in **Reply inbox**. Select **Draft reply** to write a response. **Copy reply** puts the draft on your clipboard only.
3. Open **Download record** for a local PDF or JSON with incident details. Choose **Include hidden originals** to add the original comments to the JSON file. The incident record, comments and drafts clear when you close the tab or choose **Clear session**. Downloaded files stay on your device.

### What the app does

- **Classification** runs `Xenova/toxic-bert` (Unitary Toxic-BERT, int8, 110 MB of ONNX weights) in a Transformers.js WASM worker. Fixed rules add specific flags for threats, sexualized remarks and selected attack patterns. A suspected threat or sexualized remark goes straight to the incident record.
- **Rewriting** runs `Qwen2.5-1.5B-Instruct-q4f16_1-MLC` in a WebLLM WebGPU worker. It turns a useful comment into one short English sentence. Format and safety checks screen that sentence before it appears. **Needs review** gives the reason a restatement was unavailable, including when the format check or the second classification check stopped it.
- **Model choice** — WebLLM 0.2.89 lists the selected 1.5B Qwen2.5 Instruct at 1,629.75 MB estimated VRAM at 4K (869 MB of weights). We use a 1,024-token context for short notes to reduce memory, and passed over Qwen2.5 0.5B (945 MB estimated VRAM) for the instruction-tuned 1.5B model’s extra capacity and Qwen3 0.6B (1,403 MB) for a direct instruction model without a reasoning trace. These are design choices and catalog estimates. [WebLLM built-in models](https://webllm.mlc.ai/models/)
- **Sample mode** plays prepared answers for an example thread. You can import your own anonymized comments immediately using built-in checks and ready-made notes for common topics. These checks match a short list of phrases. A threat worded another way can become a ready-made note with no entry in the incident record, so do not rely on this mode to find threats. The sample stores CPU outputs from the same base checkpoints separately from the sample input. The desktop and browser versions of Qwen can produce different wording and different routing.
- **Local AI mode** checks imported comments and writes short notes on your device. **Enable local AI** requires compatible WebGPU and downloads about 1 GB of model weights on first use, plus runtime assets.
- **Private by design** — comments and drafts stay on this device. The app uses no AI API, keys, proxy, telemetry, ads, or remote fonts, and works without an account or fee. Input, drafts and reports in progress stay in tab memory. **Clear session** clears them and releases the inference workers. Downloaded files and the browser’s reusable model cache can be removed separately.

### Run and build

Requires Node.js 22.12 or later. Use a local web server or HTTPS for browser APIs.

```sh
npm ci
npm run dev
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

`npm test` runs Node unit tests for the rules. The page reports results through `role="status"` live regions and shows a visible keyboard focus outline (`:focus-visible`).

The production files are in `dist/`. Vite uses a relative base, including for workers, assets, `llms.txt` and `agent.json`. The Playwright suite serves `dist/` at `/shieldinbox/`. To publish your own copy, select **GitHub Actions** as the source under **Settings → Pages**, then run **Build and deploy ShieldInbox** manually from the Actions tab. The workflow runs the unit tests, builds the app and deploys `dist/`. [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

The app is plain JavaScript, semantic HTML and CSS with Vite. Paste one comment per line with its text hidden, or open a UTF-8 CSV with a `text` header and optional `timestamp` (ISO 8601 with timezone). Each batch accepts up to 24 comments of up to 500 characters. Source times are shown in UTC. A capture time is available separately in both export formats. jsPDF assembles the PDF in the browser.

### CLI and MCP

Both entry points run the same fixed rules module as the rules-only browser import. They return counts, template notes, questions and incident metadata. They accept an array of strings or timestamped comment objects, keep originals out of the result by default, and run without model files.

```sh
printf '%s\n' '["Could you share the chart source?"]' | npm run --silent triage
node scripts/mcp.mjs
```

For MCP, configure a local stdio server command `node` with the absolute path to `scripts/mcp.mjs` as its argument. Use `triage_comments` with e.g. `{"comments":["Could you share the chart source?"]}`. Pass `includeOriginals: true` explicitly to include held wording (CLI also supports `--include-originals`). See the published [agent contract](public/agent.json) and [agent instructions](public/llms.txt).

### Reproduce the CPU sample

[Input](src/sample-input.mjs) and [snapshot](src/sample-output.json) contain only examples. The generation script uses [llama.cpp b13146](https://github.com/ggml-org/llama.cpp/releases/tag/b13146), its `llama-completion` binary, and Qwen’s [Q4_K_M GGUF export at revision 91cad51](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF/tree/91cad51170dc346986eccefdc2dd33a9da36ead9) from the same Qwen2.5 Instruct checkpoint. The GGUF file SHA-256 is `6a1a2eb6d15622bf3c96857206351ba97e1af16c30d7a74ee38970e434e9407e`.

```sh
npm run sample:generate -- /path/to/llama-completion /path/to/qwen2.5-1.5b-instruct-q4_k_m.gguf
```

The script uses your CPU with GPU offload disabled, temperature 0, seed 19, and the [same instruction](src/rewrite.mjs) as live mode. It loads the [pinned int8 classifier](https://huggingface.co/Xenova/toxic-bert/tree/65cbc2607cb7fad64f98d1e8a5a3d1f8577895fd) via ONNX Runtime CPU and saves classifier scores and rewriter responses. An optional third argument points to a local model root containing `Xenova/toxic-bert` and its tokenizer, config and `onnx/model_int8.onnx`. Keep weights outside the repository. The browser applies the same routing and output checks to the snapshot and never runs the CPU script.

### Limits and AI disclosure

This English-language prototype can miss sarcasm, coded abuse and context. It can flag criticism or omit useful feedback. Severity labels are heuristic. The app offers no diagnosis, legal advice, safety guarantee or evidence-verification service. All supplied comments and timestamps are sample data. Import anonymized comments and leave out personal and health information. The app does not connect to a social account or post a reply.

AI tools were used to design mockups, write and review source and tests, and prepare the documentation. The local models used for operation and sample generation are described above.

### License

ShieldInbox source and original artwork use the [MIT License](LICENSE). Third-party assets and components keep their own terms. [Component notices](public/third-party-notices.txt)

| Component | License |
| --- | --- |
| [Qwen2.5-1.5B-Instruct](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct) and its MLC/GGUF weights | Apache 2.0 |
| [Unitary Toxic-BERT](https://huggingface.co/unitary/toxic-bert) and its Xenova ONNX conversion | Apache 2.0 |
| WebLLM, Transformers.js, Playwright | Apache 2.0 |
| ONNX Runtime, Papa Parse, jsPDF, html2canvas, Vite, MCP TypeScript SDK, Zod, llama.cpp | MIT |
| Lucide icons | ISC, with Feather-derived icons under MIT |
| DOMPurify (jsPDF dependency) | Apache 2.0 or MPL 2.0 |
