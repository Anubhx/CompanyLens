"use client";

import Link from "next/link";
import { Globe, ShieldCheck } from "lucide-react";
import { LetterReveal } from "./RevealText";

interface SiteFooterProps {
  onSelectSection?: (tab: "companylens" | "overview" | "traces" | "evals" | "cost") => void;
}

export function SiteFooter({ onSelectSection }: SiteFooterProps) {
  const navItems: { label: string; tab: "companylens" | "overview" | "traces" | "evals" | "cost" }[] = [
    { label: "Due Diligence", tab: "companylens" },
    { label: "Traces", tab: "traces" },
    { label: "Golden Evals", tab: "evals" },
    { label: "Cost & Latency", tab: "cost" },
  ];

  const handleNav = (tab: "companylens" | "overview" | "traces" | "evals" | "cost") => {
    onSelectSection?.(tab);
    document.getElementById("workspace")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="mt-20 border-t border-white/15 pt-14 pb-6 px-5 sm:px-8 max-w-[1440px] mx-auto w-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <h2 className="font-general text-xl sm:text-2xl font-normal tracking-[-0.015em] text-white">
          Stay in Sync
        </h2>
        <p className="font-general text-xl sm:text-2xl font-normal tracking-[-0.015em] text-white/90">
          Audit. Trace. Verify.
        </p>
      </div>

      <hr className="my-6 border-white/20" />

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/Anubhx/CompanyLens"
            target="_blank"
            rel="noreferrer"
            aria-label="CompanyLens on GitHub"
            className="text-white/60 hover:text-white transition-all hover:-translate-y-0.5 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>
          <Link
            href="/"
            aria-label="CompanyLens Workspace"
            className="text-white/60 hover:text-white transition-all hover:-translate-y-0.5 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full"
          >
            <Globe size={19} />
          </Link>
          <span
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#39FF14]"
            title="BlackBox Deterministic Verifier"
          >
            <ShieldCheck size={16} />
            Verified Pipeline
          </span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-8 gap-y-2">
          {onSelectSection ? (
            navItems.map((item) => (
              <button
                key={item.tab}
                type="button"
                onClick={() => handleNav(item.tab)}
                className="text-sm text-white/85 hover:text-[#39FF14] transition-colors min-h-[44px] inline-flex items-center cursor-pointer"
              >
                {item.label}
              </button>
            ))
          ) : (
            <Link
              href="/"
              className="text-sm text-white/85 hover:text-[#39FF14] transition-colors min-h-[44px] inline-flex items-center"
            >
              Return to Workspace
            </Link>
          )}
        </nav>

        <div className="text-sm text-white/55 md:text-right">
          © 2026 CompanyLens
        </div>
      </div>

      {/* Massive edge-to-edge Loopstack-style wordmark */}
      <div className="mt-10 sm:mt-14 overflow-hidden select-none pb-2">
        <div className="font-general font-normal text-white/95 text-[12.6vw] sm:text-[12.2vw] leading-[0.96] tracking-[-0.035em] text-center whitespace-nowrap">
          <LetterReveal text="CompanyLens" />
        </div>
      </div>
    </footer>
  );
}
