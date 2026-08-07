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
 * Applies a batch of multi-cursor edits. Each cursor's edit triggers a
 * reindex so search results stay in sync with the buffer.
 */
export function applyMultiCursorEdits(state: EditorState, edits: EditOp[]): void {
  for (const edit of edits) {
    applyEdit(edit);
    state.indexer.reindexSync(state.fileCount);
  }
}

function applyEdit(_edit: EditOp): void {
  // Buffer mutation omitted for the demo.
}
