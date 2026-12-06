import { defineTool } from "@grok/agent-sdk/tools";
import { z } from "zod";

type Capability = {
  id: string;
  title: string;
  benefit: string;
  howThisAgentShowsIt: string;
  tryIt: string;
};

const CAPABILITIES: Record<string, Capability> = {
  "pr-automation": {
    id: "pr-automation",
    title: "GitHub PR automation",
    benefit:
      "Agents wake on PR labels and comments, collect evidence on the host, and post a useful result back on the PR.",
    howThisAgentShowsIt:
      "Label a PR `demo` or comment `/demo` on rocco5689/cursor-project-repo. The GitHub channel starts a walkthrough turn.",
    tryIt: "Open a PR, comment `/demo`, and watch the Demo comment land.",
  },
  playground: {
    id: "playground",
    title: "Hosted playground",
    benefit:
      "Chat with a deployed agent in the browser without wiring Slack or a custom UI first.",
    howThisAgentShowsIt:
      "After deploy, open the playground URL from the deployment. Ask for a capability guide or enqueue a PR via `/queue/pr`.",
    tryIt: "In the playground, ask: What does this agent demonstrate?",
  },
  "host-prep": {
    id: "host-prep",
    title: "Host prep + sandboxed model",
    benefit:
      "Deterministic TypeScript collects PR facts into workspace files. The model reads evidence and writes the walkthrough; it does not scrape GitHub itself.",
    howThisAgentShowsIt:
      "`bot/lib/collect.ts` writes `pr.md` and `files.md`. The agent is sandboxed to `read` and `grep` only.",
    tryIt: "Inspect `pr.md` / `files.md` in a demo session after `/queue/pr`.",
  },
  evals: {
    id: "evals",
    title: "Filesystem evals",
    benefit:
      "Regression cases live next to the agent so prompt and tool changes stay measurable.",
    howThisAgentShowsIt:
      "`evals/demo.eval.ts` seeds a fake PR and asserts `record_demo` ran with an export/CSV walkthrough.",
    tryIt: "Run `npx @grok/agent-sdk eval --dir ./cursor-showcase` locally with a Cursor credential.",
  },
  deploy: {
    id: "deploy",
    title: "Managed deploy",
    benefit:
      "Push a branch and deploy to Cursor hosting. Get a playground URL and management URL without running your own server.",
    howThisAgentShowsIt:
      "This project is meant to deploy from `cursor-showcase/` on a pushed branch via `deploy_agent` / `agent-sdk deploy`.",
    tryIt: "Confirm deploy for slug `cursor-showcase` from the pushed feature branch.",
  },
  "cloud-agents": {
    id: "cloud-agents",
    title: "Cloud Agents on your repo",
    benefit:
      "Cursor Cloud Agents edit code, open PRs, fix CI, and use your environment snapshot—best for multi-file engineering work in a real checkout.",
    howThisAgentShowsIt:
      "This sample was authored by a Cloud Agent in rocco5689/cursor-project-repo, then packaged as a deployable Agent SDK agent.",
    tryIt: "Ask a Cloud Agent to change `bot/instructions.md` and open a PR.",
  },
};

const ids = Object.keys(CAPABILITIES) as [string, ...string[]];

export default defineTool({
  description:
    "Return one Cursor capability card for the showcase reply. Call when explaining a feature.",
  effect: "read",
  execution: "server",
  inputSchema: z.object({
    capability: z.enum(ids).describe("Which capability card to return."),
  }),
  async execute({ capability }) {
    return CAPABILITIES[capability];
  },
});
