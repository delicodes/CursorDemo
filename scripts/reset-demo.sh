#!/usr/bin/env bash
# Resets the GitHub side of the Bug Fix Pipeline demo: closes and deletes all
# pull requests (and their branches), deletes all issues, and leaves main at
# just the demo-app scaffold. Does NOT touch Notion (see README "Reset").
set -euo pipefail
REPO="delicodes/CursorDemo"

echo "Closing open PRs and deleting their branches..."
for pr in $(gh pr list --repo "$REPO" --state open --json number -q '.[].number'); do
  gh pr close "$pr" --repo "$REPO" --delete-branch || true
done

echo "Deleting all issues..."
for node_id in $(gh issue list --repo "$REPO" --state all --limit 200 --json id -q '.[].id'); do
  gh api graphql -f query='mutation($id: ID!) { deleteIssue(input: {issueId: $id}) { clientMutationId } }' -f id="$node_id" >/dev/null
done

echo "Deleting any remaining non-main branches..."
for branch in $(gh api "repos/$REPO/branches" -q '.[].name' | grep -v '^main$' || true); do
  gh api -X DELETE "repos/$REPO/git/refs/heads/$branch" || true
done

echo "GitHub reset complete: $REPO is back to a clean main with no open issues, PRs, or extra branches."
