export interface EditOp {
  cursorId: number;
  text: string;
}

export interface Indexer {
  reindexSync(fileCount: number): void;
}

export interface EditorState {
  fileCount: number;
  indexer: Indexer;
}

/**
 * Applies a batch of multi-cursor edits, then reindexes once.
 * Reindexing per-edit was O(N) blocking calls on the main thread,
 * causing editor freezes on large monorepos (see issue #9).
 */
export function applyMultiCursorEdits(state: EditorState, edits: EditOp[]): void {
  for (const edit of edits) {
    applyEdit(edit);
  }
  if (edits.length > 0) {
    state.indexer.reindexSync(state.fileCount);
  }
}

function applyEdit(_edit: EditOp): void {
  // Buffer mutation omitted for the demo.
}
