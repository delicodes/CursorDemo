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
