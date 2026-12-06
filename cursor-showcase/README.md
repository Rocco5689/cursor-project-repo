# cursor-showcase

Sample **Agent SDK** agent that demonstrates what Cursor is best at as a
service: hosted agents that wake on GitHub, prepare evidence on the host,
and post a useful PR walkthrough — plus a playground guide to Cursor
capabilities.

Scaffolded from the official `demo` template and extended with a
capability skill and `explain_capability` tool.

## What it shows

| Cursor strength | How this agent shows it |
| --- | --- |
| GitHub automation | Label a PR `demo` or comment `/demo` |
| Host prep + sandbox | `collect.ts` writes `pr.md` / `files.md`; model only `read`/`grep` |
| Managed deploy + playground | Deploy `cursor-showcase/` and chat in the browser |
| Evals | `evals/demo.eval.ts` + `evals/capability.eval.ts` |
| Skills | `bot/skills/cursor-agent-benefits.md` |

Watched repo: `rocco5689/cursor-project-repo`.

## Run locally

```bash
cd cursor-showcase
npx @grok/agent-sdk login
npx @grok/agent-sdk validate --dir .
npx @grok/agent-sdk dev
```

In the playground:

- Ask: `What is Cursor best at as a service?`
- Or run `/queue/pr` with a PR URL / `rocco5689/cursor-project-repo#N`

```text
POST /<slug>/v1/channels/queue/pr
```

`agent-sdk eval` skips the GitHub comment.

## Deploy

Deploy the `cursor-showcase` directory from a pushed branch (slug
`cursor-showcase`). Connect GitHub in Cursor for the watched repo so
label/comment wakes work.

## Files to edit

- `bot/instructions.md` — modes and reply rules
- `bot/tools/` — `record_demo`, `explain_capability`
- `bot/skills/cursor-agent-benefits.md` — benefit reference
- `bot/lib/repos.ts` — watched repos
- `evals/` — smoke cases
