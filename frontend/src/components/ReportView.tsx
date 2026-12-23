"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  Building2,
  Check,
  Copy,
  GitBranch,
  Scale,
  TrendingUp,
  X,
} from "lucide-react";
import type { ExtendedReport } from "@/lib/demoTelemetry";
import ScoreBadge from "./ScoreBadge";

interface ReportViewProps {
  report: Partial<ExtendedReport>;
  company?: string;
  isDemo?: boolean;
}

function getRecommendationStyle(rec: string = "") {
  if (rec.includes("GOOD") || rec.includes("PROCEED")) {
    return {
      bg: "bg-[#39FF14]/10",
      border: "border-[#39FF14]/40",
      color: "text-[#39FF14]",
      Icon: Check,
    };
  }
  if (rec.includes("CAUTION")) {
    return {
      bg: "bg-[#f5b731]/10",
      border: "border-[#f5b731]/40",
      color: "text-[#f5b731]",
      Icon: AlertTriangle,
    };
  }
  return {
    bg: "bg-[#ff6b6b]/10",
    border: "border-[#ff6b6b]/40",
    color: "text-[#ff6b6b]",
    Icon: X,
  };
}

export default function ReportView({
  report,
  company = "Target Company",
  isDemo = false,
}: ReportViewProps) {
  const [copied, setCopied] = useState(false);
  const recStyle = getRecommendationStyle(report?.recommendation || "");
  const RecIcon = recStyle.Icon;

  const copyReport = async () => {
    const text = `CompanyLens Report — ${company}\n\nOverall Score: ${report?.overall_score}/10\nRecommendation: ${report?.recommendation}\n\n${report?.executive_summary}\n\nRed Flags:\n${(report?.red_flags || []).map((f: string) => `  - ${f}`).join("\n")}\n\nGreen Flags:\n${(report?.green_flags || []).map((f: string) => `  + ${f}`).join("\n")}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-white/15">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#39FF14]">
              Verified Synthesis
            </p>
            {isDemo && (
              <span className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-white/20 text-white/75">
                Sample Demo Run
              </span>
            )}
          </div>
          <h2 className="font-serif-display text-2xl sm:text-3xl font-normal text-white mt-1 break-words">
            Due Diligence Report: {company}
          </h2>
        </div>

        <button
          type="button"
          onClick={copyReport}
          className="min-h-[44px] px-4 py-2 rounded-full border border-white/20 bg-black text-xs font-mono text-white hover:border-[#39FF14] hover:text-[#39FF14] transition-colors inline-flex items-center gap-2 cursor-pointer"
        >
          {copied ? (
            <>
              <Check size={14} aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy size={14} aria-hidden="true" />
              Copy Report
            </>
          )}
        </button>
      </div>

      {/* Overall Score + Recommendation */}
      <div className="p-5 sm:p-6 rounded-2xl bg-black border border-white/15 flex flex-col sm:flex-row items-center gap-6">
        <ScoreBadge
          score={report?.overall_score || 8.5}
          label="Overall Score"
          size="lg"
        />
        <div className="flex-1 min-w-0 space-y-3 text-center sm:text-left">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono font-semibold ${recStyle.bg} ${recStyle.border} ${recStyle.color}`}
          >
            <RecIcon size={13} aria-hidden="true" />
            <span>{report?.recommendation || "PROCEED WITH CAUTION"}</span>
          </div>
          <p className="text-sm text-white/80 leading-relaxed">
            {report?.executive_summary ||
              "Multi-agent synthesis complete. Review individual agent findings below."}
          </p>
        </div>
      </div>

      {/* Corporate Registry / MCA Summary (when available) */}
      {report?.mca_summary && (
        <div className="p-4 sm:p-5 rounded-2xl bg-black border border-white/12 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-general font-medium uppercase tracking-[0.06em] text-white">
              <Building2 size={14} className="text-[#39FF14]" aria-hidden="true" />
              Corporate Registry Filing
            </span>
            <span className="stamp-pass">{report.mca_summary.status}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono pt-1">
            <div>
              <div className="text-white/50">Jurisdiction</div>
              <div className="text-white/85 mt-0.5">{report.mca_summary.roc_office}</div>
            </div>
            <div>
              <div className="text-white/50">Paid-Up Capital</div>
              <div className="text-white/85 mt-0.5">{report.mca_summary.paid_up_capital_formatted}</div>
            </div>
            <div>
              <div className="text-white/50">Leadership</div>
              <div className="text-white/85 mt-0.5">
                {report.mca_summary.directors.map((d) => d.name).join(", ")}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3 Agent Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-black border border-white/12 space-y-3">
          <div className="flex items-center gap-2 text-xs font-general font-medium uppercase tracking-[0.06em] text-[#39FF14]">
            <Scale size={14} aria-hidden="true" />
            Legal Scout
          </div>
          <div className="text-xs font-mono text-white/80">
            Risk Level:{" "}
            <span className="text-[#39FF14] font-semibold">
              {report?.legal_summary?.risk_level || "LOW"}
            </span>
          </div>
          {report?.legal_summary?.top_concerns && (
            <ul className="text-xs text-white/65 space-y-1.5 pt-1">
              {report.legal_summary.top_concerns
                .slice(0, 3)
                .map((c: string, idx: number) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-[#39FF14]" aria-hidden="true">
                      •
                    </span>
                    <span>{c}</span>
                  </li>
                ))}
            </ul>
          )}
        </div>

        <div className="p-4 rounded-2xl bg-black border border-white/12 space-y-3">
          <div className="flex items-center gap-2 text-xs font-general font-medium uppercase tracking-[0.06em] text-white">
            <TrendingUp size={14} aria-hidden="true" />
            Finance Analyst
          </div>
          <ScoreBadge
            score={report?.financial_summary?.health_score || 8.2}
            label="Health Score"
            size="sm"
          />
          {report?.financial_summary?.key_signals && (
            <ul className="text-xs text-white/65 space-y-1.5 pt-1">
              {report.financial_summary.key_signals
                .slice(0, 3)
                .map((s: string, idx: number) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-white/50" aria-hidden="true">
                      •
                    </span>
                    <span>{s}</span>
                  </li>
                ))}
            </ul>
          )}
        </div>

        <div className="p-4 rounded-2xl bg-black border border-white/12 space-y-3">
          <div className="flex items-center gap-2 text-xs font-general font-medium uppercase tracking-[0.06em] text-[#39FF14]">
            <GitBranch size={14} aria-hidden="true" />
            Dev Scout
          </div>
          <ScoreBadge
            score={report?.engineering_summary?.eng_score || 9.1}
            label="Eng Score"
            size="sm"
          />
          {report?.engineering_summary?.highlights && (
            <ul className="text-xs text-white/65 space-y-1.5 pt-1">
              {report.engineering_summary.highlights
                .slice(0, 3)
                .map((h: string, idx: number) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-[#39FF14]" aria-hidden="true">
                      •
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
            </ul>
          )}
        </div>
      </div>

      {/* Red & Green Flags */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-black border border-white/12">
          <h3 className="font-general text-xs font-medium uppercase tracking-[0.08em] text-[#ff6b6b] mb-3 flex items-center gap-1.5">
            <AlertTriangle size={14} aria-hidden="true" />
            Red Flags Detected
          </h3>
          <ul className="space-y-2 text-xs text-white/75">
            {(report?.red_flags || ["No major red flags detected."]).map(
              (flag: string, idx: number) => (
                <li
                  key={idx}
                  className="p-2.5 rounded-lg bg-[#ff6b6b]/10 border-l-2 border-[#ff6b6b]"
                >
                  {flag}
                </li>
              )
            )}
          </ul>
        </div>

        <div className="p-4 rounded-2xl bg-black border border-white/12">
          <h3 className="font-general text-xs font-medium uppercase tracking-[0.08em] text-[#39FF14] mb-3 flex items-center gap-1.5">
            <Check size={14} aria-hidden="true" />
            Green Flags Verified
          </h3>
          <ul className="space-y-2 text-xs text-white/75">
            {(
              report?.green_flags || [
                "Strong financial and engineering backing.",
              ]
            ).map((flag: string, idx: number) => (
              <li
                key={idx}
                className="p-2.5 rounded-lg bg-[#39FF14]/10 border-l-2 border-[#39FF14]"
              >
                {flag}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
