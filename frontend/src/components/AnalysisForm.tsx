"use client";

import React, { useState, useRef } from "react";
import { ArrowRight, FileText, Sparkles, Upload, X } from "lucide-react";
import { SAMPLE_COMPANIES, type SampleCompany } from "@/lib/sampleData";

interface AnalysisFormProps {
  onSubmit: (company: string, githubOrg?: string, contractFile?: File) => void;
  onRunDemo?: (sample: SampleCompany) => void;
  isLoading: boolean;
}

export default function AnalysisForm({
  onSubmit,
  onRunDemo,
  isLoading,
}: AnalysisFormProps) {
  const [company, setCompany] = useState("");
  const [githubOrg, setGithubOrg] = useState("");
  const [contractFile, setContractFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim()) return;
    onSubmit(company.trim(), githubOrg.trim() || undefined, contractFile || undefined);
  };

  const handleDrop = (e: React.DragEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.name.toLowerCase().endsWith(".pdf")) {
      setContractFile(file);
    }
  };

  const triggerDemo = (sample: SampleCompany) => {
    setCompany(sample.brand);
    setGithubOrg(sample.githubOrg || "");
    setContractFile(null);
    onRunDemo?.(sample);
  };

  return (
    <div className="space-y-6">
      {onRunDemo && (
        <div className="p-3.5 rounded-xl bg-black border border-white/15 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.08em] text-[#39FF14]">
              <Sparkles size={12} aria-hidden="true" />
              Instant Demo Run (No Login)
            </span>
            <span className="font-mono text-[10px] text-white/50">1-Click</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {SAMPLE_COMPANIES.map((sample) => (
              <button
                key={sample.id}
                type="button"
                disabled={isLoading}
                onClick={() => triggerDemo(sample)}
                className="min-h-[40px] px-2.5 py-1.5 rounded-lg border border-white/15 bg-[#0a0b0a] hover:border-[#39FF14] hover:text-[#39FF14] text-xs font-mono text-white/90 transition-colors cursor-pointer disabled:opacity-50 truncate"
                title={sample.description}
              >
                {sample.brand}
              </button>
            ))}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="company-name-input"
            className="block text-xs font-mono uppercase tracking-[0.08em] text-white/75 mb-2"
          >
            Target Company <span className="text-[#39FF14]">*</span>
          </label>
          <input
            type="text"
            className="input-under"
            placeholder="e.g. Stripe, Notion, Vercel"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            required
            id="company-name-input"
          />
        </div>

        <div>
          <label
            htmlFor="github-org-input"
            className="block text-xs font-mono uppercase tracking-[0.08em] text-white/75 mb-2"
          >
            GitHub Organization{" "}
            <span className="text-white/50 lowercase">(optional)</span>
          </label>
          <input
            type="text"
            className="input-under font-mono text-sm"
            placeholder="e.g. stripe, vercel, facebook"
            value={githubOrg}
            onChange={(e) => setGithubOrg(e.target.value)}
            id="github-org-input"
          />
        </div>

        <div>
          <label
            htmlFor="contract-file-input"
            className="block text-xs font-mono uppercase tracking-[0.08em] text-white/75 mb-2"
          >
            Contract PDF{" "}
            <span className="text-white/50 lowercase">(optional)</span>
          </label>
          <input
            id="contract-file-input"
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            className="sr-only"
            onChange={(e) => setContractFile(e.target.files?.[0] || null)}
          />
          <div className="relative">
            <button
              type="button"
              id="contract-upload"
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`w-full min-h-[88px] p-4 rounded-xl border border-dashed text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-1.5 ${
                contractFile
                  ? "border-[#39FF14]/60 bg-[#39FF14]/5"
                  : isDragging
                  ? "border-white bg-white/5"
                  : "border-white/20 bg-black hover:border-white/40"
              }`}
            >
              {contractFile ? (
                <>
                  <FileText
                    className="text-[#39FF14]"
                    size={20}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-mono text-[#39FF14] font-medium truncate max-w-full px-6">
                    {contractFile.name}
                  </span>
                  <span className="text-xs text-white/60">
                    Click to replace PDF
                  </span>
                </>
              ) : (
                <>
                  <Upload
                    className="text-white/70"
                    size={18}
                    aria-hidden="true"
                  />
                  <span className="text-sm text-white/90 font-medium">
                    Drop contract PDF or browse
                  </span>
                  <span className="text-xs font-mono text-white/55">
                    Analyzed by Legal Scout
                  </span>
                </>
              )}
            </button>

            {contractFile && (
              <button
                type="button"
                onClick={() => setContractFile(null)}
                aria-label="Remove attached contract PDF"
                className="absolute top-2.5 right-2.5 h-8 w-8 rounded-full bg-black/80 border border-white/20 text-white/75 hover:text-white hover:border-white/50 flex items-center justify-center cursor-pointer"
              >
                <X size={14} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={!company.trim() || isLoading}
          className="loop-pill-btn w-full mt-2"
          id="analyze-button"
        >
          {isLoading ? (
            <>
              <span>Analyzing pipeline</span>
              <span className="blinking-dot" aria-hidden="true" />
            </>
          ) : (
            <>
              <span>Run Due Diligence</span>
              <span className="blinking-dot" aria-hidden="true" />
              <ArrowRight size={16} aria-hidden="true" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
