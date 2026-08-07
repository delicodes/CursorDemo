export interface CheckResult {
  name: string;
  passed: boolean;
}

export interface MergeQueueConfig {
  requiredChecks: string[];
  quarantinedChecks: string[];
}

/**
 * Determines whether a PR is clear to merge. A check only gates the queue
 * if it's listed as required by branch protection.
 */
export function isMergeQueueClear(checks: CheckResult[], config: MergeQueueConfig): boolean {
  return config.requiredChecks
    .map((name) => checks.find((check) => check.name === name))
    .every((check) => check?.passed ?? false);
}
