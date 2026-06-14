import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/dashboard/PageHero";
import {
  agentBlueprint,
  identityPipeline,
  remediationPlaybooks,
  settingsChecklist,
} from "@/lib/dashboard-views";
import { analyzeIdentityRisk } from "@/lib/api/copilot.functions";
import { investigations } from "@/lib/dashboard-data";

export const Route = createFileRoute("/_layout/assistant")({
  component: AssistantRoute,
});

type AssistantResponse = Awaited<ReturnType<typeof analyzeIdentityRisk>>;

function AssistantRoute() {
  const [question, setQuestion] = useState("Explain the likely risk drivers for this identity and the next action.");
  const [selectedUserId, setSelectedUserId] = useState(investigations[0]?.id ?? "");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AssistantResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [chatHistory, setChatHistory] = useState<Array<{ role: "user" | "assistant"; content: string; timestamp: string }>>([]);

  const runAssistant = async () => {
    setLoading(true);
    setError(null);
    const selectedUser = investigations.find((user) => user.id === selectedUserId);
    const userMessage = `For ${selectedUser?.name ?? "the selected identity"}: ${question}`;
    setChatHistory((prev) => [...prev, { role: "user", content: userMessage, timestamp: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }]);
    try {
      const response = await analyzeIdentityRisk({ data: { userId: selectedUserId, question } });
      setResult(response);
      setChatHistory((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.executiveBrief,
          timestamp: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }),
        },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Assistant request failed.");
      setChatHistory((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I hit an issue while generating the response.",
          timestamp: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="AI Copilot"
        title="Operational Groq-powered assistant for identity risk operations"
        description="Submit a question about an identity and the assistant will return an analyst-style summary, evidence, control gaps, and remediation guidance."
      />

      <div className="glass rounded-2xl p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h3 className="font-display text-[15px] font-semibold tracking-tight">Live Assistant</h3>
          </div>
          <div className="rounded-full border border-border/50 bg-white/[0.04] px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-primary">
            {result?.provider ?? "ready"}
          </div>
        </div>

        <form
          className="mt-5 grid gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            void runAssistant();
          }}
        >
          <label className="text-sm font-medium text-foreground/90">
            Investigation target
            <select
              className="mt-2 w-full rounded-xl border border-border/60 bg-background/80 px-3 py-2 text-sm outline-none"
              value={selectedUserId}
              onChange={(event) => setSelectedUserId(event.target.value)}
            >
              {investigations.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} · {user.role}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm font-medium text-foreground/90">
            Ask the assistant
            <textarea
              className="mt-2 min-h-[110px] w-full rounded-xl border border-border/60 bg-background/80 px-3 py-2 text-sm outline-none"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
            />
          </label>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Analyzing..." : "Run analysis"}
            </button>
          </div>
        </form>

        {error ? (
          <div className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
            {error}
          </div>
        ) : null}

        {chatHistory.length > 0 ? (
          <div className="mt-5 grid gap-4 xl:grid-cols-[1.45fr_0.55fr]">
            <div className="overflow-hidden rounded-3xl border border-border/60 bg-background/60 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/50 bg-white/[0.03] px-4 py-3">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">Conversation</div>
                  <div className="mt-1 text-sm font-semibold">{result?.summary ?? "Live assistant"}</div>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                    {result?.provider ?? "ready"}
                  </span>
                  <span className="rounded-full border border-border/50 bg-background/70 px-2.5 py-1 text-[11px] font-medium">
                    {result?.model ?? "waiting"}
                  </span>
                </div>
              </div>

              <div className="max-h-[420px] space-y-3 overflow-y-auto p-4">
                {chatHistory.map((entry, index) => (
                  <div key={`${entry.role}-${index}`} className={`flex ${entry.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[88%] rounded-[20px] px-4 py-3 text-sm leading-7 shadow-sm ${entry.role === "user" ? "bg-primary text-primary-foreground" : "border border-border/50 bg-background/80 text-foreground/90"}`}>
                      <div className="mb-1 text-[11px] uppercase tracking-[0.18em] opacity-70">{entry.role === "user" ? "You" : "Assistant"} · {entry.timestamp}</div>
                      <div className="whitespace-pre-line">{entry.content}</div>
                    </div>
                  </div>
                ))}
                {loading ? (
                  <div className="flex justify-start">
                    <div className="rounded-[20px] border border-border/50 bg-background/80 px-4 py-3 text-sm text-muted-foreground shadow-sm">
                      Thinking through the identity context...
                    </div>
                  </div>
                ) : null}
              </div>
            </div>

            <div className="rounded-3xl border border-border/60 bg-background/60 p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]">
              <div className="text-sm font-semibold">Quick takeaways</div>
              {result ? (
                <div className="mt-3 space-y-3">
                  <div className="rounded-2xl border border-border/50 bg-background/70 p-3 text-sm text-muted-foreground">
                    <div className="font-medium text-foreground">Evidence</div>
                    <ul className="mt-2 space-y-2">
                      {result.evidence.map((item) => (
                        <li key={item} className="rounded-xl border border-border/40 bg-background/80 px-2.5 py-2">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-border/50 bg-background/70 p-3 text-sm text-muted-foreground">
                    <div className="font-medium text-foreground">Next actions</div>
                    <ul className="mt-2 space-y-2">
                      {result.remediation.map((item) => (
                        <li key={item} className="rounded-xl border border-border/40 bg-background/80 px-2.5 py-2">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="mt-3 rounded-2xl border border-dashed border-border/60 p-4 text-sm text-muted-foreground">
                  Run an analysis to populate the conversation with evidence and recommended actions.
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
        <div className="glass rounded-2xl p-5">
          <h3 className="font-display text-[15px] font-semibold tracking-tight">
            Recommended Multi-Agent Flow
          </h3>
          <div className="mt-4 space-y-3">
            {identityPipeline.map((item, index) => (
              <div
                key={item.step}
                className="rounded-xl border border-border/50 bg-white/[0.03] p-4"
              >
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                  Step {index + 1}
                </div>
                <div className="mt-1 text-sm font-semibold">{item.step}</div>
                <div className="mt-1 text-sm text-muted-foreground">{item.detail}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <h3 className="font-display text-[15px] font-semibold tracking-tight">
            Groq Integration Checklist
          </h3>
          <div className="mt-4 space-y-3">
            {settingsChecklist.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-border/50 bg-white/[0.03] p-4"
              >
                <div className="text-sm font-semibold">{item.title}</div>
                <div className="mt-1 font-mono text-sm text-primary">{item.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{item.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <div className="glass rounded-2xl p-5">
          <h3 className="font-display text-[15px] font-semibold tracking-tight">
            Specialist Agents
          </h3>
          <div className="mt-4 grid gap-3">
            {agentBlueprint.map((agent) => (
              <div
                key={agent.key}
                className="rounded-xl border border-border/50 bg-white/[0.03] p-4"
              >
                <div className="text-sm font-semibold">{agent.name}</div>
                <div className="mt-1 text-sm text-muted-foreground">{agent.summary}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <h3 className="font-display text-[15px] font-semibold tracking-tight">
            Prototype Remediation Outputs
          </h3>
          <div className="mt-4 space-y-3">
            {remediationPlaybooks.map((playbook) => (
              <div
                key={playbook.title}
                className="rounded-xl border border-border/50 bg-white/[0.03] p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-semibold">{playbook.title}</div>
                  <div className="text-[11px] text-primary">{playbook.owner}</div>
                </div>
                <div className="mt-1 text-sm text-muted-foreground">{playbook.impact}</div>
                <div className="mt-3 space-y-2">
                  {playbook.steps.map((step, index) => (
                    <div key={step} className="flex gap-2 text-sm text-foreground/90">
                      <span className="font-mono text-primary">{index + 1}.</span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
