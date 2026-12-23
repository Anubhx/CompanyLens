"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Shield, Terminal } from "lucide-react";
import { CockpitStrip } from "@/components/blackbox/CockpitStrip";
import { TraceTape, RunTraceData } from "@/components/blackbox/TraceTape";
import { DashboardTabs, TabType } from "@/components/blackbox/DashboardTabs";
import { EvalTable, EvalResultData } from "@/components/blackbox/EvalTable";
import { CostView, type CostViewData } from "@/components/blackbox/CostView";
import AnalysisForm from "@/components/AnalysisForm";
import AgentStatus from "@/components/AgentStatus";
import ReportView from "@/components/ReportView";
import { WordReveal } from "@/components/loopstack/RevealText";
import { AmbientField } from "@/components/loopstack/AmbientField";
import { SiteFooter } from "@/components/loopstack/SiteFooter";
import { SAMPLE_COMPANIES, type SampleCompany } from "@/lib/sampleData";
import {
  buildDemoTrace,
  SAMPLE_EVALS,
  SAMPLE_TRACES,
  sampleToReport,
  type ExtendedReport,
} from "@/lib/demoTelemetry";

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>("companylens");

  // CompanyLens analysis state
  const [jobId, setJobId] = useState<string | null>(null);
  const [status, setStatus] = useState<string>("idle");
  const [activeCompany, setActiveCompany] = useState<string>("Target Company");
  const [isDemoRun, setIsDemoRun] = useState<boolean>(false);
  const [demoLogs, setDemoLogs] = useState<SampleCompany["sampleLogs"]>([]);
  const [agents, setAgents] = useState<{
    legal_scout: string;
    finance_analyst: string;
    dev_scout: string;
  }>({
    legal_scout: "pending",
    finance_analyst: "pending",
    dev_scout: "pending",
  });
  const [report, setReport] = useState<ExtendedReport | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const demoTimersRef = useRef<number[]>([]);

  // BlackBox telemetry state (seeded with sample traces/evals when offline)
  const [overviewData, setOverviewData] = useState<{
    pass_rate: number;
    avg_cost: number;
    p95_latency_s: number;
    active_agents: number;
  }>({
    pass_rate: 94.2,
    avg_cost: 0.031,
    p95_latency_s: 2.4,
    active_agents: 3,
  });
  const [runs, setRuns] = useState<RunTraceData[]>(SAMPLE_TRACES);
  const [selectedRun, setSelectedRun] = useState<RunTraceData | null>(
    SAMPLE_TRACES[0] ?? null
  );
  const [evals, setEvals] = useState<EvalResultData[]>(SAMPLE_EVALS);
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [costData, setCostData] = useState<CostViewData>({
    total_cost: 1.42,
    avg_cost_per_query: 0.031,
    per_agent: [
      {
        agent_name: "Legal Scout (RAG)",
        cost: 0.68,
        tokens: 84500,
        avg_latency_s: 1.8,
      },
      {
        agent_name: "Finance Analyst (Tavily)",
        cost: 0.46,
        tokens: 52100,
        avg_latency_s: 2.2,
      },
      {
        agent_name: "Dev Scout (GitHub)",
        cost: 0.28,
        tokens: 31400,
        avg_latency_s: 0.9,
      },
    ],
    daily_trend: [],
  });

  const BACKEND_URL =
    process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";

  const clearDemoTimers = () => {
    demoTimersRef.current.forEach((id) => window.clearTimeout(id));
    demoTimersRef.current = [];
  };

  useEffect(() => () => clearDemoTimers(), []);

  const fetchTelemetry = async () => {
    try {
      const overviewRes = await fetch(`${BACKEND_URL}/api/blackbox/overview`);
      if (overviewRes.ok) {
        const data = await overviewRes.json();
        setOverviewData(data);
      }

      const tracesRes = await fetch(`${BACKEND_URL}/api/blackbox/traces`);
      if (tracesRes.ok) {
        const traceList = await tracesRes.json();
        if (Array.isArray(traceList) && traceList.length > 0) {
          setRuns(traceList);
          setSelectedRun(traceList[0]);
        }
      }

      const evalsRes = await fetch(`${BACKEND_URL}/api/blackbox/evals`);
      if (evalsRes.ok) {
        const evalData = await evalsRes.json();
        const rows = evalData.results || evalData;
        if (Array.isArray(rows) && rows.length > 0) {
          setEvals(rows);
        }
      }

      const costRes = await fetch(`${BACKEND_URL}/api/blackbox/cost`);
      if (costRes.ok) {
        const cData = await costRes.json();
        setCostData(cData);
      }
    } catch {
      // Offline / recruiter preview mode keeps sample telemetry populated
    }
  };

  useEffect(() => {
    fetchTelemetry();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRunDemo = (sample: SampleCompany) => {
    clearDemoTimers();
    setActiveTab("companylens");
    setJobId(null);
    setErrorMessage(null);
    setReport(null);
    setIsDemoRun(true);
    setActiveCompany(sample.name);
    setStatus("running");
    setDemoLogs(sample.sampleLogs.slice(0, 2));
    setAgents({
      legal_scout: "running",
      finance_analyst: "pending",
      dev_scout: "pending",
    });

    const t1 = window.setTimeout(() => {
      setDemoLogs(sample.sampleLogs.slice(0, 4));
      setAgents({
        legal_scout: "complete",
        finance_analyst: "running",
        dev_scout: "running",
      });
    }, 550);

    const t2 = window.setTimeout(() => {
      setDemoLogs(sample.sampleLogs.slice(0, 6));
      setAgents({
        legal_scout: "complete",
        finance_analyst: "complete",
        dev_scout: "running",
      });
    }, 1100);

    const t3 = window.setTimeout(() => {
      setDemoLogs(sample.sampleLogs);
      setAgents({
        legal_scout: "complete",
        finance_analyst: "complete",
        dev_scout: "complete",
      });
      setStatus("complete");
      setReport(sampleToReport(sample));

      const demoTrace = buildDemoTrace(sample);
      setRuns((prev) => [
        demoTrace,
        ...prev.filter((r) => r.run_id !== demoTrace.run_id),
      ]);
      setSelectedRun(demoTrace);
    }, 1650);

    demoTimersRef.current = [t1, t2, t3];
  };

  const handleStartAnalysis = async (
    company: string,
    githubOrg?: string,
    contractFile?: File
  ) => {
    clearDemoTimers();
    setIsDemoRun(false);
    setDemoLogs([]);
    setActiveCompany(company);
    setStatus("started");
    setErrorMessage(null);
    setReport(null);

    try {
      const formData = new FormData();
      formData.append("company", company);
      if (githubOrg) formData.append("github_org", githubOrg);
      if (contractFile) formData.append("contract_file", contractFile);

      const res = await fetch(`${BACKEND_URL}/api/analyze`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to start analysis job.");
      const data = await res.json();
      setJobId(data.job_id);
    } catch (e: unknown) {
      setStatus("error");
      setErrorMessage(
        e instanceof Error
          ? `${e.message} Use a 1-click demo preset above to preview without a backend.`
          : "Could not connect to backend server. Use a 1-click demo preset above to preview."
      );
    }
  };

  useEffect(() => {
    if (!jobId || status === "complete" || status === "error") return;

    const interval = setInterval(async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/api/status/${jobId}`);
        if (res.ok) {
          const data = await res.json();
          setStatus(data.status);
          if (data.agents) setAgents(data.agents);

          if (data.status === "complete") {
            const reportRes = await fetch(`${BACKEND_URL}/api/report/${jobId}`);
            if (reportRes.ok) {
              const rData = await reportRes.json();
              setReport(rData.report);
              fetchTelemetry();
            }
          }
        }
      } catch (e) {
        console.error("Error polling job status:", e);
      }
    }, 2000);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jobId, status]);

  const handleRunEvals = async () => {
    setIsEvaluating(true);
    try {
      const res = await fetch(`${BACKEND_URL}/api/blackbox/evals/run`, {
        method: "POST",
      });
      if (res.ok) {
        const data = await res.json();
        setEvals(data.results || []);
        fetchTelemetry();
        return;
      }
    } catch {
      // Fallback simulated eval refresh when backend is offline
      await new Promise((r) => setTimeout(r, 700));
      setEvals(SAMPLE_EVALS);
    } finally {
      setIsEvaluating(false);
    }
  };

  const jumpToWorkspace = (tab?: TabType) => {
    if (tab) setActiveTab(tab);
    document.getElementById("workspace")?.scrollIntoView({ behavior: "smooth" });
  };

  const triggerHeroDemo = () => {
    const flagship = SAMPLE_COMPANIES.find((s) => s.id === "stripe") || SAMPLE_COMPANIES[0];
    jumpToWorkspace("companylens");
    handleRunDemo(flagship);
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      {/* Top Minimal Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-black/80 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <span className="blinking-dot" aria-hidden="true" />
            <span className="font-general text-base sm:text-lg font-medium tracking-tight text-white truncate">
              CompanyLens
            </span>
            <span className="hidden sm:inline font-mono text-xs text-white/45">
              / BlackBox
            </span>
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm text-white/75"
          >
            <button
              type="button"
              onClick={() => jumpToWorkspace("companylens")}
              className="hover:text-white transition-colors min-h-[44px] cursor-pointer"
            >
              Audit
            </button>
            <button
              type="button"
              onClick={() => jumpToWorkspace("traces")}
              className="hover:text-white transition-colors min-h-[44px] cursor-pointer"
            >
              Traces
            </button>
            <button
              type="button"
              onClick={() => jumpToWorkspace("evals")}
              className="hover:text-white transition-colors min-h-[44px] cursor-pointer"
            >
              Evals
            </button>
            <button
              type="button"
              onClick={() => jumpToWorkspace("cost")}
              className="hover:text-white transition-colors min-h-[44px] cursor-pointer"
            >
              Cost
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={triggerHeroDemo}
              className="min-h-[36px] px-3 rounded-full border border-white/20 text-xs font-mono text-white/90 hover:border-[#39FF14] hover:text-[#39FF14] transition-colors cursor-pointer sm:hidden whitespace-nowrap"
            >
              Demo Run
            </button>
            <span className="stamp-pass hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap">
              <Shield size={11} aria-hidden="true" />
              No Login Needed
            </span>
          </div>
        </div>
      </header>

      {/* Screen 1 — Loopstack-Inspired Editorial Hero */}
      <section className="relative min-h-[calc(100svh-4rem)] flex flex-col items-center justify-center px-5 sm:px-8 py-14 overflow-hidden border-b border-white/10">
        <AmbientField />

        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
          <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-white/65 mb-6">
            Legal · Financial · Engineering Intelligence
          </p>

          <WordReveal
            lines={["Three agents audit every", "claim before you invest"]}
            className="font-serif-display text-[2.25rem] sm:text-6xl lg:text-[4.25rem] font-normal tracking-[-0.02em] leading-[1.08] text-white mb-7"
          />

          <p className="text-base sm:text-lg text-white/70 max-w-xl leading-relaxed mb-9">
            Run a live due-diligence pipeline with zero login, inspect every
            agent trace, and review golden evaluations.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={triggerHeroDemo}
              className="loop-pill-btn w-full sm:w-auto"
              data-cursor-expand
            >
              <span className="btn-text">Watch Instant Demo</span>
              <span className="blinking-dot" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => jumpToWorkspace("companylens")}
              className="min-h-[48px] px-5 text-sm font-medium text-white/80 hover:text-[#39FF14] underline underline-offset-4 decoration-white/25 hover:decoration-[#39FF14] transition-colors cursor-pointer"
            >
              Run Custom Company
            </button>
          </div>
        </div>
      </section>

      {/* Screen 2 — Interactive CompanyLens + BlackBox Workspace */}
      <section
        id="workspace"
        className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 pt-10 sm:pt-16 flex-1 flex flex-col"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#39FF14]">
              Flight Recorder &amp; Audit Console
            </p>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-normal text-white mt-1">
              Workspace
            </h2>
          </div>
          <span className="font-mono text-xs text-white/55 px-3 py-1.5 rounded-full border border-white/12 bg-[#0a0b0a]">
            v1.0-stable
          </span>
        </div>

        <CockpitStrip
          passRate={overviewData.pass_rate}
          avgCost={overviewData.avg_cost}
          p95Latency={overviewData.p95_latency_s}
          activeAgents={overviewData.active_agents}
        />

        <DashboardTabs activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="flex-1 flex flex-col">
          {activeTab === "companylens" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
            >
              <div className="lg:col-span-5 loop-card p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif-display text-2xl font-normal text-white mb-1.5">
                    Start Company Audit
                  </h3>
                  <p className="text-xs font-mono text-white/60 mb-5 leading-relaxed">
                    Try a 1-click recruiter demo below or enter any company to
                    run the three LangGraph agents.
                  </p>

                  <AnalysisForm
                    onSubmit={handleStartAnalysis}
                    onRunDemo={handleRunDemo}
                    isLoading={status === "running" || status === "started"}
                  />
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="mt-4 p-3.5 rounded-xl bg-[#ff6b6b]/10 border border-[#ff6b6b]/40 text-[#ff6b6b] font-mono text-xs"
                  >
                    {errorMessage}
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 flex flex-col gap-6">
                {(status === "running" ||
                  status === "started" ||
                  status === "complete") && (
                  <AgentStatus
                    statuses={agents}
                    isRunning={status === "running" || status === "started"}
                  />
                )}

                {demoLogs.length > 0 && (
                  <div className="loop-card p-4 sm:p-5 bg-black">
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#39FF14]">
                        Live Execution Stream
                      </span>
                      <span className="font-mono text-[11px] text-white/50">
                        {demoLogs.length} events
                      </span>
                    </div>
                    <div className="space-y-1.5 font-mono text-xs max-h-44 overflow-y-auto">
                      {demoLogs.map((log, i) => (
                        <div
                          key={`${log.timestamp}-${i}`}
                          className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2.5 text-white/75"
                        >
                          <span className="text-white/40 shrink-0">
                            {log.timestamp}
                          </span>
                          <span className="text-[#39FF14] shrink-0">
                            [{log.agent}]
                          </span>
                          <span className="break-words">{log.message}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {report && (
                  <div className="loop-card p-5 sm:p-6 flex-1">
                    <ReportView
                      report={report}
                      company={activeCompany}
                      isDemo={isDemoRun}
                    />
                  </div>
                )}

                {!report && status === "idle" && (
                  <div className="loop-card border-dashed p-6 sm:p-12 flex-1 flex flex-col items-center justify-center text-center min-h-[300px]">
                    <div className="h-12 w-12 rounded-full bg-black border border-white/15 flex items-center justify-center text-[#39FF14] mb-4">
                      <Terminal size={22} aria-hidden="true" />
                    </div>
                    <h3 className="font-serif-display text-2xl font-normal text-white">
                      Awaiting Target Company
                    </h3>
                    <p className="text-sm text-white/65 max-w-md mx-auto mt-2 leading-relaxed">
                      Pick a 1-click demo preset (Stripe, Razorpay, Zepto) or
                      enter a company on the left to inspect a live audit.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === "overview" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="loop-card p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h3 className="font-serif-display text-xl font-normal text-white">
                  Recent Flight-Recorder Tapes
                </h3>
                <span className="font-mono text-xs text-white/55">
                  Sparkline density view
                </span>
              </div>

              <div className="space-y-3">
                {runs.map((run) => (
                  <TraceTape
                    key={run.run_id}
                    run={run}
                    density="sparkline"
                    onSelectRun={(id) => {
                      const found = runs.find((item) => item.run_id === id);
                      if (found) {
                        setSelectedRun(found);
                        setActiveTab("traces");
                      }
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "traces" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              <div className="loop-card p-4 sm:p-5 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif-display text-xl font-normal text-white">
                  Trace Explorer
                </h3>
                <span className="font-mono text-xs text-[#39FF14]">
                  Select any step marker to inspect payloads
                </span>
              </div>

              {selectedRun ? (
                <TraceTape run={selectedRun} density="full" />
              ) : runs.length > 0 ? (
                <TraceTape run={runs[0]} density="full" />
              ) : null}
            </motion.div>
          )}

          {activeTab === "evals" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <EvalTable
                evals={evals}
                onTriggerEval={handleRunEvals}
                isEvaluating={isEvaluating}
              />
            </motion.div>
          )}

          {activeTab === "cost" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <CostView data={costData} />
            </motion.div>
          )}
        </div>
      </section>

      <SiteFooter onSelectSection={setActiveTab} />
    </div>
  );
}
