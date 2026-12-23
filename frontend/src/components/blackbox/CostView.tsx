"use client";

import React from "react";
import { DollarSign, Clock, Zap } from "lucide-react";

export interface AgentCostMetric {
  agent_name: string;
  cost: number;
  tokens: number;
  avg_latency_s: number;
}

export interface CostViewData {
  total_cost: number;
  avg_cost_per_query: number;
  per_agent: AgentCostMetric[];
  daily_trend: { day: string; legal: number; finance: number; dev: number }[];
}

interface CostViewProps {
  data: CostViewData;
}

export const CostView: React.FC<CostViewProps> = ({ data }) => {
  const maxCost = Math.max(
    ...data.per_agent.map((a) => a.cost),
    0.01
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="loop-card p-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase text-white/60 mb-1.5">
            <DollarSign size={14} className="text-[#39FF14]" aria-hidden="true" />
            Total Cumulative Cost
          </div>
          <div className="text-2xl font-mono font-semibold text-[#39FF14]">
            ${data.total_cost.toFixed(2)}
          </div>
          <div className="text-xs text-white/55 mt-1">
            Gemini API usage across all 3 agents
          </div>
        </div>

        <div className="loop-card p-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase text-white/60 mb-1.5">
            <Zap size={14} className="text-[#39FF14]" aria-hidden="true" />
            Avg Cost / Audit
          </div>
          <div className="text-2xl font-mono font-semibold text-white">
            ${data.avg_cost_per_query.toFixed(3)}
          </div>
          <div className="text-xs text-white/55 mt-1">
            Target budget under $0.05 per company audit
          </div>
        </div>

        <div className="loop-card p-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase text-white/60 mb-1.5">
            <Clock size={14} className="text-white/75" aria-hidden="true" />
            Mean Execution Latency
          </div>
          <div className="text-2xl font-mono font-semibold text-white">
            2.1s
          </div>
          <div className="text-xs text-white/55 mt-1">
            Non-blocking async telemetry capture
          </div>
        </div>
      </div>

      <div className="loop-card p-5 sm:p-6">
        <h3 className="font-serif-display text-xl font-normal text-white mb-5">
          Per-Agent Cost and Token Consumption
        </h3>
        <div className="space-y-4">
          {data.per_agent.map((agent) => {
            const pct = Math.min(100, (agent.cost / maxCost) * 100);
            return (
              <div
                key={agent.agent_name}
                className="p-4 rounded-xl bg-black border border-white/12 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="font-general font-medium text-white">
                    {agent.agent_name}
                  </span>
                  <span className="font-mono font-semibold text-[#39FF14]">
                    ${agent.cost.toFixed(2)}
                  </span>
                </div>

                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-[#39FF14] rounded-full transition-all duration-700"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="flex flex-wrap justify-between gap-2 text-xs font-mono text-white/60 pt-0.5">
                  <span>{agent.tokens.toLocaleString()} tokens processed</span>
                  <span>Avg latency: {agent.avg_latency_s.toFixed(1)}s</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
