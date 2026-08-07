import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rankSuggestions } from './autocomplete';

test('ranks candidates that overlap with recent history higher', () => {
  const results = rankSuggestions(['foo', 'bar'], {
    corpus: ['foo bar baz', 'unrelated line'],
    recentHistory: ['bar'],
  });

  assert.equal(results[0].text, 'foo');
});

test('returns zero score for candidates with no corpus overlap', () => {
  const results = rankSuggestions(['nomatch'], {
    corpus: ['foo bar baz'],
    recentHistory: ['foo'],
  });

  assert.equal(results[0].score, 0);
});
