// Compare wording independently of curriculum placement and option order.
export const normalizeWording = (value) =>
  String(value ?? "")
    .normalize("NFC")
    .trim()
    .replace(/\s+/gu, " ")
    .toLocaleLowerCase("vi");
export const wordingSignature = (q) =>
  JSON.stringify([
    normalizeWording(q.stem),
    (q.choices || []).map(normalizeWording).sort(),
  ]);
const words = (value) =>
  new Set(normalizeWording(value).split(/\s+/u).filter(Boolean));
function overlap(x, y) {
  if (!x.size && !y.size) return 1;
  let common = 0;
  for (const t of x) if (y.has(t)) common++;
  return (2 * common) / (x.size + y.size);
}
const choiceWords = (q) =>
  words((q.choices || []).map(normalizeWording).sort().join(" "));
// Inverted token index avoids re-normalizing the full bank for each visible/imported question.
export function createQuestionMatcher(bank) {
  const records = [],
    byWord = new Map(),
    exact = new Map();
  for (const q of bank) {
    const r = { q, stem: words(q.stem), choices: choiceWords(q) },
      sig = wordingSignature(q);
    records.push(r);
    if (!exact.has(sig)) exact.set(sig, []);
    exact.get(sig).push(r);
    for (const token of r.stem) {
      if (!byWord.has(token)) byWord.set(token, []);
      byWord.get(token).push(r);
    }
  }
  return function match(question, excludeId = null, threshold = 0.85) {
    const isOther = (r) => excludeId === null || r.q.id !== excludeId;
    const identical = exact.get(wordingSignature(question))?.find(isOther);
    if (identical)
      return { id: identical.q.id, score: 100, stem: identical.q.stem };
    const stem = words(question.stem),
      choices = choiceWords(question),
      candidates = new Set();
    if (!stem.size) {
      for (const r of records) if (!r.stem.size) candidates.add(r);
    } else {
      // Dice >= .75 implies the other stem shares at least .6 of our unique tokens.
      // At least one of the rarest n-ceil(.6*n)+1 must be present in a matching stem.
      const tokens = [...stem].sort(
        (a, b) => (byWord.get(a)?.length || 0) - (byWord.get(b)?.length || 0),
      );
      for (const token of tokens.slice(
        0,
        stem.size - Math.ceil(0.6 * stem.size) + 1,
      ))
        for (const r of byWord.get(token) || []) candidates.add(r);
    }
    let best = null;
    for (const r of candidates) {
      if (!isOther(r)) continue;
      const stemScore = overlap(stem, r.stem);
      if (stemScore < 0.75) continue;
      const score = 0.7 * stemScore + 0.3 * overlap(choices, r.choices);
      if (score >= threshold && (!best || score * 100 > best.raw)) {
        best = {
          id: r.q.id,
          score: Math.min(99, Math.round(score * 100)),
          stem: r.q.stem,
          raw: score * 100,
        };
      }
    }
    if (best) delete best.raw;
    return best;
  };
}
export function similarQuestion(
  question,
  bank,
  excludeId = null,
  threshold = 0.85,
) {
  return createQuestionMatcher(bank)(question, excludeId, threshold);
}
