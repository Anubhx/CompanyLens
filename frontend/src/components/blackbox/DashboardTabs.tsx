"use client";

import React from "react";
import { motion } from "framer-motion";

export type TabType = "companylens" | "overview" | "traces" | "evals" | "cost";

interface DashboardTabsProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const DashboardTabs: React.FC<DashboardTabsProps> = ({
  activeTab,
  onTabChange,
}) => {
  const tabs: { id: TabType; label: string }[] = [
    { id: "companylens", label: "Due Diligence" },
    { id: "overview", label: "Overview" },
    { id: "traces", label: "Traces" },
    { id: "evals", label: "Golden Evals" },
    { id: "cost", label: "Cost & Latency" },
  ];

  return (
    <div
      role="tablist"
      aria-label="CompanyLens workspace sections"
      className="flex items-center gap-1 sm:gap-2 border-b border-white/15 mb-6 overflow-x-auto no-scrollbar"
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onTabChange(tab.id)}
            className={`relative shrink-0 min-h-[44px] px-4 py-2.5 rounded-t-lg text-sm font-medium tracking-wide transition-colors cursor-pointer ${
              isActive
                ? "text-white"
                : "text-white/60 hover:text-white/90"
            }`}
          >
            {tab.label}
            {isActive && (
              <motion.span
                layoutId="loopstack-active-tab"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-[#39FF14]"
              />
            )}
          </button>
        );
      })}
    </div>
  );
};
