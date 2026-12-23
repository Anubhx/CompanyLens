import type { RunTraceData } from "@/components/blackbox/TraceTape";
import type { EvalResultData } from "@/components/blackbox/EvalTable";
import type { FinalReport } from "@/lib/api";
import { SAMPLE_COMPANIES, type SampleCompany } from "@/lib/sampleData";

export function buildDemoTrace(sample: SampleCompany): RunTraceData {
  return {
    run_id: `demo-${sample.id}-01`,
    job_id: `demo-${sample.id}`,
    company_name: sample.brand,
    timestamp: sample.report.generated_at,
    status: "complete",
    total_steps: 4,
    total_latency_ms: 2140,
    total_tokens: 14820,
    total_cost: 0.0284,
    eval_status: "pass",
    steps: [
      {
        step_id: `${sample.id}-step-1`,
        agent_name: "legal_scout",
        step_name: "Clause Audit",
        step_type: "retrieval",
        latency_ms: 620,
        total_tokens: 4820,
        estimated_cost: 0.0096,
        status: sample.report.legal_summary.risk_level === "MEDIUM" ? "warn" : "success",
        input_payload: {
          company: sample.name,
          cin: sample.cin ?? null,
        },
        retrieved_context: sample.report.legal_summary.top_concerns,
        output_payload: {
          risk_level: sample.report.legal_summary.risk_level,
          concerns_flagged: sample.report.legal_summary.top_concerns.length,
        },
      },
      {
        step_id: `${sample.id}-step-2`,
        agent_name: "finance_analyst",
        step_name: "Signals",
        step_type: "tool_call",
        latency_ms: 740,
        total_tokens: 4310,
        estimated_cost: 0.0082,
        status: "success",
        tool_calls: [{ tool: "tavily_financial_search", query: `${sample.brand} funding runway margin` }],
        output_payload: {
          health_score: sample.report.financial_summary.health_score,
          funding_stage: sample.report.financial_summary.funding_stage,
        },
      },
      {
        step_id: `${sample.id}-step-3`,
        agent_name: "dev_scout",
        step_name: "GitHub Scan",
        step_type: "tool_call",
        latency_ms: 490,
        total_tokens: 3120,
        estimated_cost: 0.0054,
        status: "success",
        tool_calls: [{ tool: "github_org_metrics", org: sample.githubOrg ?? sample.id }],
        output_payload: {
          eng_score: sample.report.engineering_summary.eng_score,
          pr_velocity: sample.report.engineering_summary.pr_velocity,
        },
      },
      {
        step_id: `${sample.id}-step-4`,
        agent_name: "synthesiser",
        step_name: "Memo Synth",
        step_type: "response",
        latency_ms: 290,
        total_tokens: 2570,
        estimated_cost: 0.0052,
        status: "success",
        output_payload: {
          overall_score: sample.report.overall_score,
          recommendation: sample.report.recommendation,
        },
      },
    ],
  };
}

export const SAMPLE_TRACES: RunTraceData[] = SAMPLE_COMPANIES.map(buildDemoTrace);

export const SAMPLE_EVALS: EvalResultData[] = [
  {
    eval_id: "demo-eval-1",
    case_id: "legal_001",
    agent_name: "legal_scout",
    status: "pass",
    score: 0.94,
    faithfulness_score: 0.95,
    relevance_score: 0.92,
    completeness_score: 0.91,
    judge_reasoning:
      "Identified uncapped indemnification and post-termination non-compete risk with verbatim clause citations and zero hallucinated statutes.",
    latency_ms: 610,
    cost: 0.0094,
  },
  {
    eval_id: "demo-eval-2",
    case_id: "finance_002",
    agent_name: "finance_analyst",
    status: "pass",
    score: 0.91,
    faithfulness_score: 0.92,
    relevance_score: 0.9,
    completeness_score: 0.88,
    judge_reasoning:
      "Accurately separated verified Series F valuation and liquidity headroom from competitive CAC pressure without inventing ARR figures.",
    latency_ms: 720,
    cost: 0.0081,
  },
  {
    eval_id: "demo-eval-3",
    case_id: "dev_003",
    agent_name: "dev_scout",
    status: "pass",
    score: 0.96,
    faithfulness_score: 0.98,
    relevance_score: 0.94,
    completeness_score: 0.95,
    judge_reasoning:
      "Matched GitHub repository cadence, top languages, and open-source maintainers directly against public REST telemetry.",
    latency_ms: 480,
    cost: 0.0052,
  },
  {
    eval_id: "demo-eval-4",
    case_id: "synth_004",
    agent_name: "synthesiser",
    status: "pass",
    score: 0.92,
    faithfulness_score: 0.93,
    relevance_score: 0.91,
    completeness_score: 0.9,
    judge_reasoning:
      "Recommendation aligns deterministically with agent sub-scores and preserves both red flags and verified green flags.",
    latency_ms: 310,
    cost: 0.0049,
  },
];

export type ExtendedReport = FinalReport & {
  mca_summary?: SampleCompany["report"]["mca_summary"];
};

export function sampleToReport(sample: SampleCompany): ExtendedReport {
  return {
    overall_score: sample.report.overall_score,
    recommendation: sample.report.recommendation,
    executive_summary: sample.report.executive_summary,
    legal_summary: sample.report.legal_summary,
    financial_summary: {
      health_score: sample.report.financial_summary.health_score,
      key_signals: sample.report.financial_summary.key_signals,
    },
    engineering_summary: {
      eng_score: sample.report.engineering_summary.eng_score,
      highlights: sample.report.engineering_summary.highlights,
    },
    mca_summary: sample.report.mca_summary,
    red_flags: sample.report.red_flags,
    green_flags: sample.report.green_flags,
    generated_at: sample.report.generated_at,
  };
}
