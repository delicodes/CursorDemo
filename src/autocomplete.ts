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
 */
export function rankSuggestions(candidates: string[], options: RankOptions): Suggestion[] {
  const { corpus, recentHistory } = options;

  return candidates
    .map((candidate) => {
      let score = 0;
      for (const historyItem of recentHistory) {
        for (const corpusItem of corpus) {
          if (corpusItem.includes(historyItem) && corpusItem.includes(candidate)) {
            score += 1;
          }
        }
      }
      return { text: candidate, score };
    })
    .sort((a, b) => b.score - a.score);
}
