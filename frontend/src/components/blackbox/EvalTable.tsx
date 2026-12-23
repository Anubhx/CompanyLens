"use client";

import React, { useState } from "react";
import { Play, ChevronDown, ChevronRight, Scale } from "lucide-react";

export interface EvalResultData {
  eval_id: string;
  case_id: string;
  agent_name: string;
  status: string;
  score: number;
  faithfulness_score: number;
  relevance_score: number;
  completeness_score: number;
  judge_reasoning: string;
  latency_ms: number;
  cost: number;
  timestamp?: string;
}

interface EvalTableProps {
  evals: EvalResultData[];
  onTriggerEval: () => void;
  isEvaluating: boolean;
}

export const EvalTable: React.FC<EvalTableProps> = ({
  evals,
  onTriggerEval,
  isEvaluating,
}) => {
  const [expandedEvalId, setExpandedEvalId] = useState<string | null>(null);

  const passedCount = evals.filter((e) => e.status === "pass").length;
  const passRate =
    evals.length > 0 ? ((passedCount / evals.length) * 100).toFixed(1) : "100.0";

  return (
    <div className="space-y-6">
      <div className="loop-card p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif-display text-2xl font-normal text-white">
            Golden Dataset Evaluations
          </h2>
          <p className="text-xs font-mono text-white/65 mt-1">
            Due-diligence test cases scored via Gemini Judge and deterministic checks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="font-mono text-xs text-right">
            <div className="text-white/55 uppercase">Pass Rate</div>
            <div className="text-lg font-semibold text-[#39FF14]">{passRate}%</div>
          </div>

          <button
            type="button"
            onClick={onTriggerEval}
            disabled={isEvaluating}
            className="loop-pill-btn"
          >
            <Play
              size={14}
              className={isEvaluating ? "animate-spin" : ""}
              aria-hidden="true"
            />
            <span>{isEvaluating ? "Evaluating" : "Run Evals"}</span>
            <span className="blinking-dot" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile card list (zero horizontal scroll at 375px) */}
      <div className="md:hidden space-y-3">
        {evals.map((item) => {
          const isExpanded = expandedEvalId === item.eval_id;
          const isPass = item.status === "pass";
          return (
            <div key={item.eval_id} className="loop-card p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className={isPass ? "stamp-pass" : "stamp-fail"}>
                    {isPass ? "PASS" : "FAIL"}
                  </span>
                  <span className="font-mono text-xs font-semibold text-white">
                    {item.case_id}
                  </span>
                </div>
                <span className="font-mono text-xs text-[#39FF14]">
                  {item.agent_name}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2 pt-2 border-t border-white/10 font-mono text-[11px]">
                <div>
                  <div className="text-white/50">Score</div>
                  <div className="text-white font-semibold mt-0.5">{item.score.toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-white/50">Faith</div>
                  <div className="text-white/85 mt-0.5">{(item.faithfulness_score * 100).toFixed(0)}%</div>
                </div>
                <div>
                  <div className="text-white/50">Rel</div>
                  <div className="text-white/85 mt-0.5">{(item.relevance_score * 100).toFixed(0)}%</div>
                </div>
                <div>
                  <div className="text-white/50">Comp</div>
                  <div className="text-white/85 mt-0.5">{(item.completeness_score * 100).toFixed(0)}%</div>
                </div>
              </div>

              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() => setExpandedEvalId(isExpanded ? null : item.eval_id)}
                className="w-full min-h-[40px] px-3 rounded-lg border border-white/12 bg-black text-xs font-mono text-white/85 hover:text-[#39FF14] flex items-center justify-between cursor-pointer"
              >
                <span>Judge Reasoning</span>
                {isExpanded ? <ChevronDown size={14} aria-hidden="true" /> : <ChevronRight size={14} aria-hidden="true" />}
              </button>

              {isExpanded && (
                <div className="p-3 rounded-lg bg-black border-l-2 border-[#39FF14] text-xs text-white/80 leading-relaxed">
                  {item.judge_reasoning}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Desktop table */}
      <div className="hidden md:block loop-card overflow-x-auto">
        <table className="w-full text-left font-mono text-xs">
          <thead className="border-b border-white/15 bg-black text-white/60 uppercase text-[11px]">
            <tr>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4">Case ID</th>
              <th className="py-3.5 px-4">Agent</th>
              <th className="py-3.5 px-4">Score</th>
              <th className="py-3.5 px-4">Faithfulness</th>
              <th className="py-3.5 px-4">Relevance</th>
              <th className="py-3.5 px-4">Completeness</th>
              <th className="py-3.5 px-4 text-right">Reasoning</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {evals.map((item) => {
              const isExpanded = expandedEvalId === item.eval_id;
              const isPass = item.status === "pass";

              return (
                <React.Fragment key={item.eval_id}>
                  <tr className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3.5 px-4">
                      <span className={isPass ? "stamp-pass" : "stamp-fail"}>
                        {isPass ? "PASS" : "FAIL"}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-white">
                      {item.case_id}
                    </td>
                    <td className="py-3.5 px-4 text-[#39FF14]">
                      {item.agent_name}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-white">
                      {item.score.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-4 text-white/75">
                      {(item.faithfulness_score * 100).toFixed(0)}%
                    </td>
                    <td className="py-3.5 px-4 text-white/75">
                      {(item.relevance_score * 100).toFixed(0)}%
                    </td>
                    <td className="py-3.5 px-4 text-white/75">
                      {(item.completeness_score * 100).toFixed(0)}%
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedEvalId(isExpanded ? null : item.eval_id)
                        }
                        className="text-white/85 hover:text-[#39FF14] inline-flex items-center gap-1 min-h-[36px] px-2 cursor-pointer"
                      >
                        <span>Details</span>
                        {isExpanded ? (
                          <ChevronDown size={14} aria-hidden="true" />
                        ) : (
                          <ChevronRight size={14} aria-hidden="true" />
                        )}
                      </button>
                    </td>
                  </tr>

                  {isExpanded && (
                    <tr>
                      <td colSpan={8} className="bg-black p-4">
                        <div className="border-l-2 border-[#39FF14] pl-3.5 space-y-1.5">
                          <div className="text-[11px] font-semibold text-[#39FF14] flex items-center gap-1.5">
                            <Scale size={13} aria-hidden="true" />
                            Judge Rubric Reasoning
                          </div>
                          <p className="text-xs text-white/80 font-sans leading-relaxed">
                            {item.judge_reasoning}
                          </p>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
