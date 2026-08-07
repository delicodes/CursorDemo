import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyMultiCursorEdits } from './editorCore';

test('applies one edit per cursor', () => {
  let editCount = 0;
  const state = {
    fileCount: 10,
    indexer: {
      reindexSync: () => {
        editCount += 1;
      },
    },
  };

  applyMultiCursorEdits(state, [
    { cursorId: 1, text: 'a' },
    { cursorId: 2, text: 'b' },
    { cursorId: 3, text: 'c' },
  ]);

  assert.equal(editCount, 3);
});
