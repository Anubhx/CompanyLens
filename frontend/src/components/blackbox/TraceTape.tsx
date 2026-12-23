"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Clock, Layers } from "lucide-react";

export interface TraceStepData {
  step_id: string;
  agent_name: string;
  step_name: string;
  step_type: string;
  latency_ms: number;
  prompt_tokens?: number;
  completion_tokens?: number;
  total_tokens?: number;
  estimated_cost?: number;
  status: string;
  input_payload?: unknown;
  output_payload?: unknown;
  retrieved_context?: unknown[];
  tool_calls?: unknown[];
  error_message?: string;
}

export interface RunTraceData {
  run_id: string;
  job_id: string;
  company_name: string;
  timestamp: string;
  status: string;
  total_steps: number;
  total_latency_ms: number;
  total_tokens: number;
  total_cost: number;
  eval_status?: string;
  steps: TraceStepData[];
}

interface TraceTapeProps {
  run: RunTraceData;
  density?: "sparkline" | "compact" | "full";
  onSelectRun?: (runId: string) => void;
}

export const TraceTape: React.FC<TraceTapeProps> = ({
  run,
  density = "full",
  onSelectRun,
}) => {
  const [expandedStepId, setExpandedStepId] = useState<string | null>(null);

  const getMarkerColor = (step: TraceStepData) => {
    if (step.status === "error") return "#ff6b6b";
    if (step.status === "warn") return "#f5b731";
    return "#39FF14";
  };

  if (density === "sparkline") {
    return (
      <button
        type="button"
        onClick={() => onSelectRun && onSelectRun(run.run_id)}
        className="w-full text-left flex flex-wrap sm:flex-nowrap items-center gap-3 p-3.5 rounded-xl border border-white/12 bg-black hover:border-white/35 transition-all cursor-pointer min-h-[48px]"
      >
        <span className={run.eval_status === "fail" ? "stamp-fail" : "stamp-pass"}>
          {run.eval_status === "fail" ? "FAIL" : "PASS"}
        </span>

        <span className="font-mono text-xs text-white font-medium min-w-[96px] truncate">
          {run.company_name}
        </span>

        <div className="flex-1 min-w-[140px] flex items-center gap-1.5 px-1">
          {run.steps.map((step, idx) => (
            <React.Fragment key={step.step_id || idx}>
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: getMarkerColor(step) }}
                title={`${step.agent_name}: ${step.step_name} (${step.latency_ms}ms)`}
              />
              {idx < run.steps.length - 1 && (
                <span className="flex-1 h-px bg-white/15" />
              )}
            </React.Fragment>
          ))}
        </div>

        <span className="font-mono text-xs text-white/65 ml-auto">
          {(run.total_latency_ms / 1000).toFixed(1)}s
        </span>
      </button>
    );
  }

  return (
    <div className="loop-card p-5 sm:p-6 mb-4">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/15">
        <div className="flex flex-wrap items-center gap-3">
          <span className={run.eval_status === "fail" ? "stamp-fail" : "stamp-pass"}>
            {run.eval_status === "fail" ? "FAIL" : "PASS"}
          </span>
          <h3 className="font-serif-display text-xl font-normal text-white">
            {run.company_name}
          </h3>
          <span className="font-mono text-xs text-white/55">
            ID: {run.run_id}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-white/70">
          <span className="inline-flex items-center gap-1.5">
            <Clock size={13} className="text-[#39FF14]" aria-hidden="true" />
            {(run.total_latency_ms / 1000).toFixed(2)}s
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Layers size={13} className="text-white/60" aria-hidden="true" />
            {run.total_tokens} tokens
          </span>
          <span className="text-[#39FF14] font-semibold">
            ${run.total_cost.toFixed(4)}
          </span>
        </div>
      </div>

      {/* Horizontally scrollable flight tape on small screens */}
      <div className="my-6 overflow-x-auto pb-2">
        <div className="relative min-w-[540px] px-2">
          <div className="absolute top-[28px] left-4 right-4 h-px bg-white/20 z-0" />
          <div className="relative z-10 flex items-start justify-between gap-3">
            {run.steps.map((step, index) => {
              const isExpanded = expandedStepId === step.step_id;
              const markerBg = getMarkerColor(step);

              return (
                <button
                  key={step.step_id || index}
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() =>
                    setExpandedStepId(isExpanded ? null : step.step_id)
                  }
                  className="flex flex-col items-center group cursor-pointer min-w-[76px] min-h-[44px]"
                >
                  <span className="text-[11px] font-mono text-white/55 mb-1.5 group-hover:text-[#39FF14] transition-colors">
                    {step.latency_ms}ms
                  </span>

                  <motion.span
                    whileHover={{ scale: 1.25 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-6 h-6 rounded-full flex items-center justify-center border-2 border-black shadow-md"
                    style={{ backgroundColor: markerBg }}
                  >
                    <span className="text-[10px] font-mono font-bold text-black">
                      {index + 1}
                    </span>
                  </motion.span>

                  <span className="text-xs font-mono font-medium text-white mt-2 max-w-[96px] truncate">
                    {step.step_name}
                  </span>
                  <span className="text-[11px] font-mono text-white/55">
                    {step.agent_name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {expandedStepId && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden"
          >
            {run.steps
              .filter((s) => s.step_id === expandedStepId)
              .map((step) => (
                <div
                  key={step.step_id}
                  className="p-4 rounded-xl border border-white/15 bg-black text-xs space-y-3 font-mono"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[#39FF14] font-semibold">
                    <span className="inline-flex items-center gap-2">
                      <Terminal size={14} aria-hidden="true" />
                      Step {step.step_name} ({step.agent_name})
                    </span>
                    <span>{step.step_type.toUpperCase()}</span>
                  </div>

                  {step.input_payload !== undefined && step.input_payload !== null && (
                    <div>
                      <div className="text-white/55 text-[10px] uppercase mb-1">
                        Input Payload
                      </div>
                      <pre className="p-3 bg-[#0a0b0a] rounded-lg text-white/85 text-[11px] overflow-x-auto border border-white/10">
                        {JSON.stringify(step.input_payload, null, 2)}
                      </pre>
                    </div>
                  )}

                  {step.retrieved_context && step.retrieved_context.length > 0 && (
                    <div>
                      <div className="text-[#39FF14] text-[10px] uppercase mb-1">
                        Retrieved Context
                      </div>
                      <pre className="p-3 bg-[#0a0b0a] rounded-lg text-white/85 text-[11px] overflow-x-auto border border-[#39FF14]/20">
                        {JSON.stringify(step.retrieved_context, null, 2)}
                      </pre>
                    </div>
                  )}

                  {step.tool_calls && step.tool_calls.length > 0 && (
                    <div>
                      <div className="text-white/75 text-[10px] uppercase mb-1">
                        Executed Tool Calls
                      </div>
                      <pre className="p-3 bg-[#0a0b0a] rounded-lg text-white/85 text-[11px] overflow-x-auto border border-white/10">
                        {JSON.stringify(step.tool_calls, null, 2)}
                      </pre>
                    </div>
                  )}

                  {step.output_payload !== undefined && step.output_payload !== null && (
                    <div>
                      <div className="text-white/55 text-[10px] uppercase mb-1">
                        Step Output
                      </div>
                      <pre className="p-3 bg-[#0a0b0a] rounded-lg text-white/85 text-[11px] overflow-x-auto border border-white/10">
                        {typeof step.output_payload === "string"
                          ? step.output_payload
                          : JSON.stringify(step.output_payload, null, 2)}
                      </pre>
                    </div>
                  )}
                </div>
              ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
