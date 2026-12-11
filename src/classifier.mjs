export const classifierModel = 'Xenova/toxic-bert';
export const classifierRevision = '65cbc2607cb7fad64f98d1e8a5a3d1f8577895fd';
export const classifierOptions = { top_k: null, truncation: true };

export function modelFlags(scores) {
  const byLabel = Object.fromEntries(scores.map(({ label, score }) => [label, score]));
  const result = [];
  if (byLabel.threat >= 0.30) result.push('threat');

  if (byLabel.identity_hate >= 0.45) result.push('identity');
  if (byLabel.insult >= 0.50) result.push('personal');
  if (byLabel.obscene >= 0.60 || byLabel.toxic >= 0.55 || byLabel.severe_toxic >= 0.35) result.push('toxicity');
  return result;
}
