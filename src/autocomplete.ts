export interface Suggestion {
  text: string;
  score: number;
}

export interface RankOptions {
  corpus: string[];
  recentHistory: string[];
}

/**
 * Ranks candidate completions against the user's recent history using the
 * new relevance heuristic. Called on every keystroke.
 *
 * Performance fix (issue #32): pre-compute corpus matches for each history
 * item once (O(recentHistory × corpus)), then reuse those Sets per candidate
 * via O(1) lookups instead of re-scanning the full corpus for every
 * (candidate, historyItem) pair.
 */
export function rankSuggestions(candidates: string[], options: RankOptions): Suggestion[] {
  const { corpus, recentHistory } = options;

  // Build per-history-item corpus Sets once, outside the candidates loop.
  const historyCorpusSets = recentHistory.map(
    (h) => new Set(corpus.filter((c) => c.includes(h)))
  );

  return candidates
    .map((candidate) => {
      // Filter corpus for this candidate once, then check against each
      // pre-built history Set with O(1) .has() lookups.
      const candidateCorpus = corpus.filter((c) => c.includes(candidate));
      let score = 0;
      for (const historySet of historyCorpusSets) {
        for (const corpusItem of candidateCorpus) {
          if (historySet.has(corpusItem)) {
            score += 1;
          }
        }
      }
      return { text: candidate, score };
    })
    .sort((a, b) => b.score - a.score);
}
