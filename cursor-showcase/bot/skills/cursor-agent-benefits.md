---
description: use when explaining what Cursor agents are best at, comparing Cloud Agents vs Agent SDK, or listing benefits of this showcase
---

# Cursor agent benefits

## What Cursor is best at

1. **Agents that ship code** — Cloud Agents work in a real repo checkout: edit files, run tests, open PRs, fix CI.
2. **Agents that run as a service** — Agent SDK agents deploy to Cursor hosting with playground, HTTP, Slack, Teams, and GitHub channels.
3. **Host vs model split** — TypeScript owns auth, evidence, and side effects. The model owns judgment and wording.
4. **Measurable quality** — Filesystem evals and hillclimb keep agents from drifting after prompt changes.
5. **Connected tools** — MCP connectors and skills attach product systems without reinventing auth.

## This sample focuses on

- GitHub PR walkthroughs (`demo` label, `/demo`, `/queue/pr`)
- Sandboxed read/grep over host-prepared `pr.md` / `files.md`
- `record_demo` posting back to the PR
- Playground Q&A via `explain_capability` + this skill

## Cloud Agents vs this Agent SDK agent

| Need | Use |
| --- | --- |
| Multi-file coding, env snapshot, PR creation | Cloud Agent |
| Always-on bot on Slack/GitHub/HTTP with evals | Agent SDK (this project) |
| One-off investigation in chat | Either; Cloud Agent if code must change |

## How to try this agent

1. Deploy slug `cursor-showcase` from the repo folder `cursor-showcase/`.
2. Open the playground URL from the deploy response.
3. Ask what Cursor is best at, or enqueue a PR walkthrough.
