# Guardian Sphere 92

Identity risk operations workspace for detecting privilege abuse, identity sprawl, and suspicious access patterns.

This repo combines:

- A scored identity dataset built from `identity_users.csv` and `identity_events.csv`
- A React/TanStack Start dashboard for analyst triage
- A privilege graph for blast-radius review
- A Groq-backed AI copilot for explanations and remediation guidance
- A Python notebook pipeline that produces the canonical risk outputs

## What This Project Does

Guardian Sphere 92 is designed as an investigation-first security dashboard. It helps analysts:

- Find stale, over-privileged, and cross-department identities
- Review after-hours access, failed access attempts, and sensitive exports
- Prioritize the highest-risk users and alerts
- Inspect privilege paths from user to role to system to sensitive resource
- Generate analyst-style summaries and remediation guidance with an AI copilot

## High-Level Architecture

The repo follows a hybrid, agentic security architecture:

1. Data ingestion from identity and event CSV files
2. Feature engineering and risk scoring in Python
3. Export of scored users and dashboard-ready JSON artifacts
4. React dashboard rendering from generated data
5. Groq-powered assistant for natural-language analysis

The important design principle is that the LLM enriches and explains the security findings, but it does not become the source of truth for the risk score.

## Scoring Pipeline

The canonical scoring logic lives in `notebooks/identity_risk_model.py`.

### Inputs

- `data/input/identity_users.csv`
- `data/input/identity_events.csv`

### User Features

The model derives per-user signals such as:

- Days inactive
- Privilege tier
- Connected system count
- Sensitive system count
- After-hours event count
- Failed access count
- Export count
- Admin operation count
- Cross-department access count
- Resource diversity
- Tenure and activity context

### Risk Formula

The final risk score is calculated as:

```text
risk_score = 0.6 * rule_score + 0.4 * ml_score
```

Where:

- `rule_score` is a deterministic weighted score built from inactivity, privilege, system breadth, sensitive-system access, after-hours activity, exports, admin actions, failures, and cross-department access
- `ml_score` is an Isolation Forest anomaly score normalized to 0-100

### Risk Levels

The score is converted into a label with these thresholds:

- `Critical` if score >= 80
- `High` if score >= 65
- `Medium` if score >= 45
- `Low` otherwise

### Narrative and Remediation

Each scored user also gets:

- A narrative explaining the dominant risk drivers
- A remediation recommendation tailored to the signals that fired

These outputs are written to `data/output/user_risk_scores.csv`.

## Dashboard Data Generation

The frontend does not read the raw model directly. Instead, `scripts/generate-dashboard-data.mjs` converts the scored outputs into dashboard-friendly constants.

Generated artifacts:

- `data/output/user_risk_scores.csv`
- `data/output/dashboard_export.json`
- `src/lib/dashboard-generated.ts`

That generated module powers the overview, analytics, privilege graph, and assistant screens.

## Agentic Copilot Design

The assistant view is intentionally structured as a multi-agent flow rather than a single generic prompt.

### Specialist Roles

- Coordinator agent: routes the question and merges outputs
- Triage agent: summarizes why the identity is suspicious
- Blast radius agent: maps likely impact across systems and resources
- Compliance agent: connects findings to control frameworks
- Remediation agent: suggests least-privilege actions
- Executive agent: turns the result into a short leadership brief

### Runtime Behavior

The current implementation in `src/lib/api/copilot.functions.ts`:

- Uses `GROQ_API_KEY` and optional `GROQ_MODEL`
- Falls back to a local rule-based analysis if Groq is unavailable
- Returns evidence, compliance context, remediation, and an executive brief

## Privilege Graph

The privilege graph visualizes the blast-radius path:

user -> role -> system -> sensitive resource

It is based on generated graph data from the scored identities, not on a live graph engine.

### Graph Controls

- Use the zoom in and zoom out buttons in the card header
- Use the expand button to open the graph in a larger overlay
- Mouse wheel zoom is also supported when the pointer is over the graph area

If the graph feels cramped, expand it first and then zoom back in on the specific path you want to inspect.

## Project Structure

- `src/routes/` - dashboard pages and route layout
- `src/components/dashboard/` - overview, analytics, graph, and assistant UI
- `src/lib/dashboard-data.ts` - generated data entry point
- `src/lib/dashboard-generated.ts` - auto-generated dashboard constants
- `src/lib/api/copilot.functions.ts` - server-side Groq analysis handler
- `notebooks/identity_risk_model.py` - canonical scoring pipeline
- `scripts/generate-dashboard-data.mjs` - export generator for the UI
- `data/input/` - source CSV files
- `data/output/` - generated outputs

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Install

```bash
npm install
```

### Run the App

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

### Regenerate Dashboard Data

```bash
npm run generate:data
```

Run this after changing the input CSV files or the scoring notebook logic.

## Environment Variables

Create a root `.env` file with:

```bash
GROQ_API_KEY=your_key_here
GROQ_MODEL=llama-3.1-8b-instant
```

Notes:

- `GROQ_API_KEY` is required for live assistant calls
- `GROQ_MODEL` is optional and defaults to `llama-3.1-8b-instant`
- Secrets should stay server-side only

## Dashboard Views

- Overview: KPI cards, trends, risk distribution, department heatmap, compliance, investigations, and privilege graph
- Analytics: severity splits, trends, departmental risk, and control pressure
- Investigations: analyst queue with the highest-risk identities
- Privilege Graph: blast-radius visualization for the top risky identities
- AI Copilot: Groq-backed question answering and remediation guidance

## Data Contracts

The generated `dashboard_export.json` contains:

- Summary counts
- Top scored users
- Risk distribution by severity
- Monthly event trend

The generated `user_risk_scores.csv` contains:

- The user profile fields
- Engineered features
- `rule_score`
- `ml_score`
- `risk_score`
- `risk_level`
- Narrative and remediation text

## Notes

- The dashboard uses generated static data, so changes to the input CSVs require re-running the scoring pipeline and dashboard data generator
- The privilege graph is a fixed-layout path visualization rather than a force-directed network
- If Groq is not configured, the assistant still works with a deterministic local fallback

## Why This Repo Stands Out

This project is stronger than a simple dashboard because it combines:

- Explainable scoring
- Behavioral anomaly detection
- Blast-radius visualization
- Agentic analysis and remediation guidance
- A clean analyst workflow from triage to action

The result is a security operations prototype that is useful for both demo storytelling and practical investigation flow.
