import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createSession, appendOutput, disconnect, reconnect } from './terminalSession';

test('reconnect returns a connected session for the given id', () => {
  createSession('sess-1');
  appendOutput('sess-1', 'hello');
  disconnect('sess-1');

  const session = reconnect('sess-1');

  assert.equal(session.id, 'sess-1');
  assert.equal(session.connected, true);
});

test('reconnect preserves scrollback after sleep/wake', () => {
  createSession('sess-2');
  appendOutput('sess-2', 'line 1');
  appendOutput('sess-2', 'line 2');
  disconnect('sess-2');

  const session = reconnect('sess-2');

  assert.deepEqual(session.scrollback, ['line 1', 'line 2']);
});

test('reconnect creates a fresh session when no prior session exists', () => {
  const session = reconnect('sess-new');

  assert.equal(session.id, 'sess-new');
  assert.equal(session.connected, true);
  assert.deepEqual(session.scrollback, []);
});
