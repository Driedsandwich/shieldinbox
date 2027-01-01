import './styles.css';
import { icon } from './icons.js';
import { layout } from './layout.js';
import { makeReport, maxImportBytes, parseImport, tags, triageRules, validateComments } from './core.mjs';
import { assessRewrite, prepareComment, routeResults, shouldRewrite } from './routing.mjs';
import { sample } from './sample-input.mjs';
import snapshot from './sample-output.json';

document.querySelector('#app').innerHTML = layout;

const byId = id => document.getElementById(id);
const ui = {
  sample: byId('load-sample'), import: byId('import'), clear: byId('clear'), enable: byId('enable-models'),
  mode: byId('mode-label'), modeDetail: byId('mode-detail'), batch: byId('batch-detail'),
  aiHelp: byId('ai-help'), importHelp: byId('import-help'), importProcessor: byId('import-processor'),
  inbox: byId('inbox-body'), incidents: byId('incident-body'), replyCount: byId('reply-count'),
  incidentCount: byId('incident-count'), announce: byId('announce'), notice: byId('notice'),
  importDialog: byId('import-dialog'), importError: byId('import-error'), importForm: byId('import-form'),
  input: byId('input-text'), format: byId('input-format'), file: byId('input-file'), inputStatus: byId('input-status'),
  replyDialog: byId('reply-dialog'), replyQuote: byId('reply-quote'), draft: byId('draft'), replyError: byId('reply-error'),
  exportDialog: byId('export-dialog'), originals: byId('include-originals'), exportError: byId('export-error'),
  exportHint: byId('export-hint'),
};

const drafts = new Map();
const sampleCaptured = '2025-04-08T14:06:00.000Z';
const reviewMessages = {
  empty: 'The AI returned an empty restatement.',
  'no-feedback': 'The AI found no useful feedback to restate.',
  format: 'The AI’s restatement fell outside the one-sentence template for reply notes.',
  'rewrite-rules': 'Built-in checks flagged the AI’s restatement.',
  'possible-identifier': 'The AI’s restatement may contain identifying details.',
  'rewrite-classifier': 'The AI’s second check flagged the restatement.',
  unavailable: 'A prepared restatement is unavailable for this comment.',
};
let source = null;
let result = null;
let selectedReply = null;
let copyEpoch = 0;
let exportEpoch = 0;
let models = null;
let loadController = null;
let modelState = 'idle';
let modelStatus = '';
let activeBatch = null;
let inputEpoch = 0;
let hiddenInput = null;
let hasGPU = Boolean(navigator.gpu);

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function reportStatus(element, message) {
  element.textContent = message;
  element.hidden = !message;
}

function empty(symbol, tone, heading, description) {
  return `<div class="empty"><span class="empty-illustration ${tone}">${icon(symbol)}</span><strong>${heading}</strong><p>${description}</p></div>`;
}

function viewTime(timestamp) {
  if (!timestamp) return 'Source time unavailable';
  return `<time datetime="${timestamp}">${timestamp.slice(0, 10)} · ${timestamp.slice(11, 16)} UTC</time>`;
}

function renderMode() {
  const sampleView = source === 'Sample';
  const localReady = modelState === 'ready';
  const hasLocalResult = source === 'Local AI import';
  const label = hasLocalResult || (localReady && !sampleView && source !== 'Rules-only import')
    ? 'Local AI mode' : 'Sample mode';
  ui.mode.innerHTML = `${icon(label === 'Sample mode' ? 'flask' : 'cpu')} ${label}`;
  const detail = ui.modeDetail;
  if (modelState === 'loading' || modelState === 'failed') {
    detail.textContent = modelStatus;
  } else if (sampleView) {
    detail.textContent = snapshot.entries.length
      ? 'These prepared answers for an example thread came from the same base AI models.'
      : 'The prepared answers for this example thread are unavailable.';
  } else if (source === 'Rules-only import') {
    detail.textContent = 'This batch used built-in checks and ready-made notes for common topics.';
  } else if (localReady) {
    detail.textContent = 'Local AI checks your comments and writes short notes on this device.';
  } else {
    detail.textContent = 'See prepared answers for an example thread. Imports use built-in checks and ready-made notes.';
  }
  ui.importHelp.textContent = localReady
    ? 'Import your own comments now with local AI.'
    : 'Import your own comments now with built-in rules.';
  ui.importProcessor.textContent = localReady
    ? 'Local AI will check your comments and write short notes on this device.'
    : 'This batch will use built-in checks and ready-made notes for common topics.';
  ui.aiHelp.textContent = hasGPU
    ? 'Get AI-written notes on this device using WebGPU. First use downloads about 1 GB of models.'
    : 'AI-written notes need a browser and device that support WebGPU. First use downloads about 1 GB of models.';
  ui.enable.hidden = !hasGPU && modelState !== 'loading';
  ui.enable.disabled = localReady || modelState === 'loading' || Boolean(activeBatch);
  ui.clear.disabled = !result && !activeBatch && !localReady && modelState !== 'loading';
  const action = modelState === 'loading' ? 'Loading models…' : localReady ? 'Local AI ready' : modelState === 'failed' ? 'Retry local AI' : 'Enable local AI';
  ui.enable.innerHTML = `${icon(localReady ? 'check' : 'cpu')} ${action}`;
}

function renderResults() {
  const restatements = result?.rewrites.length ?? 0;
  const records = result?.records.length ?? 0;
  ui.replyCount.textContent = restatements;
  ui.replyCount.setAttribute('aria-label', `${restatements} restatements`);
  ui.incidentCount.textContent = records;
  ui.incidentCount.setAttribute('aria-label', `${records} records`);
  const omitted = source === 'Sample' && result?.missingSample > 0;
  ui.batch.toggleAttribute('data-result', Boolean(result));
  if (activeBatch) {
    ui.batch.textContent = activeBatch.message;
  } else if (result) {
    const recordedIds = new Set(result.records.map(item => item.id));
    const both = result.rewrites.filter(item => recordedIds.has(item.id)).length;
    const overlap = both ? ` · ${both} ${both === 1 ? 'comment' : 'comments'} in both` : '';
    ui.batch.textContent = `${source} · ${result.total} ${result.total === 1 ? 'comment' : 'comments'} sorted · ${restatements} in Reply inbox · ${records} in Incident record${overlap}`;
  } else {
    ui.batch.textContent = 'Load the sample to see where comments go.';
  }

  ui.inbox.innerHTML = restatements
    ? `<ul class="results-list">${result.rewrites.map(item => `
        <li class="result-row"><div><div class="label"><span class="chip ${item.kind.toLowerCase()}">${item.kind}</span>
        ${item.rewrittenFromFlagged ? '<span class="note">Original in incident record</span>' : ''}</div>
        <p>${escapeHtml(item.text)}</p></div>
        <button type="button" class="button secondary reply-button" data-reply="${item.id}" aria-label="Draft reply to ${item.id}">${icon('pencil')} ${drafts.has(item.id) ? 'Edit draft' : 'Draft reply'}</button></li>
      `).join('')}</ul>`
    : empty('inbox', 'green', activeBatch ? 'Reading your batch' : result ? 'No restatements' : 'No comments yet',
      omitted ? 'CPU-generated sample answer unavailable.' : result ? 'There is no reply-ready note in this batch.' : 'Constructive feedback will appear here.');
  if (omitted && restatements) ui.inbox.insertAdjacentHTML('beforeend', '<p class="notice">Some CPU-generated sample answers are unavailable.</p>');

  ui.incidents.innerHTML = records
    ? `<ul class="results-list incident-list">${result.records.map(item => {
      const reason = item.tags.includes('review')
        ? reviewMessages[result.reviewReasons?.[item.id]] ?? 'This comment fell outside the topics covered by the built-in rules.'
        : '';
      return `
        <li class="result-row"><div><div class="label"><strong class="incident-title">${item.tags.map(tag => tags[tag]).join(' · ')}</strong><span class="note">${item.id}</span></div>
        <span class="incident-time">${viewTime(item.timestamp)}</span>
        ${reason ? `<p class="review-reason">${reason}</p>` : ''}</div>
        <span class="chip ${item.severity.toLowerCase()}">${item.severity}</span></li>`;
    }).join('')}</ul>
      <div class="record-footer"><button type="button" class="button secondary" id="export" aria-describedby="record-download-hint">${icon('download')} Download record</button><p id="record-download-hint">Files save to this device. Only JSON can include original comments, if you choose.</p></div>`
    : empty('lock', 'sand', 'No records yet', result
      ? 'This batch has no recorded incidents.' : 'Flagged and uncertain comments will be listed here.');
  ui.sample.disabled = Boolean(activeBatch);
  ui.import.disabled = Boolean(activeBatch);
  renderMode();
}

function setResult(next, kind) {
  drafts.clear();
  result = next;
  source = kind;
  activeBatch = null;
  renderResults();
  ui.announce.textContent = ui.batch.textContent;
  const heading = byId('workbench-title');
  heading.focus({ preventScroll: true });
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  byId('workbench').scrollIntoView({ block: 'start', behavior: reduceMotion ? 'instant' : 'smooth' });
}

ui.sample.addEventListener('click', () => {
  const entries = new Map(snapshot.entries.map(entry => [entry.id, entry]));
  let missingSample = 0;
  const items = validateComments(sample).map(comment => {
    const entry = entries.get(comment.id);
    const flags = prepareComment(comment, entry?.scores ?? []);
    let rewrite = null;
    if (shouldRewrite(flags)) {
      if (!entry?.response) missingSample += 1;
      else rewrite = assessRewrite(entry.response, entry.rewriteScores ?? []);
    }
    return { comment, flags, rewrite };
  });
  reportStatus(ui.notice, '');
  setResult({ ...routeResults(items, sampleCaptured), missingSample }, 'Sample');
});

function resetImport() {
  inputEpoch += 1;
  hiddenInput = null;
  ui.inputStatus.textContent = '';
  ui.importForm.reset();
  byId('process-import').disabled = false;
  reportStatus(ui.importError, '');
}

ui.clear.addEventListener('click', () => {
  activeBatch = null;
  const controller = loadController;
  loadController = null;
  controller?.abort();
  models = null;
  modelState = 'idle';
  modelStatus = '';
  result = null;
  source = null;
  selectedReply = null;
  resetImport();
  drafts.clear();
  ui.draft.value = '';
  ui.replyQuote.textContent = '';
  ui.originals.checked = false;
  reportStatus(ui.notice, '');
  renderResults();
  ui.announce.textContent = 'Session cleared. Downloaded files remain on your device.';
  ui.sample.focus();
});

ui.enable.addEventListener('click', async () => {
  modelState = 'loading';
  modelStatus = 'Checking whether this device can run local AI.';
  renderMode();
  const controller = new AbortController();
  loadController = controller;
  const timeout = setTimeout(() => controller.abort(), 600_000);
  try {
    const adapter = await navigator.gpu?.requestAdapter();
    controller.signal.throwIfAborted();
    if (!adapter?.features.has('shader-f16')) {
      hasGPU = false;
      throw new Error('WebGPU with shader-f16 unavailable.');
    }
    const { loadLocalModels } = await import('./live.js');
    const loadedModels = await loadLocalModels(message => {
      if (loadController === controller) {
        modelStatus = message;
        renderMode();
      }
    }, controller.signal);
    controller.signal.throwIfAborted();
    models = loadedModels;
    modelState = 'ready';
    ui.announce.textContent = 'Local AI models ready.';
  } catch {
    controller.abort();
    if (loadController !== controller) return;
    modelState = 'failed';
    modelStatus = hasGPU
      ? 'Local AI could not load. You can still try the sample or import your own comments.'
      : 'This device can still sort your comments with built-in rules. Local AI needs compatible WebGPU.';
    ui.announce.textContent = modelStatus;
  } finally {
    clearTimeout(timeout);
    if (loadController === controller) renderMode();
  }
});

ui.import.addEventListener('click', () => {
  resetImport();
  ui.importDialog.showModal();
  ui.input.focus();
});
ui.importDialog.addEventListener('close', resetImport);
function setHiddenInput(value, sourceLabel, format) {
  hiddenInput = { value, format };
  ui.input.value = '';
  ui.inputStatus.textContent = `${sourceLabel} ready. Its contents are hidden.`;
  reportStatus(ui.importError, '');
}

ui.input.addEventListener('paste', event => {
  if (!event.clipboardData) return;
  event.preventDefault();
  inputEpoch += 1;
  byId('process-import').disabled = false;
  const text = event.clipboardData.getData('text/plain');
  if (new TextEncoder().encode(text).length > maxImportBytes) {
    hiddenInput = null;
    ui.input.value = '';
    ui.inputStatus.textContent = '';
    reportStatus(ui.importError, 'Use a paste under 64 KiB.');
    return;
  }
  setHiddenInput(text, 'Pasted text', null);
});

ui.input.addEventListener('input', () => {
  inputEpoch += 1;
  hiddenInput = null;
  ui.inputStatus.textContent = '';
  byId('process-import').disabled = false;
});

ui.file.addEventListener('change', async () => {
  const file = ui.file.files[0];
  if (!file) return;
  const epoch = ++inputEpoch;
  byId('process-import').disabled = true;
  hiddenInput = null;
  ui.inputStatus.textContent = '';
  ui.file.value = '';
  try {
    if (file.size > maxImportBytes) throw new Error('Use a CSV under 64 KiB.');
    const data = await file.text();
    if (epoch !== inputEpoch) return;
    ui.format.value = 'csv';
    setHiddenInput(data, 'CSV', 'csv');
  } catch (error) {
    if (epoch === inputEpoch) reportStatus(ui.importError, error.message);
  } finally {
    if (epoch === inputEpoch) byId('process-import').disabled = false;
  }
});

ui.importForm.addEventListener('submit', async event => {
  event.preventDefault();
  let comments;
  try {
    comments = parseImport(hiddenInput?.value ?? ui.input.value, hiddenInput?.format ?? ui.format.value);
  } catch (error) {
    reportStatus(ui.importError, error.message);
    return;
  }
  resetImport();
  ui.importDialog.close();
  reportStatus(ui.notice, '');
  const captureTime = new Date().toISOString();
  if (!models) {
    setResult(triageRules(comments, { captureTime }), 'Rules-only import');
    return;
  }
  const batch = { message: 'Triage in progress…' };
  activeBatch = batch;
  result = null;
  source = null;
  drafts.clear();
  renderResults();
  try {
    const next = await models.triage(comments, captureTime, number => {
      batch.message = `Processing comment ${number} of ${comments.length} on this device…`;
      ui.batch.textContent = batch.message;
    });
    if (activeBatch === batch) setResult(next, 'Local AI import');
  } catch {
    if (activeBatch !== batch) return;
    loadController?.abort();
    models = null;
    modelState = 'failed';
    modelStatus = 'Local AI stopped. Retry when you are ready.';
    setResult(triageRules(comments, { captureTime }), 'Rules-only import');
    reportStatus(ui.notice, 'Local AI stopped during this batch. Built-in rules sorted all of these comments.');
  }
});

ui.inbox.addEventListener('click', event => {
  const button = event.target.closest('[data-reply]');
  if (!button) return;
  const item = result.rewrites.find(({ id }) => id === button.dataset.reply);
  selectedReply = item.id;
  ui.replyQuote.textContent = item.text;
  ui.draft.value = drafts.get(item.id) ?? '';
  reportStatus(ui.replyError, '');
  ui.replyDialog.showModal();
  ui.draft.focus();
});

ui.draft.addEventListener('input', () => {
  copyEpoch += 1;
  reportStatus(ui.replyError, '');
  if (ui.draft.value) drafts.set(selectedReply, ui.draft.value);
  else drafts.delete(selectedReply);
});
ui.replyDialog.addEventListener('close', () => {
  copyEpoch += 1;
  const replyId = selectedReply;
  ui.draft.value = '';
  ui.replyQuote.textContent = '';
  selectedReply = null;
  renderResults();
  ui.inbox.querySelector(`[data-reply="${replyId}"]`)?.focus();
});

byId('copy-draft').addEventListener('click', async () => {
  const epoch = ++copyEpoch;
  if (!ui.draft.value.trim()) {
    reportStatus(ui.replyError, 'Write a reply before copying.');
    return;
  }
  reportStatus(ui.replyError, '');
  try {
    await navigator.clipboard.writeText(ui.draft.value);
    if (epoch === copyEpoch) reportStatus(ui.replyError, 'Reply copied.');
  } catch {
    if (epoch !== copyEpoch) return;
    ui.draft.select();
    reportStatus(ui.replyError, 'Use your keyboard or device menu to copy the selected text.');
  }
});

function renderExportHint() {
  ui.exportHint.textContent = ui.originals.checked
    ? 'Files save to this device. PDF contains record details only. JSON also includes original comments.'
    : 'Files save to this device. Both formats contain record details only.';
}

ui.originals.addEventListener('change', renderExportHint);
ui.incidents.addEventListener('click', event => {
  if (!event.target.closest('#export')) return;
  exportEpoch += 1;
  ui.originals.checked = false;
  renderExportHint();
  reportStatus(ui.exportError, '');
  ui.exportDialog.showModal();
});

byId('download-json').addEventListener('click', () => {
  const report = makeReport(result, ui.originals.checked, source);
  const url = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'shieldinbox-incident-record.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  ui.exportDialog.close();
});

byId('download-pdf').addEventListener('click', async event => {
  const button = event.currentTarget;
  const epoch = exportEpoch;
  const createdAt = new Date().toISOString();
  button.disabled = true;
  try {
    const { downloadPdf } = await import('./pdf.js');
    if (ui.exportDialog.open && epoch === exportEpoch) {
      downloadPdf(makeReport(result, false, source, createdAt));
      ui.exportDialog.close();
    }
  } catch {
    if (ui.exportDialog.open && epoch === exportEpoch) {
      reportStatus(ui.exportError, 'The PDF could not be created. Please try again or download JSON.');
    }
  } finally {
    button.disabled = false;
  }
});

document.querySelectorAll('[data-close]').forEach(button => {
  button.addEventListener('click', () => byId(button.dataset.close).close());
});

renderResults();
if (navigator.gpu) {
  navigator.gpu.requestAdapter().then(adapter => {
    if (modelState === 'idle') {
      hasGPU = Boolean(adapter?.features.has('shader-f16'));
      renderMode();
    }
  }).catch(() => {
    hasGPU = false;
    renderMode();
  });
}
