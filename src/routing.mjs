import { makeResult, readRewrite, record, ruleFlags } from './core.mjs';
import { modelFlags } from './classifier.mjs';

export function prepareComment(comment, scores) {
  return [...new Set([...ruleFlags(comment.text), ...modelFlags(scores)])];
}

export function shouldRewrite(flags) {
  return !flags.some(flag => flag === 'threat' || flag === 'sexual');
}

export function assessRewrite(response, scores) {
  const rewrite = readRewrite(response);
  if (rewrite.text && modelFlags(scores).length) {
    return { kind: null, text: null, reason: 'rewrite-classifier' };
  }
  return rewrite;
}

export function routeResults(items, capturedAt) {
  const rewrites = [];
  const records = [];
  const reviewReasons = {};
  for (const { comment, flags, rewrite } of items) {
    if (rewrite?.text) rewrites.push({
      id: comment.id,
      text: rewrite.text,
      kind: rewrite.kind,
      rewrittenFromFlagged: flags.length > 0,
    });
    if (flags.length || !rewrite?.text) {
      records.push(record(comment, flags.length ? flags : ['review'], capturedAt));
      if (!flags.length) reviewReasons[comment.id] = rewrite?.reason ?? 'unavailable';
    }
  }
  return { ...makeResult(rewrites, records, items.length), reviewReasons };
}
