"use client";

import React, { useState, useRef } from "react";
import { ArrowRight, FileText, Upload, Sparkles, Building2, ExternalLink, Zap } from "lucide-react";
import { SAMPLE_COMPANIES, SampleCompany } from "@/lib/sampleData";

interface AnalysisFormProps {
  onSubmit: (company: string, githubOrg?: string, contractFile?: File) => void;
  onSelectSample?: (sample: SampleCompany) => void;
  isLoading: boolean;
}

export default function AnalysisForm({ onSubmit, onSelectSample, isLoading }: AnalysisFormProps) {
  const [company, setCompany] = useState("");
  const [githubOrg, setGithubOrg] = useState("");
  const [contractFile, setContractFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim()) return;
    onSubmit(company.trim(), githubOrg.trim() || undefined, contractFile || undefined);
  };

  const handleChooseSample = (sample: SampleCompany) => {
    setCompany(sample.name);
    setGithubOrg(sample.githubOrg || "");
    if (onSelectSample) {
      onSelectSample(sample);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 font-body">
      {/* 1-Click Sample Company Selector */}
      <div className="space-y-2.5 pb-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-mono font-bold text-[var(--color-telemetry)] flex items-center gap-1.5 uppercase tracking-wider">
            <Sparkles size={13} />
            TRY SAMPLE ENTERPRISES ($0 COST)
          </label>
          <span className="text-[10px] font-mono text-[var(--color-bone-muted)]">
            NO API KEYS REQUIRED
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2">
          {SAMPLE_COMPANIES.map((sample) => (
            <div
              key={sample.id}
              onClick={() => handleChooseSample(sample)}
              className="group p-2.5 rounded bg-[var(--color-ink)] border border-[var(--color-kraft-subtle)] hover:border-[var(--color-telemetry)] cursor-pointer transition-all flex items-center justify-between"
            >
              <div className="space-y-0.5 min-w-0 pr-2">
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-xs text-[var(--color-bone)] group-hover:text-[var(--color-telemetry)] transition-colors truncate">
                    {sample.brand}
                  </span>
                  <span className="px-1.5 py-0.2 rounded text-[9px] font-mono bg-[rgba(232,163,61,0.1)] text-[var(--color-telemetry)] border border-[rgba(232,163,61,0.3)]">
                    {sample.badge}
                  </span>
                </div>
                <p className="text-[10px] font-mono text-[var(--color-bone-muted)] line-clamp-1">
                  {sample.name}
                </p>
              </div>

              <button
                type="button"
                className="px-2.5 py-1 rounded text-[10px] font-mono font-bold bg-[var(--color-ink-card)] border border-[var(--color-kraft-subtle)] text-[var(--color-bone)] group-hover:bg-[var(--color-telemetry)] group-hover:text-[var(--color-ink)] transition-all whitespace-nowrap flex items-center gap-1"
              >
                <Zap size={10} />
                1-CLICK TEST
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="relative flex py-1 items-center">
        <div className="flex-grow border-t border-[var(--color-kraft-subtle)]"></div>
        <span className="flex-shrink mx-3 text-[10px] font-mono text-[var(--color-bone-muted)] uppercase">
          Or Enter Target Details
        </span>
        <div className="flex-grow border-t border-[var(--color-kraft-subtle)]"></div>
      </div>

      {/* Target Company Name */}
      <div>
        <label className="block text-xs font-mono font-bold text-[var(--color-bone-muted)] mb-2 uppercase tracking-wider">
          TARGET COMPANY NAME / CIN <span className="text-[var(--color-redaction)]">*</span>
        </label>
        <input
          type="text"
          className="input-under"
          placeholder="e.g. Zepto, Razorpay, Stripe, or 21-digit CIN"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          required
          id="company-name-input"
        />
      </div>

      {/* GitHub Org */}
      <div>
        <label className="block text-xs font-mono font-bold text-[var(--color-bone-muted)] mb-2 uppercase tracking-wider">
          GITHUB ORGANIZATION <span className="text-[var(--color-bone-muted)] font-normal lowercase">(optional)</span>
        </label>
        <input
          type="text"
          className="input-under font-mono text-xs"
          placeholder="e.g. razorpay, stripe, zepto-inc"
          value={githubOrg}
          onChange={(e) => setGithubOrg(e.target.value)}
          id="github-org-input"
        />
      </div>

      {/* Contract PDF Upload */}
      <div>
        <label className="block text-xs font-mono font-bold text-[var(--color-bone-muted)] mb-2 uppercase tracking-wider">
          CONTRACT PDF FOR LEGAL SCOUT <span className="text-[var(--color-bone-muted)] font-normal lowercase">(optional)</span>
        </label>
        <div
          onClick={() => fileInputRef.current?.click()}
          id="contract-upload"
          className={`p-4 rounded border border-dashed text-center cursor-pointer transition-all ${
            contractFile
              ? "border-[var(--color-verdigris)] bg-[rgba(76,122,102,0.1)]"
              : "border-[var(--color-kraft-subtle)] bg-[var(--color-ink)] hover:border-[var(--color-kraft)]"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={(e) => setContractFile(e.target.files?.[0] || null)}
          />
          {contractFile ? (
            <div className="flex flex-col items-center gap-1 font-mono text-xs">
              <FileText className="text-[var(--color-verdigris)]" size={24} />
              <span className="text-[var(--color-verdigris)] font-bold">{contractFile.name}</span>
              <span
                className="text-[var(--color-bone-muted)] text-[10px] hover:underline"
                onClick={(e) => {
                  e.stopPropagation();
                  setContractFile(null);
                }}
              >
                Remove contract
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1 font-mono text-xs">
              <Upload className="text-[var(--color-kraft)] opacity-70" size={20} />
              <span className="text-[var(--color-bone)] font-medium">Drop contract PDF or click to attach</span>
              <span className="text-[var(--color-bone-muted)] text-[10px]">RAG clause risk &amp; indemnification analysis</span>
            </div>
          )}
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={!company.trim() || isLoading}
        className="btn-telemetry w-full flex items-center justify-center gap-2 mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
        id="analyze-button"
      >
        {isLoading ? (
          <>
            <span className="w-2 h-2 rounded-full bg-[var(--color-ink)] animate-ping" />
            ANALYZING SWARM...
          </>
        ) : (
          <>
            RUN DUE DILIGENCE AUDIT
            <ArrowRight size={16} />
          </>
        )}
      </button>
    </form>
  );
}
