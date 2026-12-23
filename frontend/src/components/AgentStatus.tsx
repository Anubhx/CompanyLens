"use client";

import React from "react";
import { Scale, TrendingUp, GitBranch, Check, X } from "lucide-react";

interface AgentStatusProps {
  statuses: { legal_scout: string; finance_analyst: string; dev_scout: string };
  isRunning?: boolean;
}

const agentConfig = [
  {
    key: "legal_scout" as const,
    name: "Legal Scout",
    icon: Scale,
    description: "Contract clause & liability audit",
  },
  {
    key: "finance_analyst" as const,
    name: "Finance Analyst",
    icon: TrendingUp,
    description: "Financial signals & market search",
  },
  {
    key: "dev_scout" as const,
    name: "Dev Scout",
    icon: GitBranch,
    description: "GitHub engineering velocity",
  },
];

function getStatusInfo(status: string) {
  switch (status) {
    case "running":
      return {
        label: "Running",
        textColor: "text-[#39FF14]",
        border: "border-[#39FF14]/45",
        bg: "bg-[#39FF14]/10",
        pulse: true,
      };
    case "complete":
      return {
        label: "Complete",
        textColor: "text-[#39FF14]",
        border: "border-[#39FF14]/40",
        bg: "bg-[#39FF14]/10",
        pulse: false,
      };
    case "skipped":
      return {
        label: "Skipped",
        textColor: "text-white/60",
        border: "border-white/15",
        bg: "bg-white/5",
        pulse: false,
      };
    case "error":
      return {
        label: "Error",
        textColor: "text-[#ff6b6b]",
        border: "border-[#ff6b6b]/40",
        bg: "bg-[#ff6b6b]/10",
        pulse: false,
      };
    default:
      return {
        label: "Queued",
        textColor: "text-white/65",
        border: "border-white/15",
        bg: "bg-white/5",
        pulse: false,
      };
  }
}

export default function AgentStatus({ statuses, isRunning }: AgentStatusProps) {
  return (
    <div className="loop-card p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-general text-sm font-medium uppercase tracking-[0.08em] text-white">
          Agent Pipeline
        </h3>
        <span className="inline-flex items-center gap-2 font-mono text-xs text-[#39FF14]">
          {isRunning && <span className="blinking-dot" aria-hidden="true" />}
          {isRunning ? "Orchestrating agents" : "Pipeline complete"}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {agentConfig.map((agent) => {
          const status = statuses[agent.key] || "pending";
          const info = getStatusInfo(status);
          const Icon = agent.icon;

          return (
            <div
              key={agent.key}
              className="p-4 rounded-xl bg-black border border-white/12 flex flex-col items-start justify-between gap-3"
            >
              <div className="flex items-center gap-2.5">
                <span className="h-8 w-8 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white/85">
                  <Icon size={15} aria-hidden="true" />
                </span>
                <span className="font-general font-medium text-sm text-white">
                  {agent.name}
                </span>
              </div>

              <p className="text-xs text-white/65 leading-relaxed">
                {agent.description}
              </p>

              <div
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-mono font-medium ${info.bg} ${info.border} ${info.textColor}`}
              >
                {status === "complete" ? (
                  <Check size={12} aria-hidden="true" />
                ) : status === "error" ? (
                  <X size={12} aria-hidden="true" />
                ) : (
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      info.pulse ? "bg-[#39FF14] animate-ping" : "bg-current"
                    }`}
                  />
                )}
                {info.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
