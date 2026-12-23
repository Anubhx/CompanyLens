"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { ArrowLeft, AlertTriangle, Shield } from "lucide-react";
import { getStatus, getReport } from "@/lib/api";
import type { AgentStatuses } from "@/lib/api";
import { SAMPLE_COMPANIES } from "@/lib/sampleData";
import { sampleToReport, type ExtendedReport } from "@/lib/demoTelemetry";
import AgentStatus from "@/components/AgentStatus";
import ReportView from "@/components/ReportView";
import { SiteFooter } from "@/components/loopstack/SiteFooter";

export default function ReportPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const jobId = params.id as string;
  const demoSample = jobId.startsWith("demo-")
    ? SAMPLE_COMPANIES.find((s) => `demo-${s.id}` === jobId)
    : undefined;
  const company =
    searchParams.get("company") || demoSample?.name || "Company";

  const [status, setStatus] = useState<string>(
    demoSample ? "complete" : "started"
  );
  const [agents, setAgents] = useState<AgentStatuses>(
    demoSample
      ? {
          legal_scout: "complete",
          finance_analyst: "complete",
          dev_scout: "complete",
        }
      : {
          legal_scout: "pending",
          finance_analyst: "pending",
          dev_scout: "pending",
        }
  );
  const [report, setReport] = useState<ExtendedReport | null>(
    demoSample ? sampleToReport(demoSample) : null
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (demoSample) return;
    let cancelled = false;

    const poll = async () => {
      if (cancelled) return;
      try {
        const statusRes = await getStatus(jobId);
        if (cancelled) return;
        setStatus(statusRes.status);
        setAgents(statusRes.agents);

        if (statusRes.status === "complete") {
          const reportRes = await getReport(jobId);
          if (!cancelled && reportRes.report) {
            setReport(reportRes.report);
          }
          return;
        }

        if (statusRes.status === "error") {
          setError("Analysis encountered an error. Please try again.");
          return;
        }

        if (!cancelled) {
          setTimeout(poll, 2000);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to check status");
        }
      }
    };

    poll();
    return () => {
      cancelled = true;
    };
  }, [jobId, demoSample]);

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-black/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-[#39FF14] transition-colors min-h-[44px]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Workspace</span>
          </Link>

          <span className="stamp-pass inline-flex items-center gap-1.5">
            <Shield size={11} aria-hidden="true" />
            {demoSample ? `Demo · ${demoSample.brand}` : `Run ${jobId.slice(0, 8)}`}
          </span>
        </div>
      </header>

      <div className="max-w-5xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-14 flex-1 space-y-6">
        <AgentStatus
          statuses={agents}
          isRunning={status === "running" || status === "started"}
        />

        {(status === "running" || status === "started") && (
          <div className="loop-card p-8 text-center flex flex-col items-center gap-4">
            <div className="w-8 h-8 rounded-full border-2 border-white/15 border-t-[#39FF14] animate-spin" />
            <p className="font-mono text-sm text-white/70">
              Agents analyzing <strong className="text-white">{company}</strong>...
            </p>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="loop-card p-6 text-center border-[#ff6b6b]/45 bg-[#ff6b6b]/10 space-y-4"
          >
            <p className="font-mono text-sm text-[#ff6b6b] inline-flex items-center gap-2">
              <AlertTriangle size={16} aria-hidden="true" />
              {error}
            </p>
            <div>
              <Link href="/" className="loop-pill-btn">
                Return to Workspace
              </Link>
            </div>
          </div>
        )}

        {report && (
          <div className="loop-card p-5 sm:p-8">
            <ReportView
              report={report}
              company={company}
              isDemo={Boolean(demoSample)}
            />
          </div>
        )}
      </div>

      <SiteFooter />
    </div>
  );
}
