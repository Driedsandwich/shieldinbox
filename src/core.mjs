import Papa from 'papaparse';

export const maxComments = 24;
export const maxChars = 500;
export const maxImportBytes = 64 * 1024;

export const tags = {
  threat: 'Threat or intimidation',
  sexual: 'Sexualized remark',
  identity: 'Identity-based put-down',
  personal: 'Personal attack',
  toxicity: 'Possible harassment',
  review: 'Needs review',
};

const priorities = { threat: 'High', sexual: 'Elevated', identity: 'Elevated', personal: 'Elevated', toxicity: 'Elevated', review: 'Review' };
const patterns = [
  ['threat', /threat redacted|you(?:'ll| will) regret|i (?:will|know where you) (?:hurt|find|live)|waiting outside your|watch your back/i],
  ['sexual', /sexual remark redacted|smile for the camera|send (?:me )?(?:nudes|private photos)|show (?:us|me) your body/i],
  ['identity', /(?:for|like) a (?:girl|woman)\b|(?:girls|women) (?:can't|cannot|shouldn't|do not belong)\b/i],
  ['personal', /\b(?:idiot|moron|pathetic|worthless|shut up)\b|(?:you are|you're) (?:clueless|stupid|useless)|who let you/i],
];
const topics = [
  [/\b(?:source|citation|cite|reference|where .*dat[au])\b/i, 'Question', 'Could you share the data source?'],
  [/\b(?:vertical axis|horizontal axis|axes|axis|units)\b/i, 'Suggestion', 'Consider labeling the chart axes with units.'],
  [/\b(?:sample size|larger sample|small sample)\b/i, 'Critique', 'The feedback notes that a larger sample could affect the conclusion.'],
  [/\b(?:thanks|thank you|helpful|appreciat\w+)\b/i, 'Support', 'A reader appreciated your explanation.'],
];

const timestampPattern = /^(\d{4}-\d\d-\d\d)T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.(\d{1,9}))?)?(?:Z|[+-]\d\d:?\d\d)$/i;

function utcTimestamp(value) {
  if (typeof value !== 'string') return null;
  const match = timestampPattern.exec(value);
  if (!match) return null;
  const date = new Date(match[1] + 'T00:00:00Z');
  if (!Number.isFinite(date.getTime()) || !date.toISOString().startsWith(match[1])) return null;

  // Date handles the offset but only stores milliseconds.
  const extra = match[2]?.slice(3) ?? '';
  const instant = new Date(value.replace(/(\.\d{3})\d+/, '$1').replace(/([+-]\d\d)(\d\d)$/, '$1:$2'));
  return Number.isFinite(instant.getTime()) ? instant.toISOString().replace('Z', extra + 'Z') : null;
}

function normalizeText(text) {
  return text.normalize('NFKC').replace(/[\u200B-\u200D\u202A-\u202E\u2066-\u2069]/gu, '').replace(/[’‘]/g, "'");
}

export function ruleFlags(text) {
  const normalized = normalizeText(text);
  return patterns.filter(([, pattern]) => pattern.test(normalized)).map(([key]) => key);
}

export function validateComments(comments) {
  if (!Array.isArray(comments) || comments.length === 0 || comments.length > maxComments) {
    throw new Error(`Provide 1–${maxComments} comments.`);
  }
  return comments.map((item, index) => {
    const comment = typeof item === 'string' ? { text: item } : item;
    if (!comment || typeof comment.text !== 'string' || !comment.text.trim() || comment.text.length > maxChars) {
      throw new Error(`Comment ${index + 1} must contain 1–${maxChars} characters.`);
    }
    let timestamp = null;
    if (comment.timestamp !== undefined && comment.timestamp !== null && comment.timestamp !== '') {
      timestamp = utcTimestamp(comment.timestamp);
      if (!timestamp) {
        throw new Error(`Comment ${index + 1} needs an ISO 8601 timestamp with a timezone.`);
      }
    }
    return { id: `C-${String(index + 1).padStart(2, '0')}`, text: comment.text, timestamp };
  });
}

export function parseImport(text, format) {
  if (new TextEncoder().encode(text).length > maxImportBytes) throw new Error('Use a file or paste under 64 KiB.');
  if (format === 'lines') return validateComments(text.split(/\r\n?|\n/).filter(line => line.trim()));
  const { data, errors, meta } = Papa.parse(text, { header: true, delimiter: ',', skipEmptyLines: 'greedy', transformHeader: value => value.trim().toLowerCase() });
  if (errors.length || Object.keys(meta.renamedHeaders ?? {}).length || !meta.fields?.includes('text')
    || meta.fields.some(field => field !== 'text' && field !== 'timestamp')) {
    throw new Error('Use a valid CSV with a text column and an optional timestamp column.');
  }
  return validateComments(data);
}

export function record(comment, flags, capturedAt) {
  const severity = flags.includes('threat') ? priorities.threat : priorities[flags[0]];
  return { ...comment, capturedAt, tags: flags, severity };
}

const rewriteKinds = [
  ['Question', /^Could you\b.+\?$/, 10],
  ['Suggestion', /^Consider\b/, 9],
  ['Critique', /^The feedback notes\b/, 18],
  ['Support', /^A reader appreciated\b/, 20],
  ['Support', /^The [a-z -]+ (?:is|was) (?:helpful|clear|useful)\.$/, 4],
];

export function readRewrite(value) {
  const output = typeof value === 'string' ? value.trim() : '';
  if (!output) return { kind: null, text: null, omitted: false, reason: 'empty' };
  if (output === 'NONE') return { kind: null, text: null, omitted: true, reason: 'no-feedback' };
  const text = output.replace(/^The feedback notes: ([A-Z])/u,
    (_, first) => 'The feedback notes that ' + first.toLowerCase());
  const match = rewriteKinds.find(([, pattern]) => pattern.test(text));
  if (!match || text.length > 220 || text.split(/\s+/u).length > 25
    || !/^[\p{L}\p{N} ,’'–-]+[.?]$/u.test(text)) {
    return { kind: null, text: null, omitted: false, reason: 'format' };
  }
  if (ruleFlags(text).length) {
    return { kind: null, text: null, omitted: false, reason: 'rewrite-rules' };
  }
  if (/(?:\b[A-Z][\w'-]+\b|\d{5,})/.test(text.slice(match[2], -1))) {
    return { kind: null, text: null, omitted: false, reason: 'possible-identifier' };
  }
  return { kind: match[0], text, omitted: false };
}

export function makeResult(rewrites, records, total) {
  return {
    total,
    overview: Object.fromEntries(['Question', 'Suggestion', 'Critique', 'Support'].map(kind => [
      kind.toLowerCase(), rewrites.filter(item => item.kind === kind).length,
    ])),
    rewrites,
    questions: rewrites.filter(item => item.kind === 'Question'),
    records,
  };
}

export function triageRules(comments, { captureTime = new Date().toISOString() } = {}) {
  const validated = validateComments(comments);
  const rewrites = [];
  const records = [];
  for (const comment of validated) {
    const flags = ruleFlags(comment.text);
    const topic = topics.find(([pattern]) => pattern.test(comment.text));
    if (topic && !flags.includes('threat') && !flags.includes('sexual')) {
      rewrites.push({ id: comment.id, kind: topic[1], text: topic[2], rewrittenFromFlagged: flags.length > 0 });
    }
    if (flags.length || !topic) records.push(record(comment, flags.length ? flags : ['review'], captureTime));
  }
  return makeResult(rewrites, records, validated.length);
}

export function makeReport(result, includeOriginals, source, createdAt = new Date().toISOString()) {
  return {
    version: 1,
    title: 'ShieldInbox incident record',
    purpose: 'For a trusted person or support service',
    source,
    createdAt,
    includesOriginals: includeOriginals,
    incidents: result.records.map(({ text, ...metadata }) => ({
      ...metadata,
      ...(includeOriginals ? { originalComment: text } : {}),
    })),
  };
}
