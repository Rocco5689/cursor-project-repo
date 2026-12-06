import { defineEval, includes } from "@grok/agent-sdk/evals";

export default defineEval({
  tags: ["smoke"],
  cases: [
    {
      id: "what-cursor-best-at",
      description: "Playground guide uses explain_capability for a feature answer.",
      async test(t) {
        await t.send("What is Cursor best at as a service? Focus on PR automation.");
        t.succeeded();
        t.calledTool("explain_capability");
        t.check(t.reply, includes(/pr|github|walkthrough|agent/i));
      },
    },
  ],
});
