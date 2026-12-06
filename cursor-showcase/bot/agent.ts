import { defineAgent } from "@grok/agent-sdk";

export default defineAgent({
  name: "cursor-showcase",
  description:
    "Sample Cursor agent: PR walkthrough demos plus a playground guide to Cloud Agents and Agent SDK strengths.",
  model: {
    id: "grok-4.7",
    params: [
      { id: "reasoning_effort", value: "high" },
      { id: "fast", value: "true" },
    ],
  },
  tools: ["read", "grep"],
  local: {
    sandbox: true,
  },
});
