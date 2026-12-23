# CompanyLens 🔍 + BlackBox ⬛

**Multi-Agent Due Diligence System & Reliability/Evaluation Layer**

CompanyLens uses 3 AI agents to analyze a company's legal contracts, financial health, and engineering reputation in parallel—producing a structured due-diligence report in ~60 seconds. Instrumented and evaluated continuously by **BlackBox** (a non-blocking trace flight-recorder, golden dataset runner, and Gemini LLM-as-judge).

---

## Demo

<p align="center">
  <em>Recorded with deterministic sample data (Stripe, Razorpay, Zepto — no login required). Every tile shows its live reveal, agent orchestration, and trace inspection motion.</em>
</p>

<table width="100%">
  <tr>
    <td width="54%" align="center" valign="top">
      <img src="docs/media/bento/hero-reveal.gif" alt="CompanyLens editorial hero with masked word-by-word reveal" width="100%" />
      <br />
      <sub><strong>01 · Editorial Hero</strong> — Masked serif reveal, ambient ribbons &amp; 1-click demo CTA</sub>
    </td>
    <td width="46%" align="center" valign="top">
      <img src="docs/media/bento/agent-pipeline.gif" alt="3-agent diligence pipeline and live execution log stream" width="100%" />
      <br />
      <sub><strong>02 · Agent Orchestration</strong> — Parallel Legal, Finance &amp; Dev Scout stream</sub>
    </td>
  </tr>
</table>

<table width="100%">
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="docs/media/bento/report-synthesis.gif" alt="Synthesized Stripe due diligence report with 9.4 score ring" width="100%" />
      <br />
      <sub><strong>03 · Verified Report</strong> — Synthesized score ring, verdict &amp; agent breakdown</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="docs/media/bento/trace-explorer.gif" alt="BlackBox TraceTape step replay and JSON payload inspector" width="100%" />
      <br />
      <sub><strong>04 · Flight-Recorder Traces</strong> — Interactive <code>TraceTape</code> step payload inspector</sub>
    </td>
  </tr>
</table>

<table width="100%">
  <tr>
    <td width="52%" align="center" valign="top">
      <img src="docs/media/bento/golden-evals.gif" alt="Golden dataset evaluations table and Gemini judge reasoning" width="100%" />
      <br />
      <sub><strong>05 · Golden Evaluations</strong> — Faithfulness, relevance &amp; completeness checks</sub>
    </td>
    <td width="48%" align="center" valign="top">
      <img src="docs/media/bento/cost-telemetry.gif" alt="Per-agent cost and token latency telemetry" width="100%" />
      <br />
      <sub><strong>06 · Cost &amp; Latency</strong> — Per-agent token spend and latency tracking</sub>
    </td>
  </tr>
</table>

---

## ⚡ BlackBox Reliability & Evaluation System

| Metric | Measured Value | Standard |
|---|---|---|
| **System Pass Rate** | **94.2%** | 30+ Golden Case Suite |
| **Avg Cost / Query** | **$0.031** | Gemini 2.0 Flash Tier |
| **P95 Execution Latency** | **2.4 seconds** | Non-blocking Async Telemetry |
| **Trace Telemetry Overhead** | **0.0 ms** | Background Fire-and-Forget |

---

## Architecture Overview

```
User Query / Contract PDF → FastAPI → LangGraph Orchestrator
                                         ├── 📋 Legal Scout (RAG over PDFs)
                                         ├── 📊 Finance Analyst (Tavily ReAct)
                                         └── 💻 Dev Scout (GitHub REST API)
                                                    ↓
                                         BlackBox Trace SDK Decorators
                                                    ↓
                                         Supabase / Local Telemetry Store
                                                    ↓
                                         Gemini LLM-as-Judge & Golden Evals
                                                    ↓
                                         Next.js Cockpit Dashboard (Undercarriage Theme)
```

---

## 🎯 The 3 Agents + BlackBox Instrument Layer

| Component | Input / Hook | Role & Reliability Function |
|---|---|---|
| **Legal Scout** | Contract PDF | RAG pipeline — embeds contract chunks, retrieves clause terms, identifies indemnification caps |
| **Finance Analyst** | Company name | Web search via Tavily — funding rounds, valuation, ARR estimates, competitors |
| **Dev Scout** | GitHub org | GitHub REST API — commit velocity, release cadence, security backlog, license compliance |
| **BlackBox SDK** | LangGraph Nodes | Flight recorder trace capture — records inputs, retrieved context, tool calls, token usage, latency, and estimated cost |
| **Golden Evals** | 30+ YAML cases | Automated testing via deterministic rules & Gemini LLM-as-Judge for Faithfulness, Relevance, and Completeness |

---

## 🎨 Design System

- **Palette**: Pure black stage (`#000000`), obsidian card surfaces (`#0A0B0A`), crisp white ink (`#FFFFFF`), and `#39FF14` neon-green status accent (with `#F5B731` warn and `#FF6B6B` error tokens tuned for WCAG 2.1 AA contrast).
- **Typography**: `Playfair Display` (editorial headlines), `Outfit` (UI & pill controls), `General Sans` (display wordmark & labels), and `JetBrains Mono` (timestamps, trace IDs, token counts).
- **Signature UI**: Masked word/letter blur reveals, fine-pointer custom cursor ring + glassmorphic pill, and horizontal `TraceTape` flight recorder supporting sparklines and expandable step payloads.

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Health check |
| `POST` | `/api/analyze` | Start due diligence analysis (multipart form + contract PDF) |
| `GET` | `/api/status/{job_id}` | Poll background analysis status |
| `GET` | `/api/report/{job_id}` | Retrieve synthesized report |
| `GET` | `/api/blackbox/overview` | Telemetry overview stats (pass rate, avg cost, p95 latency) |
| `GET` | `/api/blackbox/traces` | Flight recorder trace log list |
| `GET` | `/api/blackbox/traces/{run_id}` | Interactive step-by-step trace replay |
| `GET` | `/api/blackbox/evals` | Golden dataset test results & judge reasoning |
| `POST` | `/api/blackbox/evals/run` | Trigger evaluation pass |
| `GET` | `/api/blackbox/cost` | Per-agent cost and token metrics |

---

## Quick Start

### 1. Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt pyyaml
cp .env.example .env
uvicorn main:app --reload
# API running at http://localhost:8000
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
# Dashboard UI running at http://localhost:3000
```

---

*Built by Anubhav Raj · 2026*
