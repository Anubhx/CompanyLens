"use client";

import React, { useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Shield, Activity, CheckCircle2, AlertCircle, Clock, Zap } from "lucide-react";

export interface LogEntry {
  timestamp: string;
  agent: string;
  message: string;
  level?: string;
}

interface AgentStatusProps {
  statuses: {
    legal_scout?: string;
    finance_analyst?: string;
    dev_scout?: string;
    mca_scout?: string;
  };
  isRunning?: boolean;
  logs?: LogEntry[];
}

const agentConfig = [
  {
    key: "finance_analyst" as const,
    name: "Finance Analyst",
    icon: "📊",
    description: "Tavily search & market health",
    color: "var(--color-kraft)",
    tag: "FINANCE",
  },
  {
    key: "dev_scout" as const,
    name: "Dev Scout",
    icon: "💻",
    description: "GitHub engineering telemetry",
    color: "var(--color-verdigris)",
    tag: "DEV",
  },
  {
    key: "legal_scout" as const,
    name: "Legal Scout",
    icon: "📋",
    description: "Contract RAG & liability clauses",
    color: "var(--color-telemetry)",
    tag: "LEGAL",
  },
  {
    key: "mca_scout" as const,
    name: "MCA / RoC Scout",
    icon: "🏛️",
    description: "Indian CIN, RoC & DIN heuristics",
    color: "var(--color-bone)",
    tag: "MCA",
  },
];

function getStatusBadge(status: string = "pending") {
  switch (status) {
    case "running":
      return {
        label: "RUNNING",
        color: "var(--color-telemetry)",
        bg: "rgba(232, 163, 61, 0.15)",
        border: "var(--color-telemetry)",
        pulse: true,
      };
    case "complete":
      return {
        label: "VERIFIED ✓",
        color: "var(--color-verdigris)",
        bg: "rgba(76, 175, 125, 0.15)",
        border: "var(--color-verdigris)",
        pulse: false,
      };
    case "skipped":
      return {
        label: "SKIPPED",
        color: "var(--color-bone-muted)",
        bg: "rgba(100, 100, 110, 0.1)",
        border: "var(--color-kraft-subtle)",
        pulse: false,
      };
    case "error":
      return {
        label: "ERROR ✗",
        color: "var(--color-redaction)",
        bg: "rgba(225, 75, 60, 0.15)",
        border: "var(--color-redaction)",
        pulse: false,
      };
    default:
      return {
        label: "PENDING",
        color: "var(--color-bone-muted)",
        bg: "rgba(60, 60, 70, 0.1)",
        border: "var(--color-kraft-subtle)",
        pulse: false,
      };
  }
}

export default function AgentStatus({ statuses, isRunning, logs = [] }: AgentStatusProps) {
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logs terminal
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  // Compute swarm completion percentage
  const totalAgents = agentConfig.length;
  const completedCount = agentConfig.filter(
    (a) => (statuses as any)[a.key] === "complete" || (statuses as any)[a.key] === "skipped"
  ).length;
  const progressPercent = Math.round((completedCount / totalAgents) * 100);

  return (
    <div className="binder-card p-5 border-[var(--color-kraft-subtle)] bg-[var(--color-ink-card)] space-y-5 font-body">
      {/* Top Header with Progress Bar */}
      <div className="space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${isRunning ? "bg-[var(--color-telemetry)] animate-ping" : "bg-[var(--color-verdigris)]"}`} />
            <h3 className="font-display font-bold text-sm text-[var(--color-bone)] uppercase tracking-wider">
              AGENT SWARM ORCHESTRATION
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[var(--color-bone-muted)]">
              SWARM PROGRESS: <span className="text-[var(--color-telemetry)] font-bold">{progressPercent}%</span>
            </span>
            <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-[var(--color-ink)] border border-[var(--color-kraft-subtle)] text-[var(--color-bone)]">
              {isRunning ? "STREAMING SSE ACTIVE" : "SYNTHESIS LOCKED"}
            </span>
          </div>
        </div>

        {/* Animated Progress Bar */}
        <div className="w-full bg-[var(--color-ink)] rounded-full h-1.5 overflow-hidden border border-[var(--color-kraft-subtle)]">
          <motion.div
            className="h-full bg-gradient-to-r from-[var(--color-kraft)] via-[var(--color-telemetry)] to-[var(--color-verdigris)]"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>

      {/* 4 Parallel Agent Status Badges Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {agentConfig.map((agent) => {
          const status = (statuses as any)[agent.key] || "pending";
          const badge = getStatusBadge(status);

          return (
            <motion.div
              key={agent.key}
              className={`p-3.5 rounded bg-[var(--color-ink)] border transition-all flex flex-col items-center text-center space-y-1.5 relative overflow-hidden ${
                status === "running"
                  ? "border-[var(--color-telemetry)] shadow-[0_0_12px_rgba(232,163,61,0.15)]"
                  : status === "complete"
                  ? "border-[var(--color-verdigris)]"
                  : "border-[var(--color-kraft-subtle)]"
              }`}
              whileHover={{ scale: 1.02 }}
            >
              {status === "running" && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-[var(--color-telemetry)] animate-pulse" />
              )}
              <span className="text-xl">{agent.icon}</span>
              <span className="font-display font-bold text-xs text-[var(--color-bone)] tracking-wide">
                {agent.name}
              </span>
              <span className="font-mono text-[10px] text-[var(--color-bone-muted)] line-clamp-1">
                {agent.description}
              </span>

              {/* Status Badge */}
              <div
                className="mt-1 flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold"
                style={{
                  backgroundColor: badge.bg,
                  color: badge.color,
                  border: `1px solid ${badge.border}`,
                }}
              >
                {badge.pulse && <span className="w-1.5 h-1.5 rounded-full animate-ping" style={{ backgroundColor: badge.color }} />}
                {badge.label}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Real-time Streaming Logs Terminal (SSE) */}
      <div className="rounded border border-[var(--color-kraft-subtle)] bg-[var(--color-ink)] overflow-hidden">
        <div className="px-3 py-2 bg-[var(--color-ink-card)] border-b border-[var(--color-kraft-subtle)] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal size={12} className="text-[var(--color-telemetry)]" />
            <span className="font-mono text-[11px] font-bold text-[var(--color-bone)] uppercase tracking-wider">
              REAL-TIME AGENT TELEMETRY STREAM (SSE)
            </span>
          </div>
          <span className="font-mono text-[10px] text-[var(--color-bone-muted)]">
            {logs.length} EVENTS RECORDED
          </span>
        </div>

        <div className="p-3 font-mono text-[11px] max-h-44 overflow-y-auto space-y-1.5 scrollbar-thin">
          {logs.length === 0 ? (
            <div className="text-[var(--color-bone-muted)] text-[10px] italic py-2">
              Waiting for agent stream events... Stand by for parallel dispatch logs.
            </div>
          ) : (
            logs.map((log, idx) => {
              const isError = log.level === "ERROR";
              return (
                <div key={idx} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-[var(--color-bone-muted)] text-[10px] select-none opacity-60">
                    {log.timestamp || "00:00:00"}
                  </span>
                  <span
                    className={`font-bold px-1 rounded text-[9px] uppercase ${
                      log.agent === "finance_analyst"
                        ? "text-[var(--color-kraft)] bg-[rgba(201,178,124,0.1)]"
                        : log.agent === "dev_scout"
                        ? "text-[var(--color-verdigris)] bg-[rgba(76,175,125,0.1)]"
                        : log.agent === "legal_scout"
                        ? "text-[var(--color-telemetry)] bg-[rgba(232,163,61,0.1)]"
                        : log.agent === "mca_scout"
                        ? "text-[var(--color-bone)] bg-[rgba(244,244,246,0.1)]"
                        : "text-[var(--color-telemetry)] bg-[rgba(232,163,61,0.1)]"
                    }`}
                  >
                    [{log.agent.toUpperCase().replace("_ANALYST", "").replace("_SCOUT", "")}]
                  </span>
                  <span className={isError ? "text-[var(--color-redaction)] font-bold" : "text-[var(--color-bone)]"}>
                    {log.message}
                  </span>
                </div>
              );
            })
          )}
          <div ref={terminalEndRef} />
        </div>
      </div>
    </div>
  );
}
