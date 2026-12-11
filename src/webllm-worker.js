import { CreateMLCEngine, prebuiltAppConfig } from '@mlc-ai/web-llm';
import { maxTokens, modelId, rewriteMessages } from './rewrite.mjs';

const mlcRevision = '9bd564b064631febf14deadcac492efb761d60c3';

let engine;
self.onmessage = async ({ data: { id, type, text } }) => {
  try {
    if (type === 'load') {
      const config = prebuiltAppConfig.model_list.find(item => item.model_id === modelId);
      engine = await CreateMLCEngine(modelId, {
        appConfig: { model_list: [{ ...config, model: `${config.model}/resolve/${mlcRevision}/` }] },
        logLevel: 'WARN',
        initProgressCallback: ({ progress }) => self.postMessage({ progress }),
      }, { context_window_size: 1024 });
      self.postMessage({ id, value: true });
    } else {
      const response = await engine.chat.completions.create({
        messages: rewriteMessages(text),
        temperature: 0,
        seed: 19,
        max_tokens: maxTokens,
      });
      self.postMessage({ id, value: response.choices[0]?.message.content ?? null });
    }
  } catch (error) {
    self.postMessage({ id, error: true });
    // Error messages can contain model output during inference.
    if (type === 'load') console.warn('The WebLLM model failed to initialize.', error.message);
  }
};
