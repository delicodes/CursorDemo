import { test } from 'node:test';
import assert from 'node:assert/strict';
import { verifySignature } from './extensions';

test('accepts a package whose signature matches the hex-encoded digest', () => {
  const publicKeyHash = 'abc123';
  const payload = 'extension-payload';
  const signature = Buffer.from(`${publicKeyHash}:${payload}`).toString('hex');

  const result = verifySignature(
    { name: 'demo-extension', payload, signature, signatureEncoding: 'hex' },
    publicKeyHash,
  );

  assert.equal(result, true);
});
