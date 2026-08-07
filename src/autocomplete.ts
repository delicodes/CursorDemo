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
 * Performance fix (issue #11): the original implementation ran an
 * O(candidates × history × corpus) triple loop on every keystroke, causing
 * 2–3 s latency with large corpora.  We now pre-compute each corpus item's
 * history-match count once (O(history × corpus)) so the per-candidate work
 * is reduced to a single pass over the relevant corpus slice
 * (O(candidates × relevantCorpus)).
 */
export function rankSuggestions(candidates: string[], options: RankOptions): Suggestion[] {
  const { corpus, recentHistory } = options;

  // Pre-compute: for each corpus item, how many recentHistory entries it contains.
  // Only retain items that match at least one history entry (relevantCorpus).
  const relevantCorpus: Array<{ item: string; historyMatchCount: number }> = [];
  for (const corpusItem of corpus) {
    let historyMatchCount = 0;
    for (const historyEntry of recentHistory) {
      if (corpusItem.includes(historyEntry)) {
        historyMatchCount += 1;
      }
    }
    if (historyMatchCount > 0) {
      relevantCorpus.push({ item: corpusItem, historyMatchCount });
    }
  }

  return candidates
    .map((candidate) => {
      let score = 0;
      for (const { item, historyMatchCount } of relevantCorpus) {
        if (item.includes(candidate)) {
          score += historyMatchCount;
        }
      }
      return { text: candidate, score };
    })
    .sort((a, b) => b.score - a.score);
}
