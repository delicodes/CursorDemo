import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyMultiCursorEdits } from './editorCore';

test('reindexes once for a batch of multi-cursor edits', () => {
  let reindexCount = 0;
  const state = {
    fileCount: 10,
    indexer: {
      reindexSync: () => {
        reindexCount += 1;
      },
    },
  };

  applyMultiCursorEdits(state, [
    { cursorId: 1, text: 'a' },
    { cursorId: 2, text: 'b' },
    { cursorId: 3, text: 'c' },
  ]);

  // Must reindex exactly once after the full batch, not once per cursor.
  assert.equal(reindexCount, 1);
});

test('does not reindex when edits list is empty', () => {
  let reindexCount = 0;
  const state = {
    fileCount: 10,
    indexer: {
      reindexSync: () => {
        reindexCount += 1;
      },
    },
  };

  applyMultiCursorEdits(state, []);

  assert.equal(reindexCount, 0);
});
