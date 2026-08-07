# CursorDemo

Demo application backing the agent-driven Bug Fix Pipeline workflow (Notion + GitHub). Each module under `src/` corresponds to a component tracked in the Engineers (mock) database and is a plausible target for one of the demo's bug reports.

| Module | Component |
| --- | --- |
| `src/autocomplete.ts` | Autocomplete |
| `src/editorCore.ts` | Editor Core |
| `src/terminalSession.ts` | Terminal |
| `src/extensions.ts` | Extensions |
| `src/mergeQueue.ts` | Terminal (CI / merge queue) |
| `src/entitlements.ts` | Billing |

## Scripts

```
npm install
npm test        # runs the node:test suite via tsx
npm run typecheck
```

## Demo kickoff (one step, from Claude)

Ask Claude to "kick off the bug fix pipeline demo." It will, for the 6 fixed scenarios (Orbital Freight, Steel River Bank, Cobalt Systems, Meridian Devices, Fenwick Aerospace, Harlow Studios):

1. Create the 6 matching rows in the Notion "Zendesk Tickets" database (ZD-4860, 4864, 4869, 4873, 4878, 4884).
2. Post the 6 matching employee/customer-escalation messages to the real `#bug-reports` Slack channel.
3. Wait for the **Bug Triage** Notion agent to fire automatically and create the 6 entries in 🐜 Bug Fix Pipeline at `Open Bug`.
4. Create a matching GitHub Issue (with `component:*`, `team:*`, `severity:*` labels) for each, and append a "GitHub" section with the issue link back onto each Notion page.

From there, moving a card's Stage in Notion (Propose Fix → Code Review → Assigned) drives the rest of the pipeline via the already-built Notion agents (Bug Fix Pipeline Manager → Claude Bug Fix Implementer → Claude Code Reviewer).

## Demo reset (repeatable)

Two parts — GitHub is scripted, Notion is manual (the connected Notion integration has no page-delete/archive capability):

1. **GitHub:** `./scripts/reset-demo.sh` — closes and deletes all open PRs (and their branches), deletes all issues, leaves `main` at just this scaffold.
2. **Notion:** in the 🐜 Bug Fix Pipeline and Zendesk Tickets databases, select all rows and archive/delete them manually before re-running kickoff (otherwise Bug Triage will see duplicate ZD ticket numbers).
