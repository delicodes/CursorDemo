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
