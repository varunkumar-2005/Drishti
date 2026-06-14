# IdentityGuard AI Solution Architecture

## Goal

Build a practical identity-sprawl and privilege-abuse detection platform that:

- Detects stale, over-privileged, cross-department, and off-hours access risk.
- Explains why a user or event is risky.
- Prioritizes investigations with confidence and business context.
- Recommends least-privilege remediation actions.
- Supports an LLM layer without making the LLM the source of truth.

## Recommended Detection Strategy

Use a hybrid pipeline:

1. Deterministic rules for known security patterns.
2. Behavioral anomaly detection for unknown or emerging patterns.
3. LLM enrichment for explanation, disambiguation, and remediation guidance.

This best matches the challenge because it reduces false positives, preserves explainability, and still handles ambiguous real-world cases.

## End-to-End Pipeline

### 1. Data Ingestion

Inputs:

- `identity_users.csv`
- `identity_events.csv`
- Optional label files for offline evaluation
- Optional HR / joiner-mover-leaver context
- Optional entitlement catalog per system

Normalized entities:

- User identity
- Entitlement / privilege
- Access event
- Resource sensitivity
- Department and business role
- Risk evidence

### 2. Feature Engineering

Per-user features:

- Days inactive
- Privilege tier
- Number of connected systems
- Number of sensitive systems
- After-hours event count
- Failed access count
- Export / admin-operation count
- Cross-department access count
- Resource diversity
- Tenure and recent role change

Per-event features:

- Event hour and time bucket
- Resource sensitivity
- Action criticality
- Source frequency / novelty
- Cross-department mismatch
- User baseline deviation

### 3. Detection Layer

Use two parallel tracks.

Rule engine:

- Dormant privileged account
- Inactive but active account
- Over-privileged identity
- Cross-department access
- Off-hours sensitive access
- Repeated failed activity
- High-sensitivity export
- Dormant service account

ML / anomaly engine:

- Isolation Forest on engineered user features
- Optional peer-group baselines by department, title, privilege level
- Optional event-level anomaly model for unusual actions and time windows

### 4. Risk Fusion

Final score:

- `risk_score = weighted(rule_score, anomaly_score, context_adjustments)`

Recommended starting weights:

- 50% rules
- 30% anomaly model
- 20% contextual modifiers

Context modifiers should lower noise for:

- New hires
- Approved temporary escalations
- Month-end finance spikes
- Known automation/service windows

### 5. Evidence and Narrative Layer

For every risky user, store:

- Triggered signals
- Supporting events
- Affected systems and resources
- Business-role mismatch
- Recommended remediation
- Confidence

This evidence object becomes the source for UI, API, and LLM prompts.

## Multi-Agent LLM Architecture

### Why Multi-Agent

A single prompt can summarize risk, but a specialist pattern is better for reliability:

- It separates technical reasoning from executive summarization.
- It makes outputs more auditable.
- It lets you swap or tune agents independently.

### Recommended Agents

`Coordinator Agent`

- Accepts the operator question.
- Selects which specialist agents to call.
- Merges results into a final response.

`Triage Agent`

- Explains why the identity is suspicious.
- Highlights the most important evidence and urgency.

`Blast Radius Agent`

- Maps the user to systems, sensitive resources, and likely impact.
- Uses privilege graph context.

`Compliance Agent`

- Connects behavior to NIST AC-2, ISO 27001 A.9, GDPR Article 32, SOC 2 CC6.1.
- Produces audit-ready reasoning.

`Remediation Agent`

- Suggests least-privilege actions.
- Produces rollback notes and ticket-ready next steps.

`Executive Brief Agent`

- Rewrites the result for managers and leadership.
- Keeps the message short, prioritized, and confidence-aware.

## Groq Integration Pattern

### Principle

Groq should enrich and explain. It should not directly compute the canonical security score.

### Recommended Server Flow

1. UI sends a question or selected identity to a server endpoint.
2. Server loads structured evidence from scored users, events, and graph context.
3. Server calls specialist-agent prompt templates.
4. Server merges the outputs with the coordinator.
5. UI renders the final answer with source evidence and recommended actions.

### Suggested Environment Variables

- `GROQ_API_KEY`
- `GROQ_MODEL`

### Suggested Endpoint Contract

`POST /api/copilot/analyze`

Request:

```json
{
  "userId": "USR00036",
  "question": "Why is this user critical and what should we do next?"
}
```

Response:

```json
{
  "summary": "High-risk identity due to after-hours activity, cross-department access, and sensitive exports.",
  "confidence": 0.83,
  "evidence": [],
  "compliance": [],
  "remediation": [],
  "executiveBrief": "..."
}
```

## Useful Product Surface

Keep only tabs that support the operator workflow:

- `Overview`: KPI summary, trend, distribution, top queue.
- `Analytics`: severity mix, trend, department and controls.
- `Investigations`: the actual analyst queue.
- `Privilege Graph`: blast radius and access path context.
- `AI Copilot`: explanation, remediation, and executive brief.

Avoid filler pages that do not advance detection, triage, or remediation.

## Prototype Architecture in This Repo

Current building blocks:

- `notebooks/identity_risk_model.py`
  - Feature engineering, rule scoring, Isolation Forest, export pipeline.
- `scripts/generate-dashboard-data.mjs`
  - Frontend-oriented demo data generation for the dashboard.
- `src/lib/dashboard-generated.ts`
  - Static UI data built from the sample datasets.
- `src/routes/*`
  - Route-based operations workspace.

## Recommended Next Build Steps

1. Promote the Python scoring pipeline to the canonical backend scoring job.
2. Export a stable JSON evidence schema per user and per alert.
3. Add a server endpoint for Groq-backed copilot analysis.
4. Feed graph context and compliance mappings into the LLM prompt pack.
5. Add offline evaluation against the label files for precision, recall, and false-positive review.

## What “Good” Looks Like for the Challenge

The strongest submission is not just a dashboard.

It should show:

- Clear risk scoring logic
- Anomaly detection beyond fixed rules
- Explainable reasoning
- Useful remediation guidance
- A workflow that helps security teams act faster with less noise

That is the architecture this repo should now optimize toward.
