import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getGroqConfig } from "../config.server";
import {
  aiSummary,
  alerts,
  compliance,
  investigations,
  type InvestigationRow,
} from "../dashboard-data";

const analyzeIdentityInput = z.object({
  userId: z.string().min(1).optional(),
  question: z.string().min(1),
});

function findUser(userId?: string): InvestigationRow | undefined {
  if (userId) {
    return investigations.find((user) => user.id === userId);
  }
  return investigations[0];
}

function buildFallbackAnalysis(user: InvestigationRow | undefined, question: string, reason?: string) {
  const relatedAlerts = alerts.filter((alert) =>
    user ? alert.id.startsWith(user.id) || alert.user === user.email.split("@")[0] : true,
  );
  const relevantControls = compliance
    .filter((item) => item.status !== "Excellent")
    .slice(0, 2)
    .map((item) => item.name);

  const analysis = {
    provider: "rule-only-fallback",
    model: "local-rule-engine",
    summary: user
      ? `${user.name} is ${user.level.toLowerCase()} risk with a score of ${user.score} because of ${user.anomaly.toLowerCase()}.`
      : "No investigation target found.",
    confidence: aiSummary.confidence / 100,
    evidence: user
      ? [
          `${user.lastLogin} last observed activity`,
          `${user.systems.length} connected systems in the current entitlement set`,
          `${relatedAlerts.length} related alerts surfaced in the active queue`,
        ]
      : [],
    compliance: relevantControls,
    remediation: user
      ? [
          `Validate business justification for ${user.role}.`,
          `Review and narrow access across ${user.systems.join(", ")}.`,
          "Open an IAM remediation ticket and record the exception decision.",
        ]
      : [],
    executiveBrief: user
      ? `Prioritize ${user.name} for analyst review. The identity combines elevated access with suspicious behavior patterns and should be validated before the next access review cycle.`
      : "No executive brief available.",
    question,
  };

  if (reason) {
    return { ...analysis, fallbackReason: reason };
  }

  return analysis;
}

async function getGroqAnalysis(user: InvestigationRow | undefined, question: string, groq: { apiKey?: string; model: string }) {
  if (!groq.apiKey) {
    return { fallback: true, reason: "GROQ_API_KEY is not configured." };
  }

  const context = user
    ? [
        `Investigation target: ${user.name} (${user.id})`,
        `Risk level: ${user.level}`,
        `Score: ${user.score}`,
        `Anomaly: ${user.anomaly}`,
        `Last login: ${user.lastLogin}`,
        `Systems: ${user.systems.join(", ")}`,
      ].join("\n")
    : "No specific investigation target selected.";

  const normalizedQuestion = question.trim().toLowerCase();
  const isGreeting = ["hi", "hello", "hey", "hey there", "hi there"].includes(normalizedQuestion);

  const prompt = isGreeting
    ? `Reply with a short, friendly greeting. Keep it very brief and conversational.`
    : `You are an identity risk operations analyst. Respond in plain, natural language as a helpful security analyst.
Write a short conversational reply with clear paragraphs, not markdown bullets or asterisks.
Question: ${question}

Context:
${context}

Explain the likely risk drivers, the most relevant control gaps, and the best next action in a concise, readable way.`;

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${groq.apiKey}`,
    },
    body: JSON.stringify({
      model: groq.model,
      messages: [{ role: "user", content: prompt }],
      temperature: 0.2,
      max_tokens: 800,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    return { fallback: true, reason: `Groq request failed (${response.status}): ${errorText}` };
  }

  const payload = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };

  const text = payload.choices?.[0]?.message?.content?.trim();

  if (!text) {
    return { fallback: true, reason: "Groq returned an empty response." };
  }

  const fallback = buildFallbackAnalysis(user, question);
  return {
    ...fallback,
    provider: "groq",
    model: groq.model,
    summary: text.split("\n")[0] || fallback.summary,
    executiveBrief: text,
  };
}

export const analyzeIdentityRisk = createServerFn({ method: "POST" })
  .inputValidator(analyzeIdentityInput)
  .handler(async ({ data }) => {
    const groq = getGroqConfig();
    const user = findUser(data.userId);

    const groqAnalysis = await getGroqAnalysis(user, data.question, groq);
    if (groqAnalysis && "fallback" in groqAnalysis && groqAnalysis.fallback) {
      return buildFallbackAnalysis(user, data.question, groqAnalysis.reason);
    }

    if (groqAnalysis) {
      return groqAnalysis;
    }

    return buildFallbackAnalysis(user, data.question);
  });
