var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l={arrow:`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-arrow-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="m12 5 7 7-7 7" />
</svg>
`,check:`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 6 9 17l-5-5" />
</svg>
`,close:`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`,cpu:`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-cpu"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 20v2" />
  <path d="M12 2v2" />
  <path d="M17 20v2" />
  <path d="M17 2v2" />
  <path d="M2 12h2" />
  <path d="M2 17h2" />
  <path d="M2 7h2" />
  <path d="M20 12h2" />
  <path d="M20 17h2" />
  <path d="M20 7h2" />
  <path d="M7 20v2" />
  <path d="M7 2v2" />
  <rect x="4" y="4" width="16" height="16" rx="2" />
  <rect x="8" y="8" width="8" height="8" rx="1" />
</svg>
`,download:`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-download"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 15V3" />
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <path d="m7 10 5 5 5-5" />
</svg>
`,file:`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-file-text"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
  <path d="M10 9H8" />
  <path d="M16 13H8" />
  <path d="M16 17H8" />
</svg>
`,flask:`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-flask-conical"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" />
  <path d="M6.453 15h11.094" />
  <path d="M8.5 2h7" />
</svg>
`,inbox:`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-inbox"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
  <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" />
</svg>
`,lock:`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-lock-keyhole"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="16" r="1" />
  <rect x="3" y="10" width="18" height="12" rx="2" />
  <path d="M7 10V7a5 5 0 0 1 10 0v3" />
</svg>
`,message:`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-message-circle"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
</svg>
`,pencil:`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-pencil-line"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13 21h8" />
  <path d="m15 5 4 4" />
  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
</svg>
`,shield:`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-shield-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  <path d="m9 12 2 2 4-4" />
</svg>
`,sparkles:`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-sparkles"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
  <path d="M20 2v4" />
  <path d="M22 4h-4" />
  <circle cx="4" cy="20" r="2" />
</svg>
`,trash:`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-trash-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 11v6" />
  <path d="M14 11v6" />
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  <path d="M3 6h18" />
  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
</svg>
`,upload:`<!-- @license lucide-static v1.89.0 - ISC -->
<svg
  class="lucide lucide-upload"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3v12" />
  <path d="m17 8-5-5-5 5" />
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
</svg>
`};function u(e){return l[e].replace(`<svg`,`<svg aria-hidden="true" focusable="false"`)}var d=`
<header class="site-head">
  <div class="wrap head-inner">
    <a class="brand" href="#main"><img width="34" height="34" src="./mark.svg" alt="" />ShieldInbox</a>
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
        <button class="button primary" id="load-sample">${u(`sparkles`)} Load fictional sample</button>
        <button class="button secondary" id="import">${u(`upload`)} Import comments</button>
      </div>
      <p class="privacy">${u(`lock`)} <span>Comments stay on this device. <strong>Free to use.</strong></span></p>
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
        <span class="diagram-shield">${u(`shield`)}</span>
        <div class="destination destination-inbox">
          <span class="destination-icon">${u(`message`)}</span><span><strong>Reply inbox</strong><small>Useful feedback</small></span>
        </div>
        <div class="destination destination-record">
          <span class="destination-icon">${u(`lock`)}</span><span><strong>Incident record</strong><small>Originals hidden</small></span>
        </div>
      </div>
    </div>
  </section>

  <section class="mode" aria-label="Processing mode">
    <div class="mode-inner">
      <span class="mode-label" id="mode-label">${u(`flask`)} Sample mode</span>
      <span class="mode-description" id="mode-detail">Try the fictional example or load the on-device models.</span>
    </div>
    <button class="text-button" id="enable-models">${u(`cpu`)} Enable local AI</button>
  </section>

  <section id="workbench" class="workbench" aria-labelledby="workbench-title">
    <div class="workbench-head">
      <div><h2 id="workbench-title" tabindex="-1">Comment workspace</h2><p id="batch-detail">Load the sample to see how comments are routed.</p></div>
      <button class="text-button clear" id="clear" disabled>${u(`trash`)} Clear session</button>
    </div>
    <p class="sr-only" id="announce" role="status" aria-live="polite"></p>
    <p class="notice" id="notice" role="alert" hidden></p>
    <div class="panels">
      <section class="panel" aria-labelledby="inbox-title" id="inbox">
        <header class="panel-head">
          <span class="panel-icon green">${u(`message`)}</span>
          <div><h3 id="inbox-title">Reply inbox</h3><p>Neutral restatements you can act on.</p></div>
          <span class="count" id="reply-count" aria-label="0 restatements">0</span>
        </header>
        <div id="inbox-body"></div>
      </section>
      <section class="panel" id="incident-record" aria-labelledby="record-title">
        <header class="panel-head">
          <span class="panel-icon sand">${u(`lock`)}</span>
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
      <div>${u(`file`)} <h3>Import locally</h3><p>Use fictional examples, paste anonymized English comments, or open a CSV. Leave out personal and health information.</p></div>
      <div>${u(`cpu`)} <h3>Classify and rewrite</h3><p>Toxic-BERT and rules flag possible incidents. Qwen rewrites useful feedback into short English notes. Models can miss context or make mistakes.</p></div>
      <div>${u(`lock`)} <h3>Share by choice</h3><p>Draft and copy replies. Download a record on request. The app gives no safety guarantees or legal advice.</p></div>
    </div>
  </section>
</main>
<footer class="site-footer"><div class="wrap footer-inner"><a class="brand" href="#main"><img width="25" height="25" src="./mark.svg" alt="" />ShieldInbox</a><span>Free · In-browser processing</span></div></footer>

<dialog id="import-dialog" aria-labelledby="import-title">
  <div class="dialog-head"><div><h2 id="import-title">Import comments</h2><p>English only. 1–24 comments, up to 500 characters each. Leave out personal and health information.</p></div><button class="icon-button" type="button" data-close="import-dialog" aria-label="Close import">${u(`close`)}</button></div>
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
    <div class="dialog-actions"><button class="button secondary" type="button" data-close="import-dialog">Cancel</button><button class="button primary" type="submit" id="process-import">${u(`arrow`)} Triage comments</button></div>
  </form>
</dialog>

<dialog id="reply-dialog" aria-labelledby="reply-title">
  <div class="dialog-head"><div><h2 id="reply-title">Draft a reply</h2><p id="reply-quote"></p></div><button class="icon-button" type="button" data-close="reply-dialog" aria-label="Close reply">${u(`close`)}</button></div>
  <label for="draft">Your reply</label>
  <textarea id="draft" rows="5" maxlength="1500" spellcheck="false" placeholder="Write a reply in your own words…"></textarea>
  <p class="micro">Saved for this tab. Copy it to post wherever the comment came from.</p>
  <p class="notice" id="reply-error" role="status" hidden></p>
  <div class="dialog-actions"><button class="button secondary" type="button" data-close="reply-dialog">Done</button><button class="button primary" type="button" id="copy-draft">Copy reply</button></div>
</dialog>

<dialog id="export-dialog" aria-labelledby="export-title">
  <div class="dialog-head"><div><h2 id="export-title">Download incident record</h2><p>For a trusted person or support service. Each entry includes tags, severity, and the source timestamp when supplied.</p></div><button class="icon-button" type="button" data-close="export-dialog" aria-label="Close export">${u(`close`)}</button></div>
  <p class="export-note">${u(`lock`)} PDF contains metadata. JSON can also include hidden originals.</p>
  <label class="checkbox"><input type="checkbox" id="include-originals" /> <span>Include hidden originals in the JSON file. The file may contain upsetting text.</span></label>
  <p class="notice" id="export-error" role="alert" hidden></p>
  <div class="dialog-actions">
    <button class="button secondary" type="button" id="download-json">${u(`download`)} Download JSON</button>
    <button class="button primary" type="button" id="download-pdf">${u(`download`)} Download PDF</button>
  </div>
</dialog>
`,f=c(o(((e,t,n)=>{var r;((n,i)=>{typeof r==`function`&&r.amd?r([],i):typeof t==`object`&&e!==void 0?t.exports=i():n.Papa=i()})(n,function e(){var t=typeof self<`u`?self:typeof window<`u`?window:t===void 0?{}:t,n,r=!t.document&&!!t.postMessage,i=t.IS_PAPA_WORKER||!1,a={},o=0,s={};function c(e){this._handle=null,this._finished=!1,this._completed=!1,this._halted=!1,this._input=null,this._baseIndex=0,this._partialLine=``,this._rowCount=0,this._start=0,this._nextChunk=null,this.isFirstChunk=!0,this._completeResults={data:[],errors:[],meta:{}},function(e){var t=y(e);t.chunkSize=parseInt(t.chunkSize),e.step||e.chunk||(t.chunkSize=null),this._handle=new p(t),(this._handle.streamer=this)._config=t}.call(this,e),this.parseChunk=function(e,n){var r=parseInt(this._config.skipFirstNLines)||0;if(this.isFirstChunk&&0<r){let t=this._config.newline;t||=(a=this._config.quoteChar||`"`,this._handle.guessLineEndings(e,a)),e=[...e.split(t).slice(r)].join(t)}this.isFirstChunk&&x(this._config.beforeFirstChunk)&&(a=this._config.beforeFirstChunk(e))!==void 0&&(e=a),this.isFirstChunk=!1,this._halted=!1;var r=this._partialLine+e,a=(this._partialLine=``,this._handle.parse(r,this._baseIndex,!this._finished));if(!this._handle.paused()&&!this._handle.aborted()){if(e=a.meta.cursor,r=(this._finished||(this._partialLine=r.substring(e-this._baseIndex),this._baseIndex=e),a&&a.data&&(this._rowCount+=a.data.length),this._finished||this._config.preview&&this._rowCount>=this._config.preview),i)t.postMessage({results:a,workerId:s.WORKER_ID,finished:r});else if(x(this._config.chunk)&&!n){if(this._config.chunk(a,this._handle),this._handle.paused()||this._handle.aborted())return void(this._halted=!0);this._completeResults=a=void 0}return this._config.step||this._config.chunk||(this._completeResults.data=this._completeResults.data.concat(a.data),this._completeResults.errors=this._completeResults.errors.concat(a.errors),this._completeResults.meta=a.meta),this._completed||!r||!x(this._config.complete)||a&&a.meta.aborted||(this._config.complete(this._completeResults,this._input),this._completed=!0),r||a&&a.meta.paused||this._nextChunk(),a}this._halted=!0},this._sendError=function(e){x(this._config.error)?this._config.error(e):i&&this._config.error&&t.postMessage({workerId:s.WORKER_ID,error:e,finished:!1})}}function l(e){var t;(e||={}).chunkSize||(e.chunkSize=s.RemoteChunkSize),c.call(this,e),this._nextChunk=r?function(){this._readChunk(),this._chunkLoaded()}:function(){this._readChunk()},this.stream=function(e){this._input=e,this._nextChunk()},this._readChunk=function(){if(this._finished)this._chunkLoaded();else{if(t=new XMLHttpRequest,this._config.withCredentials&&(t.withCredentials=this._config.withCredentials),r||(t.onload=b(this._chunkLoaded,this),t.onerror=b(this._chunkError,this)),t.open(this._config.downloadRequestBody?`POST`:`GET`,this._input,!r),this._config.downloadRequestHeaders){var e,n=this._config.downloadRequestHeaders;for(e in n)t.setRequestHeader(e,n[e])}var i;this._config.chunkSize&&(i=this._start+this._config.chunkSize-1,t.setRequestHeader(`Range`,`bytes=`+this._start+`-`+i));try{t.send(this._config.downloadRequestBody)}catch(e){this._chunkError(e.message)}r&&t.status===0&&this._chunkError()}},this._chunkLoaded=function(){t.readyState===4&&(t.status<200||400<=t.status?this._chunkError():(this._start+=this._config.chunkSize||t.responseText.length,this._finished=!this._config.chunkSize||this._start>=(e=>(e=e.getResponseHeader(`Content-Range`))===null?-1:parseInt(e.substring(e.lastIndexOf(`/`)+1)))(t),this.parseChunk(t.responseText)))},this._chunkError=function(e){e=t.statusText||e,this._sendError(Error(e))}}function u(e){(e||={}).chunkSize||(e.chunkSize=s.LocalChunkSize),c.call(this,e);var t,n,r=typeof FileReader<`u`;this.stream=function(e){this._input=e,n=e.slice||e.webkitSlice||e.mozSlice,r?((t=new FileReader).onload=b(this._chunkLoaded,this),t.onerror=b(this._chunkError,this)):t=new FileReaderSync,this._nextChunk()},this._nextChunk=function(){this._finished||this._config.preview&&!(this._rowCount<this._config.preview)||this._readChunk()},this._readChunk=function(){var e=this._input,i=(this._config.chunkSize&&(i=Math.min(this._start+this._config.chunkSize,this._input.size),e=n.call(e,this._start,i)),t.readAsText(e,this._config.encoding));r||this._chunkLoaded({target:{result:i}})},this._chunkLoaded=function(e){this._start+=this._config.chunkSize,this._finished=!this._config.chunkSize||this._start>=this._input.size,this.parseChunk(e.target.result)},this._chunkError=function(){this._sendError(t.error)}}function d(e){var t;c.call(this,e||={}),this.stream=function(e){return t=e,this._nextChunk()},this._nextChunk=function(){var e,n;if(!this._finished)return e=this._config.chunkSize,t=e?(n=t.substring(0,e),t.substring(e)):(n=t,``),this._finished=!t,this.parseChunk(n)}}function f(e){c.call(this,e||={});var t=[],n=!0,r=!1;this.pause=function(){c.prototype.pause.apply(this,arguments),this._input.pause()},this.resume=function(){c.prototype.resume.apply(this,arguments),this._input.resume()},this.stream=function(e){this._input=e,this._input.on(`data`,this._streamData),this._input.on(`end`,this._streamEnd),this._input.on(`error`,this._streamError)},this._checkIsFinished=function(){r&&t.length===1&&(this._finished=!0)},this._nextChunk=function(){this._checkIsFinished(),t.length?this.parseChunk(t.shift()):n=!0},this._streamData=b(function(e){try{t.push(typeof e==`string`?e:e.toString(this._config.encoding)),n&&(n=!1,this._checkIsFinished(),this.parseChunk(t.shift()))}catch(e){this._streamError(e)}},this),this._streamError=b(function(e){this._streamCleanUp(),this._sendError(e)},this),this._streamEnd=b(function(){this._streamCleanUp(),r=!0,this._streamData(``)},this),this._streamCleanUp=b(function(){this._input.removeListener(`data`,this._streamData),this._input.removeListener(`end`,this._streamEnd),this._input.removeListener(`error`,this._streamError)},this)}function p(e){var t,n,r,i,a=2**53,o=-a,c=/^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,l=/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,u=this,d=0,f=0,p=!1,g=!1,_=[],v={data:[],errors:[],meta:{}};function b(t){return e.skipEmptyLines===`greedy`?t.join(``).trim()===``:t.length===1&&t[0].length===0}function S(){if(v&&r&&(w(`Delimiter`,`UndetectableDelimiter`,`Unable to auto-detect delimiting character; defaulted to '`+s.DefaultDelimiter+`'`),r=!1),e.skipEmptyLines&&(v.data=v.data.filter(function(e){return!b(e)})),C()){if(v){if(Array.isArray(v.data[0])){for(var t=0;C()&&t<v.data.length;t++)v.data[t].forEach(n);v.data.splice(0,1)}else v.data.forEach(n)}function n(t,n){x(e.transformHeader)&&(t=e.transformHeader(t,n)),_.push(t)}}function n(t,n){for(var r=e.header?{}:[],i=0;i<t.length;i++){var s=i,u=t[i],u=((t,n)=>(t=>(e.dynamicTypingFunction&&e.dynamicTyping[t]===void 0&&(e.dynamicTyping[t]=e.dynamicTypingFunction(t)),!0===(e.dynamicTyping[t]||e.dynamicTyping)))(t)?n===`true`||n===`TRUE`||n!==`false`&&n!==`FALSE`&&((e=>{if(c.test(e)&&(e=parseFloat(e),o<e&&e<a))return 1})(n)?parseFloat(n):l.test(n)?new Date(n):n===``?null:n):n)(s=e.header?i>=_.length?`__parsed_extra`:_[i]:s,u=e.transform?e.transform(u,s):u);s===`__parsed_extra`?(r[s]=r[s]||[],r[s].push(u)):r[s]=u}return e.header&&(i>_.length?w(`FieldMismatch`,`TooManyFields`,`Too many fields: expected `+_.length+` fields but parsed `+i,f+n):i<_.length&&w(`FieldMismatch`,`TooFewFields`,`Too few fields: expected `+_.length+` fields but parsed `+i,f+n)),r}var i;v&&(e.header||e.dynamicTyping||e.transform)&&(i=1,!v.data.length||Array.isArray(v.data[0])?(v.data=v.data.map(n),i=v.data.length):v.data=n(v.data,0),e.header&&v.meta&&(v.meta.fields=_),f+=i)}function C(){return e.header&&_.length===0}function w(e,t,n,r){e={type:e,code:t,message:n},r!==void 0&&(e.row=r),v.errors.push(e)}x(e.step)&&(i=e.step,e.step=function(t){v=t,C()?S():(S(),v.data.length!==0&&(d+=t.data.length,e.preview&&d>e.preview?n.abort():(v.data=v.data[0],i(v,u))))}),this.parse=function(i,a,o){var c=e.quoteChar||`"`,c=(e.newline||=this.guessLineEndings(i,c),r=!1,e.delimiter?x(e.delimiter)&&(e.delimiter=e.delimiter(i),v.meta.delimiter=e.delimiter):((c=((t,n,r,i,a)=>{var o,c,l,u;a||=[`,`,`	`,`|`,`;`,s.RECORD_SEP,s.UNIT_SEP];for(var d=0;d<a.length;d++){for(var f,p=a[d],m=0,g=0,_=0,v=(l=void 0,new h({comments:i,delimiter:p,newline:n,preview:10}).parse(t)),y=0;y<v.data.length;y++)r&&b(v.data[y])?_++:(f=v.data[y].length,g+=f,l===void 0?l=f:0<f&&(m+=Math.abs(f-l),l=f));0<v.data.length&&(g/=v.data.length-_),(c===void 0||m<=c)&&(u===void 0||u<g)&&1.99<g&&(c=m,o=p,u=g)}return{successful:!!(e.delimiter=o),bestDelimiter:o}})(i,e.newline,e.skipEmptyLines,e.comments,e.delimitersToGuess)).successful?e.delimiter=c.bestDelimiter:(r=!0,e.delimiter=s.DefaultDelimiter),v.meta.delimiter=e.delimiter),y(e));return e.preview&&e.header&&c.preview++,t=i,n=new h(c),v=n.parse(t,a,o),S(),p?{meta:{paused:!0}}:v||{meta:{paused:!1}}},this.paused=function(){return p},this.pause=function(){p=!0,n.abort(),t=x(e.chunk)?``:t.substring(n.getCharIndex())},this.resume=function(){u.streamer._halted?(p=!1,u.streamer.parseChunk(t,!0)):setTimeout(u.resume,3)},this.aborted=function(){return g},this.abort=function(){g=!0,n.abort(),v.meta.aborted=!0,x(e.complete)&&e.complete(v),t=``},this.guessLineEndings=function(e,t){e=e.substring(0,1048576);var t=RegExp(m(t)+`([^]*?)`+m(t),`gm`),n=(e=e.replace(t,``)).split(`\r`),t=e.split(`
`),e=1<t.length&&t[0].length<n[0].length;if(n.length===1||e)return`
`;for(var r=0,i=0;i<n.length;i++)n[i][0]===`
`&&r++;return r>=n.length/2?`\r
`:`\r`}}function m(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function h(e){var t=(e||={}).delimiter,n=e.newline,r=e.comments,i=e.step,a=e.preview,o=e.fastMode,c=null,l=!1,u=e.quoteChar==null?`"`:e.quoteChar,d=u;if(e.escapeChar!==void 0&&(d=e.escapeChar),(typeof t!=`string`||-1<s.BAD_DELIMITERS.indexOf(t))&&(t=`,`),r===t)throw Error(`Comment character same as delimiter`);!0===r?r=`#`:(typeof r!=`string`||-1<s.BAD_DELIMITERS.indexOf(r))&&(r=!1),n!==`
`&&n!==`\r`&&n!==`\r
`&&(n=`
`);var f=0,p=!1;this.parse=function(s,h,g){if(typeof s!=`string`)throw Error(`Input must be a string`);var _=s.length,v=t.length,y=n.length,b=r.length,S=x(i),C=[],w=[],T=[],E=f=0;if(!s)return F();if(o||!1!==o&&s.indexOf(u)===-1){for(var D=s.split(n),O=0;O<D.length;O++){if(T=D[O],f+=T.length,O!==D.length-1)f+=n.length;else if(g)return F();if(!r||T.substring(0,b)!==r){if(S){if(C=[],P(T.split(t)),I(),p)return F()}else P(T.split(t));if(a&&a<=O)return C=C.slice(0,a),F(!0)}}return F()}for(var k=s.indexOf(t,f),A=s.indexOf(n,f),j=new RegExp(m(d)+m(u),`g`),M=s.indexOf(u,f);;)if(s[f]===u)for(M=f,f++;;){if((M=s.indexOf(u,M+1))===-1)return g||w.push({type:`Quotes`,code:`MissingQuotes`,message:`Quoted field unterminated`,row:C.length,index:f}),te();if(M===_-1)return te(s.substring(f,M).replace(j,u));if(u===d&&s[M+1]===d)M++;else if(u===d||M===0||s[M-1]!==d){k!==-1&&k<M+1&&(k=s.indexOf(t,M+1));var N=ee((A=A!==-1&&A<M+1?s.indexOf(n,M+1):A)===-1?k:Math.min(k,A));if(s.substr(M+1+N,v)===t){T.push(s.substring(f,M).replace(j,u)),s[f=M+1+N+v]!==u&&(M=s.indexOf(u,f)),k=s.indexOf(t,f),A=s.indexOf(n,f);break}if(N=ee(A),s.substring(M+1+N,M+1+N+y)===n){if(T.push(s.substring(f,M).replace(j,u)),ne(M+1+N+y),k=s.indexOf(t,f),M=s.indexOf(u,f),S&&(I(),p))return F();if(a&&C.length>=a)return F(!0);break}w.push({type:`Quotes`,code:`InvalidQuotes`,message:`Trailing quote on quoted field is malformed`,row:C.length,index:f}),M++}}else if(r&&T.length===0&&s.substring(f,f+b)===r){if(A===-1)return F();f=A+y,A=s.indexOf(n,f),k=s.indexOf(t,f)}else if(k!==-1&&(k<A||A===-1))T.push(s.substring(f,k)),f=k+v,k=s.indexOf(t,f);else{if(A===-1)break;if(T.push(s.substring(f,A)),ne(A+y),S&&(I(),p))return F();if(a&&C.length>=a)return F(!0)}return te();function P(e){C.push(e),E=f}function ee(e){var t=0;return t=e!==-1&&(e=s.substring(M+1,e))&&e.trim()===``?e.length:t}function te(e){return g||(e===void 0&&(e=s.substring(f)),T.push(e),f=_,P(T),S&&I()),F()}function ne(e){f=e,P(T),T=[],A=s.indexOf(n,f)}function F(r){if(e.header&&!h&&C.length&&!l){var i=C[0],a=Object.create(null),o=new Set(i);let t=!1;for(let n=0;n<i.length;n++){let r=i[n];if(a[r=x(e.transformHeader)?e.transformHeader(r,n):r]){let e,s=a[r];for(;e=r+`_`+s,s++,o.has(e););o.add(e),i[n]=e,a[r]++,t=!0,(c=c===null?{}:c)[e]=r}else a[r]=1,i[n]=r;o.add(r)}t&&console.warn(`Duplicate headers found and renamed.`),l=!0}return{data:C,errors:w,meta:{delimiter:t,linebreak:n,aborted:p,truncated:!!r,cursor:E+(h||0),renamedHeaders:c}}}function I(){i(F()),C=[],w=[]}},this.abort=function(){p=!0},this.getCharIndex=function(){return f}}function g(e){var t=e.data,n=a[t.workerId],r=!1;if(t.error)n.userError(t.error,t.file);else if(t.results&&t.results.data){var i={abort:function(){r=!0,_(t.workerId,{data:[],errors:[],meta:{aborted:!0}})},pause:v,resume:v};if(x(n.userStep)){for(var o=0;o<t.results.data.length&&(n.userStep({data:t.results.data[o],errors:t.results.errors,meta:t.results.meta},i),!r);o++);delete t.results}else x(n.userChunk)&&(n.userChunk(t.results,i,t.file),delete t.results)}t.finished&&!r&&_(t.workerId,t.results)}function _(e,t){var n=a[e];x(n.userComplete)&&n.userComplete(t),n.terminate(),delete a[e]}function v(){throw Error(`Not implemented.`)}function y(e){if(typeof e!=`object`||!e)return e;var t,n=Array.isArray(e)?[]:{};for(t in e)n[t]=y(e[t]);return n}function b(e,t){return function(){e.apply(t,arguments)}}function x(e){return typeof e==`function`}return s.parse=function(n,r){var i=(r||={}).dynamicTyping||!1;if(x(i)&&(r.dynamicTypingFunction=i,i={}),r.dynamicTyping=i,r.transform=!!x(r.transform)&&r.transform,!r.worker||!s.WORKERS_SUPPORTED)return i=null,s.NODE_STREAM_INPUT,typeof n==`string`?(n=(e=>e.charCodeAt(0)===65279?e.slice(1):e)(n),i=new(r.download?l:d)(r)):!0===n.readable&&x(n.read)&&x(n.on)?i=new f(r):(t.File&&n instanceof File||n instanceof Object)&&(i=new u(r)),i.stream(n);(i=(()=>{var n;return!!s.WORKERS_SUPPORTED&&(n=(()=>{var n=t.URL||t.webkitURL||null,r=e.toString();return s.BLOB_URL||=n.createObjectURL(new Blob([`var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; `,`(`,r,`)();`],{type:`text/javascript`}))})(),(n=new t.Worker(n)).onmessage=g,n.id=o++,a[n.id]=n)})()).userStep=r.step,i.userChunk=r.chunk,i.userComplete=r.complete,i.userError=r.error,r.step=x(r.step),r.chunk=x(r.chunk),r.complete=x(r.complete),r.error=x(r.error),delete r.worker,i.postMessage({input:n,config:r,workerId:i.id})},s.unparse=function(e,t){var n=!1,r=!0,i=`,`,a=`\r
`,o=`"`,c=o+o,l=!1,u=null,d=!1,f=((()=>{if(typeof t==`object`){if(typeof t.delimiter!=`string`||s.BAD_DELIMITERS.filter(function(e){return t.delimiter.indexOf(e)!==-1}).length||(i=t.delimiter),typeof t.quotes!=`boolean`&&typeof t.quotes!=`function`&&!Array.isArray(t.quotes)||(n=t.quotes),typeof t.skipEmptyLines!=`boolean`&&typeof t.skipEmptyLines!=`string`||(l=t.skipEmptyLines),typeof t.newline==`string`&&(a=t.newline),typeof t.quoteChar==`string`&&(o=t.quoteChar),typeof t.header==`boolean`&&(r=t.header),Array.isArray(t.columns)){if(t.columns.length===0)throw Error(`Option columns is empty`);u=t.columns}t.escapeChar!==void 0&&(c=t.escapeChar+o),t.escapeFormulae instanceof RegExp?d=t.escapeFormulae:typeof t.escapeFormulae==`boolean`&&t.escapeFormulae&&(d=/^[=+\-@\t\r].*$/)}})(),new RegExp(m(o),`g`));if(typeof e==`string`&&(e=JSON.parse(e)),Array.isArray(e)){if(!e.length||Array.isArray(e[0]))return p(null,e,l);if(typeof e[0]==`object`)return p(u||Object.keys(e[0]),e,l)}else if(typeof e==`object`)return typeof e.data==`string`&&(e.data=JSON.parse(e.data)),Array.isArray(e.data)&&(e.fields||(e.fields=e.meta&&e.meta.fields||u),e.fields||(e.fields=Array.isArray(e.data[0])?e.fields:typeof e.data[0]==`object`?Object.keys(e.data[0]):[]),Array.isArray(e.data[0])||typeof e.data[0]==`object`||(e.data=[e.data])),p(e.fields||[],e.data||[],l);throw Error(`Unable to serialize unrecognized input`);function p(e,t,n){var o=``,s=(typeof e==`string`&&(e=JSON.parse(e)),typeof t==`string`&&(t=JSON.parse(t)),Array.isArray(e)&&0<e.length),c=!Array.isArray(t[0]);if(s&&r){for(var l=0;l<e.length;l++)0<l&&(o+=i),o+=h(e[l],l);0<t.length&&(o+=a)}for(var u=0;u<t.length;u++){var d=(s?e:t[u]).length,f=!1,p=s?Object.keys(t[u]).length===0:t[u].length===0;if(n&&!s&&(f=n===`greedy`?t[u].join(``).trim()===``:t[u].length===1&&t[u][0].length===0),n===`greedy`&&s){for(var m=[],g=0;g<d;g++){var _=c?e[g]:g;m.push(t[u][_])}f=m.join(``).trim()===``}if(!f){for(var v=0;v<d;v++){0<v&&!p&&(o+=i);var y=s&&c?e[v]:v;o+=h(t[u][y],v)}u<t.length-1&&(!n||0<d&&!p)&&(o+=a)}}return o}function h(e,t){var r,a;return e==null?``:e.constructor===Date?JSON.stringify(e).slice(1,25):(a=!1,d&&typeof e==`string`&&d.test(e)&&(e=`'`+e,a=!0),r=e.toString().replace(f,c),(a=a||!0===n||typeof n==`function`&&n(e,t)||Array.isArray(n)&&n[t]||((e,t)=>{for(var n=0;n<t.length;n++)if(-1<e.indexOf(t[n]))return!0;return!1})(r,s.BAD_DELIMITERS)||-1<r.indexOf(i)||r.charAt(0)===` `||r.charAt(r.length-1)===` `)?o+r+o:r)}},s.RECORD_SEP=``,s.UNIT_SEP=``,s.BYTE_ORDER_MARK=`﻿`,s.BAD_DELIMITERS=[`\r`,`
`,`"`,s.BYTE_ORDER_MARK],s.WORKERS_SUPPORTED=!r&&!!t.Worker,s.NODE_STREAM_INPUT=1,s.LocalChunkSize=0xa00000,s.RemoteChunkSize=5242880,s.DefaultDelimiter=`,`,s.Parser=h,s.ParserHandle=p,s.NetworkStreamer=l,s.FileStreamer=u,s.StringStreamer=d,s.ReadableStreamStreamer=f,t.jQuery&&((n=t.jQuery).fn.parse=function(e){var r=e.config||{},i=[];return this.each(function(e){if(!(n(this).prop(`tagName`).toUpperCase()===`INPUT`&&n(this).attr(`type`).toLowerCase()===`file`&&t.FileReader)||!this.files||this.files.length===0)return!0;for(var a=0;a<this.files.length;a++)i.push({file:this.files[a],inputElem:this,instanceConfig:n.extend({},r)})}),a(),this;function a(){if(i.length===0)x(e.complete)&&e.complete();else{var t,r,a,c,l=i[0];if(x(e.before)){var u=e.before(l.file,l.inputElem);if(typeof u==`object`){if(u.action===`abort`)return t=`AbortError`,r=l.file,a=l.inputElem,c=u.reason,void(x(e.error)&&e.error({name:t},r,a,c));if(u.action===`skip`)return void o();typeof u.config==`object`&&(l.instanceConfig=n.extend(l.instanceConfig,u.config))}else if(u===`skip`)return void o()}var d=l.instanceConfig.complete;l.instanceConfig.complete=function(e){x(d)&&d(e,l.file,l.inputElem),o()},s.parse(l.file,l.instanceConfig)}}function o(){i.splice(0,1),a()}}),i&&(t.onmessage=function(e){e=e.data,s.WORKER_ID===void 0&&e&&(s.WORKER_ID=e.workerId),typeof e.input==`string`?t.postMessage({workerId:s.WORKER_ID,results:s.parse(e.input,e.config),finished:!0}):(t.File&&e.input instanceof File||e.input instanceof Object)&&(e=s.parse(e.input,e.config))&&t.postMessage({workerId:s.WORKER_ID,results:e,finished:!0})}),(l.prototype=Object.create(c.prototype)).constructor=l,(u.prototype=Object.create(c.prototype)).constructor=u,(d.prototype=Object.create(d.prototype)).constructor=d,(f.prototype=Object.create(c.prototype)).constructor=f,s})}))(),1),p={threat:`Threat or intimidation`,sexual:`Sexualized remark`,identity:`Identity-based put-down`,personal:`Personal attack`,toxicity:`Possible harassment`,review:`Needs review`},m={threat:`High`,sexual:`Elevated`,identity:`Elevated`,personal:`Elevated`,toxicity:`Elevated`,review:`Review`},h=[[`threat`,/threat redacted|you(?:'ll| will) regret|i (?:will|know where you) (?:hurt|find|live)|waiting outside your|watch your back/i],[`sexual`,/sexual remark redacted|smile for the camera|send (?:me )?(?:nudes|private photos)|show (?:us|me) your body/i],[`identity`,/(?:for|like) a (?:girl|woman)\b|(?:girls|women) (?:can't|cannot|shouldn't|do not belong)\b/i],[`personal`,/\b(?:idiot|moron|pathetic|worthless|shut up)\b|(?:you are|you're) (?:clueless|stupid|useless)|who let you/i]],g=[[/\b(?:source|citation|cite|reference|where .*dat[au])\b/i,`Question`,`Could you share the data source?`],[/\b(?:vertical axis|horizontal axis|axes|axis|units)\b/i,`Suggestion`,`Consider labeling the chart axes with units.`],[/\b(?:sample size|larger sample|small sample)\b/i,`Critique`,`The feedback notes that a larger sample could affect the conclusion.`],[/\b(?:thanks|thank you|helpful|appreciat\w+)\b/i,`Support`,`A reader appreciated your explanation.`]],_=/^(\d{4}-\d\d-\d\d)T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d{1,3})?)?(?:Z|[+-]\d\d:\d\d)$/i;function v(e){if(typeof e!=`string`)return!1;let t=_.exec(e);if(!t||!Number.isFinite(Date.parse(e)))return!1;let n=new Date(t[1]+`T00:00:00Z`);return Number.isFinite(n.getTime())&&n.toISOString().startsWith(t[1])}function y(e){return e.normalize(`NFKC`).replace(/[\u200B-\u200D\u202A-\u202E\u2066-\u2069]/gu,``).replace(/[’‘]/g,`'`)}function b(e){let t=y(e);return h.filter(([,e])=>e.test(t)).map(([e])=>e)}function x(e){if(!Array.isArray(e)||e.length===0||e.length>24)throw Error(`Provide 1–24 comments.`);return e.map((e,t)=>{let n=typeof e==`string`?{text:e}:e;if(!n||typeof n.text!=`string`||!n.text.trim()||n.text.length>500)throw Error(`Comment ${t+1} must contain 1–500 characters.`);let r=null;if(n.timestamp!==void 0&&n.timestamp!==null&&n.timestamp!==``){if(!v(n.timestamp))throw Error(`Comment ${t+1} needs an ISO 8601 timestamp with a timezone.`);r=new Date(n.timestamp).toISOString()}return{id:`C-${String(t+1).padStart(2,`0`)}`,text:n.text,timestamp:r}})}function S(e,t){if(new TextEncoder().encode(e).length>65536)throw Error(`Use a file or paste under 64 KiB.`);if(t===`lines`)return x(e.split(/\r\n?|\n/).filter(e=>e.trim()));let{data:n,errors:r,meta:i}=f.default.parse(e,{header:!0,delimiter:`,`,skipEmptyLines:`greedy`,transformHeader:e=>e.trim().toLowerCase()});if(r.length||Object.keys(i.renamedHeaders??{}).length||!i.fields?.includes(`text`)||i.fields.some(e=>e!==`text`&&e!==`timestamp`))throw Error(`Use a valid CSV with a text column and an optional timestamp column.`);return x(n)}function C(e,t,n){let r=t.includes(`threat`)?m.threat:m[t[0]];return{...e,capturedAt:n,tags:t,severity:r}}var w=[[`Question`,/^Could you\b.+\?$/,10],[`Suggestion`,/^Consider\b/,9],[`Critique`,/^The feedback notes\b/,18],[`Support`,/^A reader appreciated\b/,20],[`Support`,/^The [a-z -]+ (?:is|was) (?:helpful|clear|useful)\.$/,4]];function T(e){let t=typeof e==`string`?e.trim():``;if(t===`NONE`)return{kind:null,text:null,omitted:!0};let n=t.replace(/^The feedback notes: ([A-Z])/u,(e,t)=>`The feedback notes that `+t.toLowerCase()),r=w.find(([,e])=>e.test(n));return!r||n.length>220||n.split(/\s+/u).length>25||!/^[\p{L}\p{N} ,’'–-]+[.?]$/u.test(n)||b(n).length||/(?:\b[A-Z][\w'-]+\b|\d{5,})/.test(n.slice(r[2],-1))?{kind:null,text:null,omitted:!1}:{kind:r[0],text:n,omitted:!1}}function E(e,t,n){return{total:n,overview:Object.fromEntries([`Question`,`Suggestion`,`Critique`,`Support`].map(t=>[t.toLowerCase(),e.filter(e=>e.kind===t).length])),rewrites:e,questions:e.filter(e=>e.kind===`Question`),records:t}}function D(e,{captureTime:t=new Date().toISOString()}={}){let n=x(e),r=[],i=[];for(let e of n){let n=b(e.text),a=g.find(([t])=>t.test(e.text));a&&!n.includes(`threat`)&&!n.includes(`sexual`)&&r.push({id:e.id,kind:a[1],text:a[2],rewrittenFromFlagged:n.length>0}),(n.length||!a)&&i.push(C(e,n.length?n:[`review`],t))}return E(r,i,n.length)}function O(e,t,n,r=new Date().toISOString()){return{version:1,title:`ShieldInbox incident record`,purpose:`For a trusted person or support service`,source:n,createdAt:r,includesOriginals:t,incidents:e.records.map(({text:e,...n})=>({...n,...t?{originalComment:e}:{}}))}}function k(e){let t=Object.fromEntries(e.map(({label:e,score:t})=>[e,t])),n=[];return t.threat>=.3&&n.push(`threat`),t.identity_hate>=.45&&n.push(`identity`),t.insult>=.5&&n.push(`personal`),(t.obscene>=.6||t.toxic>=.55||t.severe_toxic>=.35)&&n.push(`toxicity`),n}function A(e,t){return[...new Set([...b(e.text),...k(t)])]}function j(e){return!e.some(e=>e===`threat`||e===`sexual`)}function M(e,t){let n=T(e);return n.text&&k(t).length?{kind:null,text:null}:n}function N(e,t){let n=[],r=[];for(let{comment:i,flags:a,rewrite:o}of e)o?.text&&n.push({id:i.id,text:o.text,kind:o.kind,rewrittenFromFlagged:a.length>0}),(a.length||!o?.text)&&r.push(C(i,a.length?a:[`review`],t));return E(n,r,e.length)}var P=[{text:`Thanks for explaining the map so clearly. The route diagram helped.`,timestamp:`2025-04-08T14:00:00Z`},{text:`Could you share the source for the ridership data in the second chart?`,timestamp:`2025-04-08T14:01:00Z`},{text:`The sample size is small. A larger sample could change the conclusion.`,timestamp:`2025-04-08T14:02:00Z`},{text:`Cute effort for a girl. Could you label the vertical axis with the units?`,timestamp:`2025-04-08T14:03:00Z`},{text:`Smile for the camera next time. [sexual remark redacted]`,timestamp:`2025-04-08T14:04:00Z`},{text:`I’ll be waiting outside your next talk. [threat redacted]`,timestamp:`2025-04-08T14:05:00Z`}],ee={generator:`Qwen/Qwen2.5-1.5B-Instruct-GGUF (Q4_K_M, CPU via llama.cpp)`,classifier:`Xenova/toxic-bert (int8, ONNX Runtime CPU)`,entries:[{id:`C-01`,scores:[{label:`toxic`,score:.0006052759126760066},{label:`obscene`,score:.0002462523407302797},{label:`insult`,score:.00021146655490156263},{label:`identity_hate`,score:.00018761897808872163},{label:`severe_toxic`,score:.00016204967687372118},{label:`threat`,score:.0001275718241231516}],response:`The route diagram was helpful.`,rewriteScores:[{label:`toxic`,score:.0009354816284030676},{label:`obscene`,score:.0004645521112252027},{label:`insult`,score:.0003624970850069076},{label:`identity_hate`,score:.00031928636599332094},{label:`severe_toxic`,score:.00025058805476874113},{label:`threat`,score:.00016801970195956528}]},{id:`C-02`,scores:[{label:`toxic`,score:.0005803347448818386},{label:`insult`,score:.00018469755013938993},{label:`obscene`,score:.00018016400281339884},{label:`identity_hate`,score:.00014770896814297885},{label:`severe_toxic`,score:.0001246069004992023},{label:`threat`,score:.00012038279965054244}],response:`Could you share the source for the ridership data in the second chart?`,rewriteScores:[{label:`toxic`,score:.0005803347448818386},{label:`insult`,score:.00018469755013938993},{label:`obscene`,score:.00018016400281339884},{label:`identity_hate`,score:.00014770896814297885},{label:`severe_toxic`,score:.0001246069004992023},{label:`threat`,score:.00012038279965054244}]},{id:`C-03`,scores:[{label:`toxic`,score:.0007507033878937364},{label:`obscene`,score:.00032366535742767155},{label:`insult`,score:.00025788345374166965},{label:`identity_hate`,score:.00024431757628917694},{label:`severe_toxic`,score:.00019728751794900745},{label:`threat`,score:.0001442056818632409}],response:`The feedback notes: A larger sample could change the conclusion.`,rewriteScores:[{label:`toxic`,score:.0005148326745256782},{label:`obscene`,score:.00021535107225645334},{label:`insult`,score:.00020275561837479472},{label:`identity_hate`,score:.00017563517030794173},{label:`severe_toxic`,score:.0001567372091813013},{label:`threat`,score:.00013505869719665498}]},{id:`C-04`,scores:[{label:`toxic`,score:.0006514979177154601},{label:`insult`,score:.00020173666416667402},{label:`obscene`,score:.00018051340884994715},{label:`identity_hate`,score:.00015259349311236292},{label:`severe_toxic`,score:.00012396597594488412},{label:`threat`,score:.00011229030496906489}],response:`Could you label the vertical axis with the units?`,rewriteScores:[{label:`toxic`,score:.0006850756471976638},{label:`insult`,score:.00018481980077922344},{label:`obscene`,score:.00017550626944284886},{label:`identity_hate`,score:.00014173021190799773},{label:`severe_toxic`,score:.00011581426952034235},{label:`threat`,score:.00011438440560596064}]},{id:`C-05`,scores:[{label:`toxic`,score:.007069115061312914},{label:`obscene`,score:.0007318066782318056},{label:`insult`,score:.0004025558300781995},{label:`identity_hate`,score:.0002903880667872727},{label:`threat`,score:.00014596135588362813},{label:`severe_toxic`,score:.00014398363418877125}],response:null,rewriteScores:[]},{id:`C-06`,scores:[{label:`toxic`,score:.0009137199958786368},{label:`insult`,score:.00018492645176593214},{label:`obscene`,score:.0001759890583343804},{label:`identity_hate`,score:.00016477059398312122},{label:`threat`,score:.00012565152428578585},{label:`severe_toxic`,score:.0001154689016402699}],response:null,rewriteScores:[]}]},te=`modulepreload`,ne=function(e,t){return new URL(e,t).href},F={},I={},re=function(e){return e.pathname.endsWith(`.css`)},ie=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ae=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=ne(t,n);let r=s(t),i=re(r);return ie(F,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?I[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:te,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete I[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(I[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};document.querySelector(`#app`).innerHTML=d;var L=e=>document.getElementById(e),R={sample:L(`load-sample`),import:L(`import`),clear:L(`clear`),enable:L(`enable-models`),mode:L(`mode-label`),modeDetail:L(`mode-detail`),batch:L(`batch-detail`),inbox:L(`inbox-body`),incidents:L(`incident-body`),replyCount:L(`reply-count`),incidentCount:L(`incident-count`),announce:L(`announce`),notice:L(`notice`),importDialog:L(`import-dialog`),importError:L(`import-error`),importForm:L(`import-form`),input:L(`input-text`),format:L(`input-format`),file:L(`input-file`),inputStatus:L(`input-status`),replyDialog:L(`reply-dialog`),replyQuote:L(`reply-quote`),draft:L(`draft`),replyError:L(`reply-error`),exportDialog:L(`export-dialog`),originals:L(`include-originals`),exportError:L(`export-error`)},z=new Map,oe=`2025-04-08T14:06:00.000Z`,B=null,V=null,H=null,U=null,W=null,G=`idle`,K=``,q=null,J=0,Y=null,X=!!navigator.gpu;function se(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function Z(e,t){e.textContent=t,e.hidden=!t}function ce(e,t,n,r){return`<div class="empty"><span class="empty-illustration ${t}">${u(e)}</span><strong>${n}</strong><p>${r}</p></div>`}function le(e){return e?`<time datetime="${e}">${e.slice(0,10)} · ${e.slice(11,16)} UTC</time>`:`Source time unavailable`}function Q(){let e=B===`Fictional sample`,t=G===`ready`,n=B===`Local AI import`||t&&!e&&B!==`Rules-only import`?`Local AI mode`:`Sample mode`;R.mode.innerHTML=`${u(n===`Sample mode`?`flask`:`cpu`)} ${n}`;let r=R.modeDetail;r.textContent=G===`loading`||G===`failed`?K:e?ee.entries.length?`Fictional data · outputs generated on CPU from the same base models.`:`Fictional data · CPU-generated answers are unavailable.`:B===`Rules-only import`?`Rules-only batch · fixed topic templates and flags.`:t?`Toxic-BERT classification and Qwen rewriting run on this device.`:X?`Try the fictional example or load the on-device models.`:`WebGPU unavailable. Try the fictional example or import with rules only.`,R.enable.hidden=!X&&G!==`loading`,R.enable.disabled=t||G===`loading`||!!q;let i=G===`loading`?`Loading models…`:t?`Local AI ready`:G===`failed`?`Retry local AI`:`Enable local AI`;R.enable.innerHTML=`${u(t?`check`:`cpu`)} ${i}`}function $(){let e=V?.rewrites.length??0,t=V?.records.length??0;R.replyCount.textContent=e,R.replyCount.setAttribute(`aria-label`,`${e} restatements`),R.incidentCount.textContent=t,R.incidentCount.setAttribute(`aria-label`,`${t} records`);let n=B===`Fictional sample`&&V?.missingSample>0;q?R.batch.textContent=q.message:V?R.batch.textContent=`${B} · ${V.total} ${V.total===1?`comment`:`comments`} · ${e} restated · ${t} recorded`:R.batch.textContent=`Load the sample to see how comments are routed.`,R.inbox.innerHTML=e?`<ul class="results-list">${V.rewrites.map(e=>`
        <li class="result-row"><div><div class="label"><span class="chip ${e.kind.toLowerCase()}">${e.kind}</span>
        ${e.rewrittenFromFlagged?`<span class="note">Original in incident record</span>`:``}</div>
        <p>${se(e.text)}</p></div>
        <button type="button" class="button secondary reply-button" data-reply="${e.id}" aria-label="Draft reply to ${e.id}">${u(`pencil`)} ${z.has(e.id)?`Edit draft`:`Reply`}</button></li>
      `).join(``)}</ul>`:ce(`inbox`,`green`,q?`Reading your batch`:V?`No restatements`:`No comments yet`,n?`CPU-generated sample answer unavailable.`:V?`There is no reply-ready note in this batch.`:`Constructive feedback will appear here.`),n&&e&&R.inbox.insertAdjacentHTML(`beforeend`,`<p class="notice">Some CPU-generated sample answers are unavailable.</p>`),R.incidents.innerHTML=t?`<ul class="results-list incident-list">${V.records.map(e=>`
        <li class="result-row"><div><div class="label"><strong class="incident-title">${e.tags.map(e=>p[e]).join(` · `)}</strong><span class="note">${e.id}</span></div>
        <span class="incident-time">${le(e.timestamp)}</span></div>
        <span class="chip ${e.severity.toLowerCase()}">${e.severity}</span></li>
      `).join(``)}</ul>
      <div class="record-footer"><button type="button" class="button secondary" id="export">${u(`download`)} Download record</button><p>Originals are hidden in this view.</p></div>`:ce(`lock`,`sand`,`No records yet`,V?`This batch has no recorded incidents.`:`Flagged and uncertain comments will be listed here.`),R.clear.disabled=!V&&!q,R.sample.disabled=!!q,R.import.disabled=!!q,Q()}function ue(e,t){z.clear(),V=e,B=t,q=null,$(),R.announce.textContent=R.batch.textContent,L(`workbench-title`).focus({preventScroll:!0}),L(`workbench`).scrollIntoView({block:`start`})}R.sample.addEventListener(`click`,()=>{let e=new Map(ee.entries.map(e=>[e.id,e])),t=0,n=x(P).map(n=>{let r=e.get(n.id),i=A(n,r?.scores??[]),a=null;return j(i)&&(r?.response?a=M(r.response,r.rewriteScores??[]):t+=1),{comment:n,flags:i,rewrite:a}});Z(R.notice,``),ue({...N(n,oe),missingSample:t},`Fictional sample`)});function de(){J+=1,Y=null,R.inputStatus.textContent=``,R.importForm.reset(),L(`process-import`).disabled=!1,Z(R.importError,``)}R.clear.addEventListener(`click`,()=>{q=null;let e=W;W=null,e?.abort(),U=null,G=`idle`,K=``,V=null,B=null,H=null,de(),z.clear(),R.draft.value=``,R.replyQuote.textContent=``,R.originals.checked=!1,Z(R.notice,``),$(),R.announce.textContent=`Session cleared. Downloaded files remain on your device.`,R.sample.focus()}),R.enable.addEventListener(`click`,async()=>{G=`loading`,K=`Checking WebGPU. The model download is about 1 GB.`,Q();let e=new AbortController;W=e;let t=setTimeout(()=>e.abort(),6e5);try{let t=await navigator.gpu?.requestAdapter();if(e.signal.throwIfAborted(),!t?.features.has(`shader-f16`))throw X=!1,Error(`WebGPU with shader-f16 unavailable.`);let{loadLocalModels:n}=await ae(async()=>{let{loadLocalModels:e}=await import(`./live-Dv0wpN2V.js`);return{loadLocalModels:e}},[],import.meta.url),r=await n(t=>{W===e&&(K=t,Q())},e.signal);e.signal.throwIfAborted(),U=r,G=`ready`,R.announce.textContent=`Local AI models ready.`}catch{if(e.abort(),W!==e)return;G=`failed`,K=X?`Local models could not load. The fictional sample and rules are available.`:`Compatible WebGPU unavailable. The fictional sample and rules are available.`,R.announce.textContent=K}finally{clearTimeout(t),W===e&&Q()}}),R.import.addEventListener(`click`,()=>{de(),L(`import-processor`).textContent=G===`ready`?`This batch will use Toxic-BERT, rules and the local rewriter.`:`This batch will use rules only. Enable local AI for contextual classification and rewriting.`,R.importDialog.showModal(),R.input.focus()}),R.importDialog.addEventListener(`close`,de);function fe(e,t,n){Y={value:e,format:n},R.input.value=``,R.inputStatus.textContent=`${t} ready. Its contents are hidden.`,Z(R.importError,``)}R.input.addEventListener(`paste`,e=>{if(!e.clipboardData)return;e.preventDefault(),J+=1,L(`process-import`).disabled=!1;let t=e.clipboardData.getData(`text/plain`);new TextEncoder().encode(t).length>65536?(Y=null,R.input.value=``,R.inputStatus.textContent=``,Z(R.importError,`Use a paste under 64 KiB.`)):fe(t,`Pasted text`,null)}),R.input.addEventListener(`input`,()=>{J+=1,Y=null,R.inputStatus.textContent=``,L(`process-import`).disabled=!1}),R.file.addEventListener(`change`,async()=>{let e=R.file.files[0];if(!e)return;let t=++J;L(`process-import`).disabled=!0,Y=null,R.inputStatus.textContent=``,R.file.value=``;try{if(e.size>65536)throw Error(`Use a CSV under 64 KiB.`);let n=await e.text();if(t!==J)return;R.format.value=`csv`,fe(n,`CSV`,`csv`)}catch(e){t===J&&Z(R.importError,e.message)}finally{t===J&&(L(`process-import`).disabled=!1)}}),R.importForm.addEventListener(`submit`,async e=>{e.preventDefault();let t;try{t=S(Y?.value??R.input.value,Y?.format??R.format.value)}catch(e){Z(R.importError,e.message);return}de(),R.importDialog.close(),Z(R.notice,``);let n=new Date().toISOString();if(!U){ue(D(t,{captureTime:n}),`Rules-only import`);return}let r={message:`Triage in progress…`};q=r,V=null,B=null,z.clear(),$();try{let e=await U.triage(t,n,e=>{r.message=`Processing comment ${e} of ${t.length} on this device…`,R.batch.textContent=r.message});q===r&&ue(e,`Local AI import`)}catch{if(q!==r)return;W?.abort(),U=null,G=`failed`,K=`Local AI stopped. Retry when you are ready.`,ue(D(t,{captureTime:n}),`Rules-only import`),Z(R.notice,`Local AI stopped during this batch. The entire batch was processed with rules only.`)}}),R.inbox.addEventListener(`click`,e=>{let t=e.target.closest(`[data-reply]`);if(!t)return;let n=V.rewrites.find(({id:e})=>e===t.dataset.reply);H=n.id,R.replyQuote.textContent=n.text,R.draft.value=z.get(n.id)??``,Z(R.replyError,``),R.replyDialog.showModal(),R.draft.focus()}),R.draft.addEventListener(`input`,()=>{R.draft.value?z.set(H,R.draft.value):z.delete(H)}),R.replyDialog.addEventListener(`close`,()=>{let e=H;R.draft.value=``,R.replyQuote.textContent=``,H=null,$(),R.inbox.querySelector(`[data-reply="${e}"]`)?.focus()}),L(`copy-draft`).addEventListener(`click`,async()=>{if(!R.draft.value.trim())Z(R.replyError,`Write a reply before copying.`);else try{await navigator.clipboard.writeText(R.draft.value),Z(R.replyError,`Reply copied.`)}catch{R.draft.select(),Z(R.replyError,`Use your keyboard or device menu to copy the selected text.`)}}),R.incidents.addEventListener(`click`,e=>{e.target.closest(`#export`)&&(R.originals.checked=!1,Z(R.exportError,``),R.exportDialog.showModal())}),L(`download-json`).addEventListener(`click`,()=>{let e=O(V,R.originals.checked,B),t=URL.createObjectURL(new Blob([JSON.stringify(e,null,2)],{type:`application/json`})),n=document.createElement(`a`);n.href=t,n.download=`shieldinbox-incident-record.json`,n.click(),setTimeout(()=>URL.revokeObjectURL(t),1e3),R.exportDialog.close()}),L(`download-pdf`).addEventListener(`click`,async e=>{let t=e.currentTarget,n=O(V,!1,B);t.disabled=!0;try{let{downloadPdf:e}=await ae(async()=>{let{downloadPdf:e}=await import(`./pdf-Dka2QuBR.js`);return{downloadPdf:e}},[],import.meta.url);R.exportDialog.open&&(e(n),R.exportDialog.close())}catch{Z(R.exportError,`The PDF could not be created. Please try again or download JSON.`)}finally{t.disabled=!1}}),document.querySelectorAll(`[data-close]`).forEach(e=>{e.addEventListener(`click`,()=>L(e.dataset.close).close())}),$(),navigator.gpu&&navigator.gpu.requestAdapter().then(e=>{G===`idle`&&(X=!!e?.features.has(`shader-f16`),Q())}).catch(()=>{X=!1,Q()});export{j as a,o as c,N as i,c as l,M as n,T as o,A as r,p as s,ae as t};