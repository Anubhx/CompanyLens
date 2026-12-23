"use client";

import React from "react";

interface ScoreBadgeProps {
  score: number;
  label: string;
  size?: "sm" | "md" | "lg";
  maxScore?: number;
}

function getScoreColor(score: number): string {
  if (score >= 7.5) return "#39FF14";
  if (score >= 5.0) return "#f5b731";
  return "#ff6b6b";
}

export default function ScoreBadge({
  score,
  label,
  size = "md",
  maxScore = 10,
}: ScoreBadgeProps) {
  const color = getScoreColor(score);
  const ratio = Math.max(0, Math.min(1, score / maxScore));

  const sizes = {
    sm: { ring: 60, stroke: 3.5, fontSize: "15px", labelSize: "11px" },
    md: { ring: 84, stroke: 4, fontSize: "21px", labelSize: "12px" },
    lg: { ring: 118, stroke: 5, fontSize: "34px", labelSize: "12px" },
  };

  const s = sizes[size];
  const radius = (s.ring - s.stroke * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - ratio);

  return (
    <div className="flex flex-col items-center gap-2 font-mono">
      <div className="relative" style={{ width: s.ring, height: s.ring }}>
        <svg width={s.ring} height={s.ring} className="-rotate-90" aria-hidden="true">
          <circle
            cx={s.ring / 2}
            cy={s.ring / 2}
            r={radius}
            fill="none"
            stroke="rgba(255, 255, 255, 0.12)"
            strokeWidth={s.stroke}
          />
          <circle
            cx={s.ring / 2}
            cy={s.ring / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={s.stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 0.9s cubic-bezier(0.05, 0.9, 0.1, 1)" }}
          />
        </svg>
        <div
          className="absolute inset-0 flex items-center justify-center font-semibold"
          style={{ fontSize: s.fontSize, color }}
        >
          {score > 0 ? score.toFixed(1) : "—"}
        </div>
      </div>
      <span
        className="font-medium text-white/65 uppercase tracking-[0.08em] text-center"
        style={{ fontSize: s.labelSize }}
      >
        {label}
      </span>
    </div>
  );
}
