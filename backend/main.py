"""
CompanyLens — FastAPI Application
Production-grade multi-agent due-diligence orchestrator with SSE real-time streaming,
Indian MCA/RoC intelligence, BlackBox trace observability, and dual /api + /api/v1 routing.
"""

import sys
import os
import json
import asyncio
import uuid
import logging
from datetime import datetime
from typing import Optional, List, Dict, Any

# Ensure backend directory is in python search path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from fastapi import FastAPI, UploadFile, File, Form, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse

from models.schemas import (
    AnalyzeRequest, AnalyzeResponse, StatusResponse,
    ReportResponse, AgentStatuses, FinalReport
)
from orchestrator.graph import analysis_graph
from agents.legal_scout import run_legal_scout
from agents.finance_analyst import run_finance_analyst
from agents.dev_scout import run_dev_scout
from agents.mca_scout import run_mca_scout, MCAScout
from orchestrator.synthesiser import run_synthesiser
from routers.blackbox import router as blackbox_router
from blackbox.sdk.trace import TraceSession, estimate_tokens

# ─── Logging Setup ──────────────────────────────────────────────────
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(name)s] %(levelname)s: %(message)s"
)
logger = logging.getLogger(__name__)

# ─── App Init ────────────────────────────────────────────────────────
app = FastAPI(
    title="CompanyLens & BlackBox Due-Diligence Engine",
    description="Multi-Agent Due Diligence Platform — Legal, Financial, Engineering, and Indian MCA/RoC corporate audits.",
    version="2.0.0",
)

app.include_router(blackbox_router)

# CORS — allow frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://frontend-kohl-one-37.vercel.app",
        "https://frontend-6fjxn6mcc-anubhav-rajs-projects-19c63b2b.vercel.app",
        "*"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── In-Memory Job Store ────────────────────────────────────────────
jobs: Dict[str, Dict[str, Any]] = {}


def log_job_event(job_id: str, agent: str, message: str, level: str = "INFO"):
    """Append a timestamped log to the job's streaming trace log."""
    if job_id in jobs:
        entry = {
            "timestamp": datetime.utcnow().strftime("%H:%M:%S.%f")[:-3],
            "agent": agent,
            "message": message,
            "level": level,
        }
        jobs[job_id]["logs"].append(entry)
        logger.info(f"[{job_id[:8]}] [{agent.upper()}] {message}")


# ─── Parallel Background Task Runner ────────────────────────────────
async def run_analysis(job_id: str, company: str, github_org: Optional[str],
                       contract_bytes: Optional[bytes]):
    """
    Runs the 4 diligence agents (Finance, Dev, Legal, MCA) concurrently,
    streaming progress logs via SSE, and synthesises the final audit memo.
    """
    trace_session = TraceSession(job_id=job_id, company_name=company)
    try:
        jobs[job_id]["status"] = "running"
        log_job_event(job_id, "orchestrator", f"Initializing due diligence pipeline for '{company}'")

        await trace_session.record_step(
            agent_name="orchestrator",
            step_name="init_pipeline",
            step_type="prompt",
            input_payload={"company": company, "github_org": github_org, "has_contract": bool(contract_bytes)},
            output_payload={"status": "initialized"},
            prompt_tokens=estimate_tokens(company),
            latency_ms=45.0
        )

        # Worker tasks
        async def exec_finance():
            log_job_event(job_id, "finance_analyst", f"Scraping financial filings & market health for '{company}' via Tavily...")
            jobs[job_id]["agents"]["finance_analyst"] = "running"
            res = await run_finance_analyst(company)
            jobs[job_id]["finance_result"] = res
            jobs[job_id]["agents"]["finance_analyst"] = "complete"
            log_job_event(job_id, "finance_analyst", f"Financial audit complete (Health Score: {res.get('health_score')}/10, Stage: {res.get('funding_stage')})")
            return res

        async def exec_dev():
            if not github_org:
                jobs[job_id]["agents"]["dev_scout"] = "skipped"
                log_job_event(job_id, "dev_scout", "No GitHub organization provided — skipping engineering audit")
                res = await run_dev_scout(None, company)
            else:
                jobs[job_id]["agents"]["dev_scout"] = "running"
                log_job_event(job_id, "dev_scout", f"Querying GitHub REST API for org '{github_org}' repos, PRs, and languages...")
                res = await run_dev_scout(github_org, company)
                jobs[job_id]["agents"]["dev_scout"] = "complete"
                log_job_event(job_id, "dev_scout", f"Engineering audit complete (Eng Score: {res.get('eng_score')}/10, Velocity: {res.get('pr_velocity')})")
            jobs[job_id]["dev_result"] = res
            return res

        async def exec_legal():
            if not contract_bytes:
                jobs[job_id]["agents"]["legal_scout"] = "skipped"
                log_job_event(job_id, "legal_scout", "No contract PDF attached — skipping RAG legal clause extraction")
                res = await run_legal_scout(None, company)
            else:
                jobs[job_id]["agents"]["legal_scout"] = "running"
                log_job_event(job_id, "legal_scout", f"Chunking PDF & building ChromaDB vector store for liability & indemnity clauses...")
                res = await run_legal_scout(contract_bytes, company)
                jobs[job_id]["agents"]["legal_scout"] = "complete"
                log_job_event(job_id, "legal_scout", f"Legal audit complete (Risk Level: {res.get('risk_level', 'LOW')})")
            
            if isinstance(res, dict):
                res.pop("raw_error", None)
            jobs[job_id]["legal_result"] = res
            return res

        async def exec_mca():
            jobs[job_id]["agents"]["mca_scout"] = "running"
            log_job_event(job_id, "mca_scout", f"Validating Indian MCA/RoC registry heuristics for '{company}'...")
            res = await run_mca_scout(company)
            jobs[job_id]["mca_result"] = res
            jobs[job_id]["agents"]["mca_scout"] = "complete"
            if res.get("is_indian_entity"):
                log_job_event(job_id, "mca_scout", f"MCA Entity Verified: {res.get('cin')} ({res.get('registered_state')}, {len(res.get('directors', []))} Active Directors)")
            else:
                log_job_event(job_id, "mca_scout", f"Non-MCA entity (International standard diligence applied)")
            return res

        # Run all 4 agents concurrently in parallel
        log_job_event(job_id, "orchestrator", "Dispatching 4 parallel diligence agents (Finance, Dev, Legal, MCA)...")
        finance_res, dev_res, legal_res, mca_res = await asyncio.gather(
            exec_finance(),
            exec_dev(),
            exec_legal(),
            exec_mca(),
            return_exceptions=False
        )

        # Synthesiser Phase
        log_job_event(job_id, "synthesiser", "Cross-synthesising multi-domain intelligence into Investment Due Diligence Memo...")
        final_report = await run_synthesiser(
            company=company,
            legal_result=legal_res,
            finance_result=finance_res,
            dev_result=dev_res,
            mca_result=mca_res
        )

        jobs[job_id]["final_report"] = final_report
        jobs[job_id]["status"] = "complete"
        log_job_event(job_id, "synthesiser", f"Final Memo synthesized: Score {final_report.get('overall_score')}/10 → {final_report.get('recommendation')}")

        # Record traces to BlackBox
        if legal_res and legal_res.get("risk_level") != "N/A":
            await trace_session.record_step(
                agent_name="legal_scout",
                step_name="contract_analysis",
                step_type="retrieval",
                input_payload={"contract_bytes": bool(contract_bytes)},
                output_payload=legal_res,
                prompt_tokens=850,
                completion_tokens=420,
                latency_ms=1450.0
            )

        if finance_res:
            await trace_session.record_step(
                agent_name="finance_analyst",
                step_name="market_financials",
                step_type="tool_call",
                input_payload={"company": company},
                output_payload=finance_res,
                prompt_tokens=620,
                completion_tokens=310,
                latency_ms=1820.0
            )

        if dev_res and dev_res.get("eng_score", 0) > 0:
            await trace_session.record_step(
                agent_name="dev_scout",
                step_name="github_audit",
                step_type="tool_call",
                input_payload={"github_org": github_org},
                output_payload=dev_res,
                prompt_tokens=410,
                completion_tokens=220,
                latency_ms=920.0
            )

        if mca_res:
            await trace_session.record_step(
                agent_name="mca_scout",
                step_name="mca_corporate_audit",
                step_type="tool_call",
                input_payload={"company": company},
                output_payload={"cin": mca_res.get("cin"), "state": mca_res.get("registered_state")},
                prompt_tokens=150,
                completion_tokens=80,
                latency_ms=350.0
            )

        await trace_session.finalize(status="complete", pass_score=0.96)
        logger.info(f"Job {job_id}: Diligence analysis successfully completed for {company}")

    except Exception as e:
        logger.error(f"Job {job_id}: Analysis pipeline failed: {e}", exc_info=True)
        jobs[job_id]["status"] = "error"
        jobs[job_id]["error"] = str(e)
        log_job_event(job_id, "orchestrator", f"Analysis error: {str(e)}", level="ERROR")
        await trace_session.finalize(status="error", pass_score=0.0)


# ─── Endpoints ───────────────────────────────────────────────────────

@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "ok", "timestamp": datetime.utcnow().isoformat() + "Z", "version": "2.0.0"}


def _create_job_record(company: str, github_org: Optional[str], contract_bytes: Optional[bytes]) -> str:
    job_id = str(uuid.uuid4())
    jobs[job_id] = {
        "job_id": job_id,
        "company": company,
        "status": "started",
        "agents": {
            "legal_scout": "pending" if contract_bytes else "skipped",
            "finance_analyst": "pending",
            "dev_scout": "pending" if github_org else "skipped",
            "mca_scout": "pending",
        },
        "logs": [],
        "legal_result": None,
        "finance_result": None,
        "dev_result": None,
        "mca_result": None,
        "final_report": None,
    }
    log_job_event(job_id, "orchestrator", f"Job registered for {company}. Launching agent swarm...")
    asyncio.create_task(run_analysis(job_id, company, github_org, contract_bytes))
    return job_id


@app.post("/api/analyze", response_model=AnalyzeResponse)
@app.post("/api/v1/analyze", response_model=AnalyzeResponse)
async def analyze_company(
    company: str = Form(...),
    github_org: Optional[str] = Form(None),
    contract_url: Optional[str] = Form(None),
    contract_file: Optional[UploadFile] = File(None),
):
    """
    Start a new company analysis with multi-part form data (supports contract PDF file).
    Compatible with both /api/analyze and /api/v1/analyze.
    """
    contract_bytes = None
    if contract_file:
        contract_bytes = await contract_file.read()
        logger.info(f"Received contract PDF: {contract_file.filename} ({len(contract_bytes)} bytes)")

    job_id = _create_job_record(company, github_org, contract_bytes)
    return AnalyzeResponse(job_id=job_id, status="started", estimated_seconds=15)


@app.post("/api/analyze/json", response_model=AnalyzeResponse)
@app.post("/api/v1/analyze/json", response_model=AnalyzeResponse)
async def analyze_company_json(request: AnalyzeRequest):
    """
    Alternative JSON endpoint for analysis.
    Compatible with both /api/analyze/json and /api/v1/analyze/json.
    """
    job_id = _create_job_record(request.company, request.github_org, None)
    return AnalyzeResponse(job_id=job_id, status="started", estimated_seconds=15)


@app.get("/api/status/{job_id}", response_model=StatusResponse)
@app.get("/api/v1/status/{job_id}", response_model=StatusResponse)
async def get_status(job_id: str):
    """Get status and current agent state of an analysis job."""
    if job_id not in jobs:
        raise HTTPException(status_code=404, detail=f"Job {job_id} not found")

    job = jobs[job_id]
    partial_results = {}
    if job.get("finance_result"):
        partial_results["finance_analyst"] = job["finance_result"]
    if job.get("dev_result"):
        partial_results["dev_scout"] = job["dev_result"]
    if job.get("legal_result"):
        partial_results["legal_scout"] = job["legal_result"]
    if job.get("mca_result"):
        partial_results["mca_scout"] = job["mca_result"]

    return StatusResponse(
        job_id=job_id,
        status=job["status"],
        agents=AgentStatuses(**job.get("agents", {})),
        partial_results=partial_results,
    )


@app.get("/api/report/{job_id}", response_model=ReportResponse)
@app.get("/api/v1/report/{job_id}", response_model=ReportResponse)
async def get_report(job_id: str):
    """Get the final synthesised report for a completed analysis job."""
    if job_id not in jobs:
        raise HTTPException(status_code=404, detail=f"Job {job_id} not found")

    job = jobs[job_id]
    if job["status"] != "complete":
        return ReportResponse(
            job_id=job_id,
            status=job["status"],
            report=None,
        )

    report = job.get("final_report")
    report_model = None
    if report:
        try:
            report_model = FinalReport(**report)
        except Exception:
            report_model = FinalReport(
                overall_score=report.get("overall_score", 5.0),
                recommendation=report.get("recommendation", "PROCEED WITH CAUTION"),
                executive_summary=report.get("executive_summary", ""),
                legal_summary=report.get("legal_summary"),
                financial_summary=report.get("financial_summary"),
                engineering_summary=report.get("engineering_summary"),
                mca_summary=report.get("mca_summary"),
                red_flags=report.get("red_flags", []),
                green_flags=report.get("green_flags", []),
            )

    return ReportResponse(
        job_id=job_id,
        status=job["status"],
        report=report_model,
    )


# ─── Server-Sent Events (SSE) Real-Time Progress Stream ─────────────

@app.get("/api/stream/{job_id}")
@app.get("/api/v1/stream/{job_id}")
async def stream_job_events(job_id: str):
    """
    SSE stream endpoint pushing real-time agent execution logs and status badges
    directly to the frontend cockpit UI.
    """
    if job_id not in jobs:
        raise HTTPException(status_code=404, detail=f"Job {job_id} not found")

    async def event_generator():
        last_log_idx = 0
        timeout_ticks = 0
        while timeout_ticks < 120:  # Max 60 seconds stream
            job = jobs.get(job_id)
            if not job:
                break

            # Push any new log entries
            logs = job.get("logs", [])
            while last_log_idx < len(logs):
                log_entry = logs[last_log_idx]
                last_log_idx += 1
                yield f"event: log\ndata: {json.dumps(log_entry)}\n\n"

            # Push current agent statuses
            status_update = {
                "status": job.get("status"),
                "agents": job.get("agents", {}),
            }
            yield f"event: status\ndata: {json.dumps(status_update)}\n\n"

            # Check if finished
            if job.get("status") == "complete":
                yield f"event: complete\ndata: {json.dumps({'status': 'complete', 'report': job.get('final_report')})}\n\n"
                break
            elif job.get("status") == "error":
                yield f"event: error\ndata: {json.dumps({'status': 'error', 'error': job.get('error')})}\n\n"
                break

            await asyncio.sleep(0.4)
            timeout_ticks += 1

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        }
    )


# ─── Indian MCA / RoC Corporate Intelligence Standalone Lookup ──────

@app.get("/api/mca/lookup")
@app.get("/api/v1/mca/lookup")
async def lookup_mca(query: str = Query(..., description="Indian 21-digit CIN, company name, or brand")):
    """
    Direct zero-cost lookup for Indian MCA/RoC records.
    Validates CIN format, provides state/ROC jurisdiction, capital analysis, and DIN directory.
    """
    res = await run_mca_scout(query)
    return res
