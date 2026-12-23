"use client";

import React from "react";
import { ShieldCheck, DollarSign, Clock, Cpu } from "lucide-react";

interface CockpitStripProps {
  passRate: number;
  avgCost: number;
  p95Latency: number;
  activeAgents: number;
}

export const CockpitStrip: React.FC<CockpitStripProps> = ({
  passRate,
  avgCost,
  p95Latency,
  activeAgents,
}) => {
  const items = [
    {
      label: "System Pass Rate",
      value: `${passRate.toFixed(1)}%`,
      icon: ShieldCheck,
      accent: true,
    },
    {
      label: "Avg Cost / Audit",
      value: `$${avgCost.toFixed(3)}`,
      icon: DollarSign,
      accent: false,
    },
    {
      label: "P95 Latency",
      value: `${p95Latency.toFixed(1)}s`,
      icon: Clock,
      accent: false,
    },
    {
      label: "Active Agents",
      value: `${activeAgents} Online`,
      icon: Cpu,
      accent: true,
    },
  ];

  return (
    <section aria-label="Telemetry overview" className="mb-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="loop-card loop-card-interactive px-4 py-4 flex items-center gap-3.5"
            >
              <div
                className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 border ${
                  item.accent
                    ? "bg-[#39FF14]/10 border-[#39FF14]/30 text-[#39FF14]"
                    : "bg-white/5 border-white/15 text-white/85"
                }`}
              >
                <Icon size={18} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-mono uppercase tracking-[0.08em] text-white/60 truncate">
                  {item.label}
                </div>
                <div
                  className={`text-xl font-mono font-semibold mt-0.5 ${
                    item.accent ? "text-[#39FF14]" : "text-white"
                  }`}
                >
                  {item.value}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
