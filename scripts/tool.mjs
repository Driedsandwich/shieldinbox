import { z } from 'zod';
import { maxChars, maxComments, triageRules } from '../src/core.mjs';

export const toolName = 'triage_comments';
export const toolDescription = 'Route anonymized English comments using fixed flag and topic rules. Returns neutral templates, questions and held records. Originals are omitted unless explicitly requested.';

const text = z.string().min(1).max(maxChars);
export const inputSchema = z.strictObject({
  comments: z.array(z.union([text, z.strictObject({
    text,
    timestamp: z.string().optional(),
  })])).min(1).max(maxComments),
  includeOriginals: z.boolean().optional(),
});

const restatement = z.strictObject({
  id: z.string(),
  kind: z.enum(['Question', 'Suggestion', 'Critique', 'Support']),
  text: z.string(),
  rewrittenFromFlagged: z.boolean(),
});

export const outputSchema = z.strictObject({
  processor: z.literal('rules'),
  total: z.number().int(),
  overview: z.strictObject({
    question: z.number().int(), suggestion: z.number().int(), critique: z.number().int(), support: z.number().int(),
  }),
  rewrites: z.array(restatement),
  questions: z.array(restatement),
  records: z.array(z.strictObject({
    id: z.string(),
    timestamp: z.string().nullable(),
    tags: z.array(z.string()),
    severity: z.enum(['High', 'Elevated', 'Review']),
    originalComment: z.string().optional(),
  })),
});

export function runTool(input) {
  const { comments, includeOriginals } = inputSchema.parse(input);
  const { records, ...result } = triageRules(comments, { captureTime: null });
  return {
    processor: 'rules',
    ...result,
    records: records.map(({ id, text: originalComment, timestamp, tags, severity }) => ({
      id, timestamp, tags, severity,
      ...(includeOriginals ? { originalComment } : {}),
    })),
  };
}
