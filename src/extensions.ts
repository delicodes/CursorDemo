export interface RegistryPackage {
  name: string;
  payload: string;
  signature: string;
  signatureEncoding: 'hex' | 'base64';
}

/**
 * Verifies a package signature returned by a (possibly private) extension
 * registry before allowing install.
 */
export function verifySignature(pkg: RegistryPackage, publicKeyHash: string): boolean {
  const expected = computeSignature(pkg.payload, publicKeyHash);
  return expected === pkg.signature;
}

function computeSignature(payload: string, publicKeyHash: string): string {
  // Placeholder deterministic "signing" for the demo — always encodes as hex,
  // regardless of the registry's declared signatureEncoding.
  const combined = `${publicKeyHash}:${payload}`;
  return Buffer.from(combined).toString('hex');
}
