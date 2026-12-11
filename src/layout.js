import { icon } from './icons.js';

export const layout = `
<header class="site-head">
  <div class="wrap head-inner">
    <a class="brand" href="#main"><img width="34" height="34" src="${import.meta.env.BASE_URL}mark.svg" alt="" />ShieldInbox</a>
    <nav aria-label="Main menu">
      <a href="#workbench">Inbox</a>
      <a href="#incident-record">Incident record</a>
      <a href="#about">About</a>
    </nav>
  </div>
</header>
<main class="wrap" id="main" tabindex="-1">
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-copy">
      <div class="eyebrow">PRIVATE COMMENT TRIAGE</div>
      <h1 id="hero-title">Keep the feedback.<br />Leave the rest unread.</h1>
      <p class="hero-lede">For young women who publish online. Turn a mixed comment thread into feedback you can reply to and a private record you can share with someone you trust.</p>
      <div class="actions">
        <button class="button primary" id="load-sample">${icon('sparkles')} Load fictional sample</button>
        <button class="button secondary" id="import">${icon('upload')} Import comments</button>
      </div>
      <p class="privacy">${icon('lock')} <span>Comments stay on this device. <strong>Free to use.</strong></span></p>
    </div>
    <div class="hero-visual" aria-hidden="true">
      <div class="routing">
        <span class="diagram-caption">COMMENT THREAD</span>
        <div class="comment-stack">
          <div class="paper paper-back"></div>
          <div class="paper paper-middle"></div>
          <div class="paper paper-front">
            <span class="mock-row"><i></i><b></b></span>
            <span class="mock-row"><i></i><b></b></span>
            <span class="mock-row"><i></i><b></b></span>
          </div>
        </div>
        <svg class="branches" viewBox="0 0 440 240" fill="none">
          <path d="M126 120h34m56 0h16c18 0 24-16 24-32V71c0-18 10-24 24-24h10m-74 73h16c18 0 24 16 24 32v17c0 18 10 24 24 24h10" />
          <path d="m285 42 5 5-5 5m0 136 5 5-5 5" />
        </svg>
        <span class="diagram-shield">${icon('shield')}</span>
        <div class="destination destination-inbox">
          <span class="destination-icon">${icon('message')}</span><span><strong>Reply inbox</strong><small>Useful feedback</small></span>
        </div>
        <div class="destination destination-record">
          <span class="destination-icon">${icon('lock')}</span><span><strong>Incident record</strong><small>Originals hidden</small></span>
        </div>
      </div>
    </div>
  </section>

  <section class="mode" aria-label="Processing mode">
    <div class="mode-inner">
      <span class="mode-label" id="mode-label">${icon('flask')} Sample mode</span>
      <span class="mode-description" id="mode-detail">Try the fictional example or load the on-device models.</span>
    </div>
    <button class="text-button" id="enable-models">${icon('cpu')} Enable local AI</button>
  </section>

  <section id="workbench" class="workbench" aria-labelledby="workbench-title">
    <div class="workbench-head">
      <div><h2 id="workbench-title" tabindex="-1">Comment workspace</h2><p id="batch-detail">Load the sample to see how comments are routed.</p></div>
      <button class="text-button clear" id="clear" disabled>${icon('trash')} Clear session</button>
    </div>
    <p class="sr-only" id="announce" role="status" aria-live="polite"></p>
    <p class="notice" id="notice" role="alert" hidden></p>
    <div class="panels">
      <section class="panel" aria-labelledby="inbox-title" id="inbox">
        <header class="panel-head">
          <span class="panel-icon green">${icon('message')}</span>
          <div><h3 id="inbox-title">Reply inbox</h3><p>Neutral restatements you can act on.</p></div>
          <span class="count" id="reply-count" aria-label="0 restatements">0</span>
        </header>
        <div id="inbox-body"></div>
      </section>
      <section class="panel" id="incident-record" aria-labelledby="record-title">
        <header class="panel-head">
          <span class="panel-icon sand">${icon('lock')}</span>
          <div><h3 id="record-title">Incident record</h3><p>For a trusted person or support service.</p></div>
          <span class="count count-sand" id="incident-count" aria-label="0 records">0</span>
        </header>
        <div id="incident-body"></div>
      </section>
    </div>
  </section>

  <section class="about" id="about" aria-labelledby="about-title">
    <header><h2 id="about-title">How it works</h2><p>English-language prototype · Safety &amp; Accessibility</p></header>
    <div class="steps">
      <div>${icon('file')} <h3>Import locally</h3><p>Use fictional examples, paste anonymized English comments, or open a CSV. Leave out personal and health information.</p></div>
      <div>${icon('cpu')} <h3>Classify and rewrite</h3><p>Toxic-BERT and rules flag possible incidents. Qwen rewrites useful feedback into short English notes. Models can miss context or make mistakes.</p></div>
      <div>${icon('lock')} <h3>Share by choice</h3><p>Draft and copy replies. Download a record on request. The app gives no safety guarantees or legal advice.</p></div>
    </div>
  </section>
</main>
<footer class="site-footer"><div class="wrap footer-inner"><a class="brand" href="#main"><img width="25" height="25" src="${import.meta.env.BASE_URL}mark.svg" alt="" />ShieldInbox</a><span>Free · In-browser processing</span></div></footer>

<dialog id="import-dialog" aria-labelledby="import-title">
  <div class="dialog-head"><div><h2 id="import-title">Import comments</h2><p>English only. 1–24 comments, up to 500 characters each. Leave out personal and health information.</p></div><button class="icon-button" type="button" data-close="import-dialog" aria-label="Close import">${icon('close')}</button></div>
  <form id="import-form">
    <p class="micro" id="import-processor"></p>
    <label for="input-text">Paste one comment per line or add CSV text</label>
    <textarea id="input-text" rows="4" spellcheck="false" aria-describedby="input-hint input-status" placeholder="Paste your comments here"></textarea>
    <p class="micro" id="input-hint">Pasted text and CSV contents stay out of view. Paste again or open another file to replace them.</p>
    <p class="micro input-status" id="input-status" role="status"></p>
    <div class="import-options">
      <label for="input-format">Paste format <select id="input-format"><option value="lines">One per line</option><option value="csv">CSV</option></select></label>
      <label class="file-label" for="input-file">Or open a CSV <input id="input-file" type="file" accept=".csv,text/csv" /></label>
    </div>
    <p class="micro">Use a <code>text</code> column and an optional <code>timestamp</code> column (ISO 8601 with timezone). Opening a batch replaces this workspace.</p>
    <p class="notice" id="import-error" role="alert" hidden></p>
    <div class="dialog-actions"><button class="button secondary" type="button" data-close="import-dialog">Cancel</button><button class="button primary" type="submit" id="process-import">${icon('arrow')} Triage comments</button></div>
  </form>
</dialog>

<dialog id="reply-dialog" aria-labelledby="reply-title">
  <div class="dialog-head"><div><h2 id="reply-title">Draft a reply</h2><p id="reply-quote"></p></div><button class="icon-button" type="button" data-close="reply-dialog" aria-label="Close reply">${icon('close')}</button></div>
  <label for="draft">Your reply</label>
  <textarea id="draft" rows="5" maxlength="1500" spellcheck="false" placeholder="Write a reply in your own words…"></textarea>
  <p class="micro">Saved for this tab. Copy it to post wherever the comment came from.</p>
  <p class="notice" id="reply-error" role="status" hidden></p>
  <div class="dialog-actions"><button class="button secondary" type="button" data-close="reply-dialog">Done</button><button class="button primary" type="button" id="copy-draft">Copy reply</button></div>
</dialog>

<dialog id="export-dialog" aria-labelledby="export-title">
  <div class="dialog-head"><div><h2 id="export-title">Download incident record</h2><p>For a trusted person or support service. Each entry includes tags, severity, and the source timestamp when supplied.</p></div><button class="icon-button" type="button" data-close="export-dialog" aria-label="Close export">${icon('close')}</button></div>
  <p class="export-note">${icon('lock')} PDF contains metadata. JSON can also include hidden originals.</p>
  <label class="checkbox"><input type="checkbox" id="include-originals" /> <span>Include hidden originals in the JSON file. The file may contain upsetting text.</span></label>
  <p class="notice" id="export-error" role="alert" hidden></p>
  <div class="dialog-actions">
    <button class="button secondary" type="button" id="download-json">${icon('download')} Download JSON</button>
    <button class="button primary" type="button" id="download-pdf">${icon('download')} Download PDF</button>
  </div>
</dialog>
`;
