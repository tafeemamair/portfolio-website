"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// =========================================================
// REUSABLE SVG ICON SYSTEM (Zero external dependencies)
// =========================================================

const Icons = {
  Data: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" />
      <path d="m19 9-5 5-4-4-3 3" />
    </svg>
  ),
  ML: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="18" cy="18" r="3" />
      <path d="M9 6h6" />
      <path d="M9 18h6" />
      <path d="M6 9v6" />
      <path d="M18 9v6" />
      <path d="m8.5 8.5 7 7" />
    </svg>
  ),
  AI: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v4" />
      <path d="M12 18v4" />
      <path d="M4.93 4.93l2.83 2.83" />
      <path d="M16.24 16.24l2.83 2.83" />
      <path d="M2 12h4" />
      <path d="M18 12h4" />
      <path d="M4.93 19.07l2.83-2.83" />
      <path d="M16.24 7.76l2.83-2.83" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  Automation: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="6" height="6" rx="1" />
      <rect x="16" y="7" width="6" height="6" rx="1" />
      <rect x="9" y="15" width="6" height="6" rx="1" />
      <path d="M8 10h8" />
      <path d="M5 13v4h4" />
      <path d="M19 13v4h-4" />
    </svg>
  ),
  Trigger: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  Orchestration: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
      <line x1="14" y1="4" x2="10" y2="20" />
    </svg>
  ),
  Action: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  Outcome: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  ),
  Copy: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  ),
  Check: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  External: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  ),
  Star: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  Quote: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.4 }}>
      <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
      <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
    </svg>
  ),
  Verified: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  ),
  Search: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  Chart: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  ),
  Build: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
      <line x1="14" y1="4" x2="10" y2="20" />
    </svg>
  ),
  Deliver: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
  ),
  GitHub: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  ),
  LinkedIn: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  ),
  Mail: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
};

// =========================================================
// AUTHENTIC TECHNOLOGY & TOOL LOGO ICONS (Pure SVG)
// =========================================================

const TechLogos = {
  python: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M11.9 2c-3.1 0-4.9.4-4.9 2.5v2.5h5v.8H5.8C3.7 7.8 2 9.5 2 12.6c0 3.2 1.4 4.4 3.8 4.4h1.7v-2.3c0-2.3 2-4.2 4.4-4.2h5.1c1.9 0 3-.9 3-2.6V4.5C20 2.4 18.2 2 11.9 2z" fill="rgba(0, 210, 255, 0.15)" stroke="var(--accent)" />
      <path d="M12.1 22c3.1 0 4.9-.4 4.9-2.5V17h-5v-.8h6.2c2.1 0 3.8-1.7 3.8-4.8 0-3.2-1.4-4.4-3.8-4.4h-1.7v2.3c0 2.3-2 4.2-4.4 4.2H7c-1.9 0-3 .9-3 2.6v3.4C4 21.6 5.8 22 12.1 22z" fill="rgba(255, 140, 0, 0.15)" stroke="var(--accent-orange)" />
      <circle cx="8.5" cy="4.5" r="0.75" fill="var(--accent)" />
      <circle cx="15.5" cy="19.5" r="0.75" fill="var(--accent-orange)" />
    </svg>
  ),
  sql: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <ellipse cx="12" cy="5" rx="9" ry="3" stroke="var(--accent)" fill="rgba(0,210,255,0.08)" />
      <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" stroke="var(--accent)" />
      <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" stroke="var(--accent)" strokeDasharray="3 3" />
    </svg>
  ),
  openai: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M20.5 10.5a5 5 0 0 0-4-4.5 5 5 0 0 0-8.5-2 5 5 0 0 0-4.5 4 5 5 0 0 0 .5 9.5 5 5 0 0 0 4 4.5 5 5 0 0 0 8.5 2 5 5 0 0 0 4.5-4 5 5 0 0 0-.5-9.5z" stroke="var(--accent)" fill="rgba(0,210,255,0.08)" />
      <path d="M12 8v8M8 12h8" stroke="var(--accent)" />
    </svg>
  ),
  pandas: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="2" stroke="var(--accent)" />
      <line x1="3" y1="9" x2="21" y2="9" stroke="var(--accent)" />
      <line x1="9" y1="3" x2="9" y2="21" stroke="var(--accent)" />
      <line x1="15" y1="9" x2="15" y2="21" stroke="var(--accent)" />
    </svg>
  ),
  numpy: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="var(--accent)" />
    </svg>
  ),
  scikit: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="6" cy="12" r="3" stroke="var(--accent)" />
      <circle cx="18" cy="6" r="3" stroke="var(--accent-orange)" />
      <circle cx="18" cy="18" r="3" stroke="var(--accent)" />
      <line x1="8.8" y1="10.6" x2="15.2" y2="7.4" stroke="var(--accent)" />
      <line x1="8.8" y1="13.4" x2="15.2" y2="16.6" stroke="var(--accent)" />
    </svg>
  ),
  tensorflow: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2l8 4.5v11L12 22l-8-4.5v-11L12 2z" stroke="var(--accent-orange)" fill="rgba(255,140,0,0.06)" />
      <path d="M12 6.5v11M8 8.75l8 4.5M16 8.75l-8 4.5" stroke="var(--accent-orange)" />
    </svg>
  ),
  opencv: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="7" r="4" stroke="var(--accent)" />
      <circle cx="7" cy="16" r="4" stroke="var(--accent-green)" />
      <circle cx="17" cy="16" r="4" stroke="var(--accent-orange)" />
    </svg>
  ),
  ffmpeg: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="4" width="20" height="16" rx="2" stroke="var(--accent)" />
      <polygon points="10 8 16 12 10 16 10 8" fill="rgba(0,210,255,0.2)" stroke="var(--accent)" />
    </svg>
  ),
  tableau: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2v20M2 12h20M7 7h10v10H7z" stroke="var(--accent)" />
    </svg>
  ),
  excel: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="2" stroke="var(--accent-green)" />
      <path d="m8 8 8 8M16 8l-8 8" stroke="var(--accent-green)" />
    </svg>
  ),
  nextjs: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" stroke="var(--text)" />
      <path d="M9 16V8l8 10V8" stroke="var(--text)" />
    </svg>
  ),
  react: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <ellipse cx="12" cy="12" rx="10" ry="4.5" stroke="var(--accent)" transform="rotate(30 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.5" stroke="var(--accent)" transform="rotate(90 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.5" stroke="var(--accent)" transform="rotate(150 12 12)" />
      <circle cx="12" cy="12" r="1.5" fill="var(--accent)" />
    </svg>
  ),
  javascript: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="2" stroke="var(--accent)" fill="rgba(0,210,255,0.05)" />
      <path d="M10 17c0-1.5-.5-2-2-2M14 11v6c0 1 1 1 2 0" stroke="var(--accent)" strokeLinecap="round" />
    </svg>
  ),
  r: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" stroke="var(--accent)" />
      <path d="M9 8h4c1.5 0 2.5.8 2.5 2s-1 2-2.5 2H9v4M13 12l3 4" stroke="var(--accent)" />
    </svg>
  ),
  razorpay: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="m14 2-8 12h6l-2 8 10-14h-6z" stroke="var(--accent)" fill="rgba(0,210,255,0.1)" />
    </svg>
  ),
};

// =========================================================
// DATA ARRAYS (Preserved 100% with icons & structure)
// =========================================================

const services = [
  {
    number: "01",
    icon: Icons.AI,
    title: "AI Agents & Intelligent Systems",
    text: "Build AI systems that reason over structured context, use tools, validate results, and operate inside explicit business rules.",
    items: ["Agent workflows", "Tool use", "Guardrails", "Human approval"],
  },
  {
    number: "02",
    icon: Icons.Automation,
    title: "Workflow Automation & Orchestration",
    text: "Turn multi-step operational work into reliable workflows with clear state, recovery paths, and auditable execution.",
    items: ["API workflows", "Task orchestration", "Failure recovery", "Audit trails"],
  },
  {
    number: "03",
    icon: Icons.ML,
    title: "Machine Learning & Applied AI",
    text: "Apply machine learning and modern AI to real problems, from predictive models and computer vision to practical LLM applications.",
    items: ["Predictive models", "Computer vision", "LLM applications", "Model evaluation"],
  },
  {
    number: "04",
    icon: Icons.Data,
    title: "Data Analysis & Decision Systems",
    text: "Turn raw data into structured signals, insights, and decision-ready outputs that support better products and operations.",
    items: ["Data cleaning", "Exploratory analysis", "Analytics", "Dashboards"],
  },
];

const consoleContent = {
  clean: {
    title: "Data Cleaning & Profiling",
    desc: "Transform messy raw datasets into structured, analytical-ready formats, resolving missing records, date parsing, and type alignments.",
    file: "pipeline_cleaner.py",
    code: `import pandas as pd
import numpy as np

# Load messy data
df = pd.read_csv("customer_signals_raw.csv")

# Resolve nulls & formats
df['join_date'] = pd.to_datetime(df['join_date'], errors='coerce')
df['activity_score'] = df['activity_score'].fillna(df['activity_score'].median())

# Filter outliers
q_low, q_high = df['spend'].quantile([0.01, 0.99])
df_clean = df[(df['spend'] > q_low) & (df['spend'] < q_high)]

print(f"✔ Pipeline ready: {df_clean.shape[0]} aligned records.")`
  },
  automate: {
    title: "Workflow Automation & Orchestration",
    desc: "Build resilient cron jobs and API pipelines connecting modern services with structured data routines.",
    file: "orchestrator_job.py",
    code: `# LLM-based summary pipeline
import openai
import json

def process_transcript(text):
    client = openai.OpenAI()
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": f"Summarize: {text}"}]
    )
    return response.choices[0].message.content

print("⚡ Automation pipeline online.")`
  },
  sql: {
    title: "SQL Optimization & Queries",
    desc: "Develop and scale database queries to extract cohort, retention, and performance datasets from transactional relational warehouses.",
    file: "cohort_retention.sql",
    code: `-- Retrospective Cohort Retention (30d active metric)
WITH cohort_source AS (
  SELECT user_id, MIN(event_date) AS cohort_month
  FROM user_events GROUP BY user_id
)
SELECT 
  DATE_TRUNC('month', c.cohort_month) AS cohort,
  COUNT(DISTINCT e.user_id) AS cohort_size,
  SUM(CASE WHEN e.event_date >= c.cohort_month + INTERVAL '30 days' THEN 1 ELSE 0 END) AS active_30d
FROM cohort_source c
JOIN user_events e ON c.user_id = e.user_id
GROUP BY 1 ORDER BY 1;`
  },
  dashboard: {
    title: "Dashboarding & Analytics",
    desc: "Generate actionable visualizations that map KPIs, metrics, and trends for executives and product teams.",
    file: "dashboard_bridge.py",
    code: `# Dashboard pipeline generation (Tableau/Python connection)
import tableau_api_lib
from tableau_api_lib.utils.querying import get_projects_dataframe

conn = tableau_api_lib.TableauServerConnection(config)
conn.sign_in()

# Query operational data frames
df_projects = get_projects_dataframe(conn)
print("📊 Operational dashboard cache warmed up.")`
  },
  python: {
    title: "Python Scripting & Debugging",
    desc: "Diagnose anomalies, memory leak bottlenecks, or execution bugs in custom Python automation structures.",
    file: "profile_diagnostics.py",
    code: `# Profile execution bottlenecks
import cProfile
import pstats

def process_batch(data):
    # Optimize local loop operations
    return [x * 1.05 for x in data if x is not None]

# Run profiling
pr = cProfile.Profile()
pr.enable()
process_batch(range(100000))
pr.disable()

pstats.Stats(pr).sort_stats('tottime').print_stats(5)`
  },
  scrape: {
    title: "Structured Scraping & ETL",
    desc: "Extract structured document datasets from complex web environments adhering to rate limits and parsing guidelines.",
    file: "etl_extractor.py",
    code: `import requests
from bs4 import BeautifulSoup

# Scraping data under polite constraints
headers = {"User-Agent": "AisanPortfolio/1.0"}
res = requests.get("https://news.ycombinator.com/", headers=headers)

soup = BeautifulSoup(res.text, "html.parser")
articles = []

for row in soup.find_all("tr", class_="athing")[:10]:
    title = row.find("span", class_="titleline").text
    articles.append({"title": title})

print(f"✔ Extracted {len(articles)} data-science articles.")`
  },
  excel: {
    title: "Excel Formulas & Automation",
    desc: "Optimize spreadsheet workflows using advanced logical indexing, pivot generation, and custom VBA/Python automation to reduce human error.",
    file: "excel_automation.py",
    code: `# Automating report extraction using openpyxl
import openpyxl
from openpyxl.styles import Font, PatternFill

wb = openpyxl.load_workbook("weekly_report.xlsx")
sheet = wb["Summary"]

# Inject automated metrics
sheet["C12"] = "=SUMIFS(Transactions!E:E, Transactions!A:A, \\">\\"&A12)"
sheet["C12"].font = Font(bold=True)
sheet["C12"].fill = PatternFill(start_color="E6F7FF", fill_type="solid")

wb.save("weekly_report_automated.xlsx")`
  }
};

const projects = [
  {
    tag: "APPLIED GENERATIVE AI",
    title: "ReplyGuard AI",
    description: "A communication coach that analyzes message tone and potential misunderstandings, then drafts three alternative replies.",
    tech: ["Next.js", "Gemini Interactions API", "Server-side API"],
    href: "https://github.com/tafeemamair/replyguard-ai",
    flow: ["Message", "Tone analysis", "Risk review", "Three replies"],
    challenge: "Sensitive messages can be misread when tone, relationship context, or intent is unclear.",
    approach: "Built a server-side Gemini integration with structured inputs, validation, and distinct diplomatic, direct, and assertive response options.",
    solution: "An interactive MVP built during the Airtribe AI product workshop, with copyable replies and no application database for messages."
  },
  {
    tag: "MULTI-AGENT WORKFLOW",
    title: "CampaignCrew AI",
    description: "Visual and copy agents turn a campaign brief into creative direction, platform-specific content and a calendar, with human approval before export.",
    tech: ["Next.js", "FastAPI", "Supabase", "Lyzr", "BAND"],
    href: "https://github.com/tafeemamair/campaigncrew-ai",
    flow: ["Campaign brief", "Visual agent", "Copy agent", "Human review", "Export"],
    challenge: "Campaign planning requires alignment between visual direction, copy, and distribution.",
    approach: "Created an agent-to-agent workflow with owner-scoped history, approval gates, private artifact storage, and approved-only export.",
    solution: "A hackathon project with an authenticated application and a separate public fixture-only demonstration."
  },
  {
    tag: "AUTONOMOUS AI AGENT",
    title: "Taf’s Pilot",
    description: "An autonomous AI video-production agent that plans work, uses typed tools, asks for human input when needed, inspects generated media, and self-corrects before delivery.",
    tech: ["Amazon Strands", "AWS Bedrock", "Pydantic", "FFmpeg", "FFprobe"],
    href: null,
    flow: ["Understand", "Plan", "Ask", "Produce", "Inspect", "Correct", "Deliver"],
    challenge: "Video production becomes difficult to scale when planning, asset generation, rendering, inspection, and correction are disconnected manual steps.",
    approach: "Built an agentic production loop around Amazon Strands with typed tools, structured state, human-in-the-loop checkpoints, media inspection, and deterministic rendering/QC layers.",
    solution: "A working autonomous production system that can move from a production brief to a rendered vertical video while retaining explicit control points and recovery behavior."
  },
  {
    tag: "BUSINESS WORKFLOW AGENT",
    title: "AI Operations Agent",
    description: "An agentic operations system that converts natural-language requests into planned, tool-driven workflows with deterministic validation, human approval, failure recovery, and persistent audit events.",
    tech: ["OpenAI Agents SDK", "FastAPI", "Pydantic", "SQLite", "Next.js"],
    href: null,
    flow: ["Request", "Plan", "Tools", "Validate", "Approve", "Recover", "Audit"],
    challenge: "Business workflows need more than an LLM response: actions must have explicit state, validation, approval boundaries, and predictable failure handling.",
    approach: "Designed a structured workflow engine around the OpenAI Agents SDK, deterministic tool contracts, Pydantic state, bounded retries, approval gates, SQLite persistence, and an operations console.",
    solution: "A demonstrable onboarding workflow that researches a company, creates artifacts, pauses for human approval, recovers from transient failures, and records the execution history."
  },
  {
    tag: "TRUSTWORTHY AI AGENT",
    title: "Verified Shopping Assistant",
    description: "A tool-using shopping agent that separates LLM reasoning from deterministic offer verification so unverified mandatory fees cannot be presented as the cheapest confirmed deal.",
    tech: ["Google ADK", "Gemini", "Python", "Deterministic Policy", "34 Tests"],
    href: null,
    flow: ["Search", "Verify", "Filter", "Rank", "Explain"],
    challenge: "The lowest listed price is not always the lowest verified price when mandatory charges or offer conditions are missing or uncertain.",
    approach: "Used Google ADK and Gemini for agent reasoning and tool selection, while keeping eligibility, fee verification, ranking, and rejection rules deterministic and testable.",
    solution: "A shopping assistant that can withhold an apparently cheaper offer when required charges are unverified, then explain why another verified offer is selected."
  },
  {
    tag: "AI APPLICATION",
    title: "Creator Retention Coach",
    description: "A live AI script-analysis product that identifies potential retention risks and offers practical rewrites before filming.",
    tech: ["Next.js", "React", "OpenAI", "Razorpay"],
    href: "https://www.creatorretentioncoach.in/",
    linkLabel: "View Live Product",
    flow: ["Script", "Five-signal score", "Risk analysis", "Rewrites"],
    challenge: "Creators need actionable guidance on script quality before investing time in recording and editing.",
    approach: "Combined structured script diagnostics, an AI recommendation layer, an interactive dashboard, and server-side access controls.",
    solution: "A client-facing product that highlights script-level retention risks and supplies alternative rewrites; predictions do not guarantee actual audience retention."
  },
  {
    tag: "MULTIMODAL AI / LLMOPS",
    title: "AI Video Factory",
    description: "An offline-first AI video production platform that turns structured briefs into narrated, captioned educational videos through semantic retrieval, persistent orchestration, multimodal evaluation and human release approval.",
    tech: ["Python", "Hugging Face", "Remotion", "FFmpeg", "ONNX Runtime", "Faster-Whisper", "Kokoro", "RapidOCR", "BGE", "CLIP", "Three.js", "GitHub Actions"],
    href: null,
    challenge: "AI-generated media needs more than a successful render. Plans must fit the target duration, visual assets must be appropriate, speech and captions must align, and failures must be recoverable without overwriting approved media.",
    approach: "Built an eight-stage persistent Python workflow with a provider-independent planner, offline BGE retrieval, Kokoro narration, Whisper caption alignment, dynamic Remotion rendering and unified visual/audio QA. Artifact hashes, checkpoints, bounded retries, human approval gates and model/prompt lineage protect each production candidate.",
    solution: "Completed an educational production pilot on a CPU-only 16 GB workstation: the corrected 31.8-second touchscreen explainer passed technical validation and received hash-bound owner release approval. The engineering release passed local regression tests and hosted Windows/Linux CI. Custom visual authoring and factual review remain human responsibilities."
  },
  {
    tag: "DEEP LEARNING / COMPUTER VISION",
    title: "Emotion Detection System",
    description: "A deep learning facial-emotion application using a custom CNN, OpenCV preprocessing, and a desktop interface to classify seven emotion categories.",
    tech: ["Python", "TensorFlow", "Keras", "OpenCV", "CNN"],
    href: "https://github.com/tafeemamair/Emotion_Detection",
    challenge: "Facial emotion classification requires a complete path from image input and face detection through preprocessing, model inference, and understandable output.",
    approach: "Trained a CNN with TensorFlow/Keras and integrated OpenCV for image handling and face detection, with a lightweight Tkinter interface for local inference.",
    solution: "A standalone computer-vision application that detects facial input and maps it to one of seven trained emotion classes."
  },
];

const toolkitData = [
  { name: "Python", category: "Core Language", logo: "python", desc: "Automation, pipelines & AI scripting" },
  { name: "SQL", category: "Database & Queries", logo: "sql", desc: "Relational data extraction & cohorts" },
  { name: "OpenAI Agents SDK", category: "Agent Framework", logo: "openai", desc: "Tool use, structured runs & agent workflows" },
  { name: "Google ADK", category: "Agent Framework", logo: "openai", desc: "Tool-using agent orchestration" },
  { name: "Amazon Strands", category: "Agent Framework", logo: "openai", desc: "Agentic production workflows" },
  { name: "Pandas", category: "Data Processing", logo: "pandas", desc: "Dataframe transformation & profiling" },
  { name: "NumPy", category: "Numerical Computing", logo: "numpy", desc: "Array operations & matrix algebra" },
  { name: "Scikit-learn", category: "Machine Learning", logo: "scikit", desc: "Predictive & classification models" },
  { name: "TensorFlow", category: "Deep Learning", logo: "tensorflow", desc: "CNN training & inference" },
  { name: "OpenCV", category: "Computer Vision", logo: "opencv", desc: "Image preprocessing & face cascades" },
  { name: "FFmpeg", category: "Media Processing", logo: "ffmpeg", desc: "Automated video & audio rendering" },
  { name: "Tableau", category: "BI & Dashboards", logo: "tableau", desc: "Visual analytics & KPI tracking" },
  { name: "Excel", category: "Spreadsheets", logo: "excel", desc: "Logical formulas & automated reporting" },
  { name: "Next.js", category: "Full-Stack App", logo: "nextjs", desc: "Production React web framework" },
  { name: "React", category: "UI Engineering", logo: "react", desc: "Interactive frontend state" },
  { name: "JavaScript", category: "Web Core", logo: "javascript", desc: "Dynamic client scripting" },
  { name: "R", category: "Statistical Analysis", logo: "r", desc: "Exploratory & hypothesis modeling" },
  { name: "Razorpay", category: "Payments / Webhooks", logo: "razorpay", desc: "Payment flow & webhook verification" },
  { name: "FastAPI", category: "Backend / APIs", logo: "python", desc: "Typed API endpoints & service workflows" },
  { name: "Pydantic", category: "Structured State", logo: "python", desc: "Validation, schemas & workflow state" },
  { name: "SQLite", category: "Persistence", logo: "sql", desc: "Local workflow state & audit events" },
];

// =========================================================
// HERO VISUALIZER (Real-time loss/accuracy training monitor)
// =========================================================

function HeroVisualizer() {
  const [epoch, setEpoch] = useState(0);
  const [history, setHistory] = useState([]);
  const [isRunning, setIsRunning] = useState(true);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setEpoch(prev => {
          if (prev >= 100) {
            setIsRunning(false);
            clearInterval(timerRef.current);
            return 100;
          }
          const next = prev + 1;
          const loss = 0.82 * Math.pow(0.95, next) + 0.05 + Math.random() * 0.015;
          const acc = 0.50 + 0.44 * (1 - Math.pow(0.96, next)) + Math.random() * 0.005;
          setHistory(h => [...h, { epoch: next, loss, acc }]);
          return next;
        });
      }, 70);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning]);

  const handleRestart = () => {
    setEpoch(0);
    setHistory([]);
    setIsRunning(true);
  };

  const width = 280;
  const height = 180;
  
  const getLossPath = () => {
    if (history.length === 0) return "";
    return "M " + history.map(d => {
      const x = (d.epoch / 100) * (width - 30) + 15;
      const y = height - (d.loss / 0.95) * (height - 40) - 15;
      return `${x} ${y}`;
    }).join(" L ");
  };

  const getAccPath = () => {
    if (history.length === 0) return "";
    return "M " + history.map(d => {
      const x = (d.epoch / 100) * (width - 30) + 15;
      const y = height - (d.acc * 1.0) * (height - 40) - 15;
      return `${x} ${y}`;
    }).join(" L ");
  };

  const currentLoss = history.length > 0 ? history[history.length - 1].loss : 0.88;
  const currentAcc = history.length > 0 ? history[history.length - 1].acc : 0.50;

  return (
    <div className="hero-visual">
      <div className="visual-header">
        <span className="visual-title">
          <span style={{ 
            display: "inline-block",
            background: isRunning ? "var(--accent)" : "#ff4a4a", 
            width: 6, 
            height: 6, 
            borderRadius: "50%", 
            boxShadow: isRunning ? "0 0 8px var(--accent)" : "none",
            marginRight: 8
          }} />
          ML TRAINING SIMULATION
        </span>
        <span className="visual-status">{isRunning ? "SIMULATING" : "DEMO COMPLETE"}</span>
      </div>
      <div className="visual-body">
        <div style={{ 
          position: "absolute", 
          inset: 0, 
          opacity: 0.05, 
          backgroundImage: "linear-gradient(var(--text) 1px, transparent 1px), linear-gradient(90deg, var(--text) 1px, transparent 1px)", 
          backgroundSize: "20px 20px" 
        }} />
        
        <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} style={{ overflow: "visible" }}>
          <line x1="15" y1="15" x2="265" y2="15" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="15" y1="75" x2="265" y2="75" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="15" y1="135" x2="265" y2="135" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="2 2" />
          
          <line x1="15" y1={height - 15} x2={width - 15} y2={height - 15} stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="15" y1="15" x2="15" y2={height - 15} stroke="rgba(255,255,255,0.15)" strokeWidth="1" />

          {/* Loss Curve */}
          <path d={getLossPath()} fill="none" stroke="#ff8c00" strokeWidth="1.5" strokeLinecap="round" />
          
          {/* Accuracy Curve */}
          <path d={getAccPath()} fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />

          {/* Current Position Markers */}
          {history.length > 0 && (
            <>
              <circle cx={(epoch / 100) * (width - 30) + 15} cy={height - (currentLoss / 0.95) * (height - 40) - 15} r="3" fill="#ff8c00" />
              <circle cx={(epoch / 100) * (width - 30) + 15} cy={height - (currentAcc * 1.0) * (height - 40) - 15} r="3" fill="var(--accent)" />
            </>
          )}
        </svg>
      </div>
      <div className="visual-footer">
        <div className="visual-metrics">
          <div className="visual-metric">
            <span className="visual-metric-label">Epoch</span>
            <span className="visual-metric-val">{epoch}/100</span>
          </div>
          <div className="visual-metric">
            <span className="visual-metric-label">Loss</span>
            <span className="visual-metric-val">{currentLoss.toFixed(4)}</span>
          </div>
          <div className="visual-metric">
            <span className="visual-metric-label">Val Acc</span>
            <span className="visual-metric-val">{currentAcc.toFixed(4)}</span>
          </div>
        </div>
        <button className="visual-btn" onClick={handleRestart}>
          {isRunning ? "RUNNING" : "RESTART RUN"}
        </button>
      </div>
    </div>
  );
}

// =========================================================
// AUTOMATION WORKFLOW BLUEPRINT COMPONENT
// =========================================================

function AutomationWorkflowVisual() {
  const [selectedStep, setSelectedStep] = useState(0);

  const steps = [
    {
      num: "01",
      name: "Trigger / Intake",
      sub: "Webhooks, API events & schedules",
      icon: Icons.Trigger,
      status: "LISTENING",
      tags: ["HTTP Webhook", "Cron Schedule", "Payload Intake"],
      details: "Captures incoming event triggers, scheduled execution batches, or live customer signals."
    },
    {
      num: "02",
      name: "AI Reasoning",
      sub: "LLM parsing & extraction",
      icon: Icons.AI,
      status: "PROCESSING",
      tags: ["OpenAI LLM", "Prompt Logic", "Entity Extraction"],
      details: "Analyzes unstructured text/signals, correlates data points, and generates contextual decisions."
    },
    {
      num: "03",
      name: "Orchestration",
      sub: "Python rules & ETL engine",
      icon: Icons.Orchestration,
      status: "EXECUTING",
      tags: ["Python Controller", "Data Validation", "Error Handling"],
      details: "Transforms records, enforces business constraints, coordinates dependencies, and handles retries."
    },
    {
      num: "04",
      name: "Automated Action",
      sub: "API dispatch & media render",
      icon: Icons.Action,
      status: "SYNCING",
      tags: ["FFmpeg Core", "Database Sync", "External APIs"],
      details: "Renders visual assets, commits records to database warehouses, and triggers external services."
    },
    {
      num: "05",
      name: "Delivered Result",
      sub: "Reports, outputs & alerts",
      icon: Icons.Outcome,
      status: "VERIFIED",
      tags: ["Live Dashboard", "Rendered MP4", "Client Delivery"],
      details: "Delivers the validated output after explicit workflow checks and control points."
    }
  ];

  return (
    <div className="automation-blueprint">
      <div className="automation-blueprint-header">
        <div className="automation-blueprint-title">
          <Icons.Automation />
          <span>WORKFLOW_ARCHITECTURE // END-TO-END AUTOMATION SYSTEM</span>
        </div>
        <span className="automation-badge">SYSTEM PIPELINE</span>
      </div>

      <div className="workflow-track">
        {steps.map((step, idx) => {
          const IconComponent = step.icon;
          const isActive = selectedStep === idx;
          return (
            <div 
              key={step.num}
              className={`workflow-step-card ${isActive ? "active" : ""}`}
              onClick={() => setSelectedStep(idx)}
            >
              <div className="workflow-step-num">
                <span>{step.num} // STAGE</span>
                {isActive && <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--accent)" }} />}
              </div>
              <div className="workflow-step-icon">
                <IconComponent />
              </div>
              <div className="workflow-step-name">{step.name}</div>
              <p className="workflow-step-sub">{step.sub}</p>
              {idx < steps.length - 1 && (
                <div className="workflow-step-connector">→</div>
              )}
            </div>
          );
        })}
      </div>

      <div className="workflow-inspection">
        <div className="workflow-inspection-left">
          <span className="workflow-inspection-status">{steps[selectedStep].status}</span>
          <span>{steps[selectedStep].details}</span>
        </div>
        <div className="workflow-inspection-tags">
          {steps[selectedStep].tags.map(tag => (
            <span key={tag} className="workflow-inspection-tag">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// =========================================================
// FLAGSHIP PRODUCT — CREATOR RETENTION COACH VISUAL
// =========================================================

function CRCProductVisual() {
  const [activeSegment, setActiveSegment] = useState("hook");

  const segments = {
    hook: {
      timestamp: "0:00 - 0:03",
      drop: "-28.4%",
      label: "Hook Retention",
      status: "CRITICAL DROP-OFF",
      diagnosis: "Verbal preamble delays core hook delivery. Viewer attention drops prior to visual subject reveal.",
      action: "Trim 1.2s opening silence. Introduce visual pattern interrupt and key topic title in the first frame."
    },
    pacing: {
      timestamp: "0:15 - 0:22",
      drop: "-9.1%",
      label: "Mid-Video Pacing",
      status: "MODERATE SAG",
      diagnosis: "Monotone vocal cadence and static B-roll segment create a mild viewer pacing drop.",
      action: "Insert punch-in camera cut at 0:17 and add dynamic kinetic caption emphasis."
    },
    climax: {
      timestamp: "0:38 - 0:52",
      drop: "+4.2%",
      label: "Call to Action / Outro",
      status: "STRONG HOLD",
      diagnosis: "High viewer retention sustained through core payoff and conclusion.",
      action: "Maintain concise closing sequence; avoid prolonged outro sign-offs."
    }
  };

  const current = segments[activeSegment];

  return (
    <div className="crc-visual-window">
      <div className="crc-window-header">
        <div className="crc-window-dots">
          <span style={{ background: "#ff5f56" }} />
          <span style={{ background: "#ffbd2e" }} />
          <span style={{ background: "#27c93f" }} />
        </div>
        <div className="crc-window-url">
          <span className="crc-url-lock">🔒</span>
          <span>creatorretentioncoach.in</span>
        </div>
        <div className="crc-window-status">
          <span className="crc-live-dot" />
          <span>ILLUSTRATIVE DEMO</span>
        </div>
      </div>

      <div className="crc-window-body">
        <div className="crc-dashboard-top">
          <div>
            <div className="crc-dash-label">RETENTION DIAGNOSTIC ENGINE</div>
            <div className="crc-dash-title">Example retention-risk visualization</div>
          </div>
          <div className="crc-dash-badge">
            <span>Next.js · OpenAI · Razorpay</span>
          </div>
        </div>

        {/* Dynamic Retention Graph */}
        <div className="crc-graph-card">
          <div className="crc-graph-header">
            <span className="crc-graph-title">ILLUSTRATIVE RETENTION CURVE</span>
            <div className="crc-segment-toggles">
              <button 
                type="button"
                className={`crc-segment-btn ${activeSegment === "hook" ? "active" : ""}`}
                onClick={() => setActiveSegment("hook")}
              >
                0:03 Hook
              </button>
              <button 
                type="button"
                className={`crc-segment-btn ${activeSegment === "pacing" ? "active" : ""}`}
                onClick={() => setActiveSegment("pacing")}
              >
                0:18 Pacing
              </button>
              <button 
                type="button"
                className={`crc-segment-btn ${activeSegment === "climax" ? "active" : ""}`}
                onClick={() => setActiveSegment("climax")}
              >
                0:45 Payoff
              </button>
            </div>
          </div>

          <div className="crc-svg-wrapper">
            <svg viewBox="0 0 460 160" className="crc-retention-svg">
              <defs>
                <linearGradient id="crcGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#00d2ff" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#00d2ff" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="40" y1="20" x2="440" y2="20" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
              <line x1="40" y1="60" x2="440" y2="60" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
              <line x1="40" y1="100" x2="440" y2="100" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
              <line x1="40" y1="140" x2="440" y2="140" stroke="rgba(255,255,255,0.12)" />

              {/* Y Axis Labels */}
              <text x="32" y="24" textAnchor="end" className="crc-svg-axis">100%</text>
              <text x="32" y="64" textAnchor="end" className="crc-svg-axis">75%</text>
              <text x="32" y="104" textAnchor="end" className="crc-svg-axis">50%</text>
              <text x="32" y="144" textAnchor="end" className="crc-svg-axis">0%</text>

              {/* X Axis Labels */}
              <text x="50" y="156" textAnchor="middle" className="crc-svg-axis">0:00</text>
              <text x="140" y="156" textAnchor="middle" className="crc-svg-axis">0:15</text>
              <text x="240" y="156" textAnchor="middle" className="crc-svg-axis">0:30</text>
              <text x="340" y="156" textAnchor="middle" className="crc-svg-axis">0:45</text>
              <text x="430" y="156" textAnchor="middle" className="crc-svg-axis">1:00</text>

              {/* Area Fill */}
              <path
                d="M 50 20 Q 90 75, 140 85 T 240 92 T 340 100 T 430 115 L 430 140 L 50 140 Z"
                fill="url(#crcGradient)"
              />

              {/* Retention Curve Line */}
              <path
                d="M 50 20 Q 90 75, 140 85 T 240 92 T 340 100 T 430 115"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Highlight Region Marker */}
              {activeSegment === "hook" && (
                <g>
                  <rect x="75" y="15" width="45" height="125" fill="rgba(255, 74, 74, 0.12)" stroke="#ff5f56" strokeDasharray="2 2" strokeWidth="1" />
                  <circle cx="95" cy="72" r="5" fill="#ff5f56" />
                  <text x="95" y="60" textAnchor="middle" fill="#ff5f56" className="crc-svg-marker-text">-28.4% DROP</text>
                </g>
              )}
              {activeSegment === "pacing" && (
                <g>
                  <rect x="150" y="15" width="55" height="125" fill="rgba(255, 140, 0, 0.12)" stroke="#ff8c00" strokeDasharray="2 2" strokeWidth="1" />
                  <circle cx="178" cy="88" r="5" fill="#ff8c00" />
                  <text x="178" y="76" textAnchor="middle" fill="#ff8c00" className="crc-svg-marker-text">PACING SAG</text>
                </g>
              )}
              {activeSegment === "climax" && (
                <g>
                  <rect x="330" y="15" width="60" height="125" fill="rgba(0, 230, 118, 0.12)" stroke="#00e676" strokeDasharray="2 2" strokeWidth="1" />
                  <circle cx="360" cy="102" r="5" fill="#00e676" />
                  <text x="360" y="90" textAnchor="middle" fill="#00e676" className="crc-svg-marker-text">STABLE HOLD</text>
                </g>
              )}
            </svg>
          </div>
        </div>

        {/* AI Diagnosis & Recommendation Box */}
        <div className="crc-diag-box">
          <div className="crc-diag-row">
            <div className="crc-diag-col">
              <span className="crc-diag-label">SEGMENT // {current.timestamp}</span>
              <div className="crc-diag-status" style={{
                color: activeSegment === "hook" ? "#ff5f56" : activeSegment === "pacing" ? "var(--accent-orange)" : "var(--accent-green)"
              }}>
                {current.status} ({current.drop})
              </div>
            </div>
            <div className="crc-diag-col right">
              <span className="crc-diag-label">AI COACH MODULE</span>
              <div className="crc-diag-model">OpenAI Reasoning Engine</div>
            </div>
          </div>

          <div className="crc-diag-content">
            <div className="crc-diag-item">
              <span className="crc-diag-subhead">Diagnosis:</span>
              <p>{current.diagnosis}</p>
            </div>
            <div className="crc-diag-item highlight">
              <span className="crc-diag-subhead">Actionable Improvement:</span>
              <p>{current.action}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="crc-window-footer">
        <span>ARCH: NEXT.JS APP ROUTER + OPENAI + RAZORPAY ENTITLEMENT</span>
        <span>DEMO DATA</span>
      </div>
    </div>
  );
}

// =========================================================
// CASE STUDY COMPONENT (With visual architecture flows)
// =========================================================

function CaseStudy({ project, showTitle = true }) {
  const [activeTab, setActiveTab] = useState("overview");
  const isVideoFactory = project.title === "AI Video Factory";
  const isEmotionDetection = project.title === "Emotion Detection System";
  const hasAgentFlow = Array.isArray(project.flow);
 
  return (
    <article className="case-study">
      <div className="case-study-visual">
        <div className="case-study-visual-header">
          <span style={{ font: "500 9px 'DM Mono', monospace", color: "var(--muted)", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--accent)" }} />
            {isVideoFactory ? "RENDERED PROJECT OUTPUT" : isEmotionDetection ? "APPLICATION SCREENSHOT" : "SYSTEM ARCHITECTURE"}
          </span>
          <span style={{ font: "500 9px 'DM Mono', monospace", color: "var(--accent)" }}>{isVideoFactory || isEmotionDetection ? "PROJECT EVIDENCE" : "DIAGRAM"}</span>
        </div>
        
        <div className="case-study-diagram">
          {hasAgentFlow && !isVideoFactory ? (
            <div className="pipeline-flow">
              {project.flow.map((step, index) => (
                <React.Fragment key={step}>
                  <div className={`pipeline-node ${index === 1 ? "primary" : index === project.flow.length - 1 ? "output" : ""}`}>
                    <div className="pipeline-node-header">
                      <span className="pipeline-node-role">{String(index + 1).padStart(2, "0")} // SYSTEM STEP</span>
                      <span className="pipeline-node-badge">{index === 1 ? "REASONING" : index === project.flow.length - 1 ? "DELIVERY" : "CONTROLLED"}</span>
                    </div>
                    <div className="pipeline-node-title">{step}</div>
                  </div>
                  {index < project.flow.length - 1 && <div className="pipeline-arrow">↓</div>}
                </React.Fragment>
              ))}
            </div>
          ) : isVideoFactory ? (
            <div className="media-proof">
              <figure><video controls muted playsInline preload="none" poster="/portfolio/four-stroke.jpg" width={360} height={640} aria-label="Eight-second silent preview of the four-stroke engine animation"><source src="/portfolio/engine-preview.mp4" type="video/mp4" />Your browser does not support video playback.</video><figcaption>Four-stroke engine · 8s excerpt</figcaption></figure>
              <figure><video controls muted playsInline preload="none" poster="/portfolio/refrigeration.jpg" width={360} height={640} aria-label="Eight-second silent preview of the refrigeration animation"><source src="/portfolio/refrigeration-preview.mp4" type="video/mp4" />Your browser does not support video playback.</video><figcaption>Refrigeration cycle · 8s excerpt</figcaption></figure>
            </div>
          ) : isEmotionDetection ? (
            <div className="cv-inspector-frame">
              <div className="cv-inspector-preview">
                <img 
                  src="/emotion-detector-demo.png" 
                  alt="Emotion Detection System Interface" 
                  className="cv-inspector-img"
                  width={996}
                  height={788}
                />
              </div>
              <div className="cv-inspector-metrics">
                <div className="cv-metric-chip">
                  <span>Backbone</span>
                  <strong>Custom CNN</strong>
                </div>
                <div className="cv-metric-chip">
                  <span>Classes</span>
                  <strong>7 Emotions</strong>
                </div>
                <div className="cv-metric-chip">
                  <span>Inference</span>
                  <strong>OpenCV + Keras</strong>
                </div>
              </div>
            </div>
          ) : (
            <div className="pipeline-flow">
              <div className="pipeline-node">
                <div className="pipeline-node-header">
                  <span className="pipeline-node-role">01 // INTAKE</span>
                  <span className="pipeline-node-badge">Time-Series</span>
                </div>
                <div className="pipeline-node-title">Audience Retention & Drop-Off Signals</div>
              </div>

              <div className="pipeline-arrow">↓</div>

              <div className="pipeline-node primary">
                <div className="pipeline-node-header">
                  <span className="pipeline-node-role">02 // AI ENGINE</span>
                  <span className="pipeline-node-badge">OpenAI LLM</span>
                </div>
                <div className="pipeline-node-title">Behavioral Pattern Parser</div>
                <div className="pipeline-node-items">
                  • Correlate retention peaks & valleys<br/>
                  • Formulate personalized strategy recommendations
                </div>
              </div>

              <div className="pipeline-arrow">↓</div>

              <div className="pipeline-node">
                <div className="pipeline-node-header">
                  <span className="pipeline-node-role">03 // GATEWAY</span>
                  <span className="pipeline-node-badge">Razorpay</span>
                </div>
                <div className="pipeline-node-title">Verified Access & Webhook Validation</div>
              </div>

              <div className="pipeline-arrow">↓</div>

              <div className="pipeline-node output">
                <div className="pipeline-node-header">
                  <span className="pipeline-node-role" style={{ color: "var(--accent)" }}>04 // INTERFACE</span>
                  <span className="pipeline-node-badge" style={{ color: "var(--accent)", borderColor: "var(--accent)" }}>DELIVERED</span>
                </div>
                <div className="pipeline-node-title" style={{ color: "var(--accent)" }}>Interactive Strategy Dashboard (Next.js)</div>
              </div>
            </div>
          )}
        </div>

        <div className="case-study-visual-footer">
          <span style={{ font: "400 9px 'DM Mono', monospace", color: "var(--muted)" }}>{isVideoFactory ? "TAFEEM AI LABS" : "ENGINEERING OVERVIEW"}</span>
          <span style={{ font: "400 9px 'DM Mono', monospace", color: "var(--muted)" }}>{isVideoFactory ? "ACTUAL VIDEO STILLS" : "PROJECT DETAILS"}</span>
        </div>
      </div>
      
      <div className="case-study-content">
        <div className="case-study-header">
          <span className="case-study-tag">{project.tag}</span>
          {showTitle && <h3>{project.title}</h3>}
        </div>
        <p className="case-study-desc">{project.description}</p>
        
        <div className="case-study-tabs">
          <button 
            className={`case-study-tab-btn ${activeTab === "overview" ? "active" : ""}`}
            type="button" aria-pressed={activeTab === "overview"}
            onClick={() => setActiveTab("overview")}
          >
            CHALLENGE
          </button>
          <button 
            className={`case-study-tab-btn ${activeTab === "approach" ? "active" : ""}`}
            type="button" aria-pressed={activeTab === "approach"}
            onClick={() => setActiveTab("approach")}
          >
            APPROACH
          </button>
          <button 
            className={`case-study-tab-btn ${activeTab === "solution" ? "active" : ""}`}
            type="button" aria-pressed={activeTab === "solution"}
            onClick={() => setActiveTab("solution")}
          >
            SOLUTION
          </button>
        </div>

        <div className="case-study-tab-pane">
          {activeTab === "overview" && (
            <div>
              {project.challenge ? (
                <p>{project.challenge}</p>
              ) : isVideoFactory ? (
                <p>Creating short-form video content manually requires intensive friction: writing structural scripts, recording audio assets, lining up captions frame-by-frame, and editing final files. The challenge was building an end-to-end automated pipeline to eliminate manual editing bottlenecks entirely.</p>
              ) : isEmotionDetection ? (
                <p>Analyzing facial cues to classify human emotions requires both robust deep learning models and clean user interfaces. The challenge was building a lightweight, local system that pre-processes facial inputs, executes real-time inference, and accurately maps facial structures to emotional categories.</p>
              ) : (
                <p>Audience retention is critical for digital creators, but understanding raw analytics dashboard signals can be difficult and leads to guesswork. The challenge was creating a client-facing intelligent coach that parses engagement files and outputs clear, personalized improvement guidelines.</p>
              )}
            </div>
          )}
          {activeTab === "approach" && (
            <div>
              {project.approach ? (
                <p>{project.approach}</p>
              ) : isVideoFactory ? (
                <p>Developed an automated pipeline using Python to orchestrate assets. Custom script logic processes dynamic captions alignment and times frames with audio signals. FFmpeg is leveraged in the background as the rendering core to layer audio and video streams together.</p>
              ) : isEmotionDetection ? (
                <p>Trained a Convolutional Neural Network (CNN) using TensorFlow and Keras on dataset benchmarks. Integrated OpenCV for image loading, preprocessing, and face detection cascades. Developed a desktop UI using Tkinter to allow users to upload images and review emotion predictions instantly.</p>
              ) : (
                <p>Designed a Next.js framework integrating OpenAI's API. The pipeline processes uploaded engagement graphs and passes behavioral prompts to LLM endpoints trained on optimal retention schemas. Handled payments and gatekeeping using a Razorpay payment flow.</p>
              )}
            </div>
          )}
          {activeTab === "solution" && (
            <div>
              {project.solution ? (
                <p>{project.solution}</p>
              ) : isVideoFactory ? (
                <p>A fully functioning automated toolchain. By providing structured scripts and assets, the pipeline outputs dynamic, rendered videos with embedded, synced captions, streamlining production workflows and reducing manual creation effort.</p>
              ) : isEmotionDetection ? (
                <p>A standalone desktop application. Upon image upload, the pipeline detects and isolates facial bounds, runs CNN inference, and provides visual confidence charts mapping the detected face to one of seven core emotional states.</p>
              ) : (
                <p>An interactive, payment-gated web tool. Creators purchase access, upload their retention data, and receive structured, prompt-generated video strategy recommendations directly inside their dashboard interface.</p>
              )}
            </div>
          )}
        </div>

        <div className="case-study-tech">
          {project.tech.map((t) => (
            <span className="case-study-tech-pill" key={t}>{t}</span>
          ))}
        </div>

        <div className="case-study-links">
          {project.href ? (
            <a className="case-study-link" href={project.href} target="_blank" rel="noreferrer">
              {project.linkLabel || "View Source Code"} <Icons.External />
            </a>
          ) : (
            <Link className="case-study-link" href="/#contact">Request a project walkthrough <Icons.External /></Link>
          )}
        </div>
      </div>
    </article>
  );
}

// =========================================================
// CAPABILITIES CONSOLE COMPONENT
// =========================================================

function CapabilitiesConsole() {
  const [activeConsoleTab, setActiveConsoleTab] = useState("clean");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(consoleContent[activeConsoleTab].code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="console-wrapper">
      <div className="console-menu">
        <button 
          className={`console-menu-btn ${activeConsoleTab === "clean" ? "active" : ""}`}
          onClick={() => setActiveConsoleTab("clean")}
        >
          <span>Data Cleaning</span>
        </button>
        <button 
          className={`console-menu-btn ${activeConsoleTab === "automate" ? "active" : ""}`}
          onClick={() => setActiveConsoleTab("automate")}
        >
          <span>Workflow Automation</span>
        </button>
        <button 
          className={`console-menu-btn ${activeConsoleTab === "sql" ? "active" : ""}`}
          onClick={() => setActiveConsoleTab("sql")}
        >
          <span>SQL Optimization</span>
        </button>
        <button 
          className={`console-menu-btn ${activeConsoleTab === "dashboard" ? "active" : ""}`}
          onClick={() => setActiveConsoleTab("dashboard")}
        >
          <span>Dashboards & Analytics</span>
        </button>
        <button 
          className={`console-menu-btn ${activeConsoleTab === "python" ? "active" : ""}`}
          onClick={() => setActiveConsoleTab("python")}
        >
          <span>Python Debugging</span>
        </button>
        <button 
          className={`console-menu-btn ${activeConsoleTab === "scrape" ? "active" : ""}`}
          onClick={() => setActiveConsoleTab("scrape")}
        >
          <span>Web Scraping & ETL</span>
        </button>
        <button 
          className={`console-menu-btn ${activeConsoleTab === "excel" ? "active" : ""}`}
          onClick={() => setActiveConsoleTab("excel")}
        >
          <span>Excel & Formulas</span>
        </button>
      </div>

      <div className="console-display">
        <div>
          <span className="section-kicker">CAPABILITY_NODE</span>
          <h3 style={{ margin: "0 0 12px 0", fontSize: 20 }}>{consoleContent[activeConsoleTab].title}</h3>
          <p style={{ color: "var(--muted)", fontSize: 13.5, lineHeight: 1.7, margin: 0 }}>
            {consoleContent[activeConsoleTab].desc}
          </p>
        </div>

        <div>
          <div className="console-terminal-bar">
            <div className="console-terminal-dots">
              <span style={{ background: "#ff5f56" }} />
              <span style={{ background: "#ffbd2e" }} />
              <span style={{ background: "#27c93f" }} />
            </div>
            <span className="console-terminal-file">
              {consoleContent[activeConsoleTab].file}
            </span>
            <button className={`copy-btn ${copied ? "copied" : ""}`} onClick={handleCopy}>
              {copied ? (
                <>
                  <Icons.Check />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Icons.Copy />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>
          <pre className="console-code-block">
            <code>{consoleContent[activeConsoleTab].code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}

// =========================================================
// MAIN PAGE COMPONENT
// =========================================================


const featuredNames = ["AI Video Factory", "Creator Retention Coach", "AI Operations Agent", "CampaignCrew AI"];
const slugByTitle = {
  "Creator Retention Coach": "creator-retention-coach",
  "AI Operations Agent": "ai-operations-agent",
  "CampaignCrew AI": "campaigncrew-ai",
  "AI Video Factory": "ai-video-factory",
  "ReplyGuard AI": "replyguard-ai",
  "Taf’s Pilot": "tafs-pilot",
  "Verified Shopping Assistant": "verified-shopping-assistant",
  "Emotion Detection System": "emotion-detection-system"
};
const compactDescriptions = {
  "Creator Retention Coach": "Live AI script analysis, retention risk diagnosis and actionable rewrites.",
  "AI Operations Agent": "Tool-using workflows with typed state, approvals, retries and audit trails.",
  "CampaignCrew AI": "Visual and copy agents collaborating on campaigns, with human approval.",
  "AI Video Factory": "Offline-first multimodal video production with semantic retrieval, resumable workflows, AI quality checks and release approvals.",
  "ReplyGuard AI": "Gemini-powered message analysis with three alternative replies.",
  "Taf’s Pilot": "Autonomous video production with human checkpoints and media validation.",
  "Verified Shopping Assistant": "Tool-using shopping agent with deterministic fee and offer verification.",
  "Emotion Detection System": "CNN-based facial expression classification with OpenCV and a desktop interface."
};


function PortfolioNav() {
  const pathname = usePathname();
  const links = [["Home", "/"], ["Projects", "/projects"], ["Expertise", "/expertise"], ["About", "/about"]];
  return <nav className="nav" aria-label="Primary navigation">
    <Link className="brand" href="/">AISAN<span>.</span></Link>
    <div className="nav-links">
      {links.map(([label, href]) => {
        const active = href === "/" ? pathname === "/" : pathname === href || pathname?.startsWith(href + "/");
        return <Link href={href} key={href} aria-current={active ? "page" : undefined}>{label}</Link>;
      })}
    </div>
    <Link className="nav-cta" href="/#contact"><span>Work With Me</span><Icons.External /></Link>
  </nav>;
}
function PortfolioFooter() {
  return <footer className="footer"><Link className="footer-logo" href="/">AISAN<span>.</span></Link><p>© 2026 Aisan Tafeem Amair · AI &amp; ML Engineering</p></footer>;
}
function PortfolioShell({ children, inner = false }) {
  return <main className={inner ? "inner-page" : "portfolio-home"}>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <div className="ambient-glow glow-hero" />
    <PortfolioNav />
    <div id="main-content" tabIndex={-1}>{children}</div>
    <PortfolioFooter />
  </main>;
}
function PageHeading({ title, description, back = false }) {
  return <header className="section route-heading">
    {back && <Link href="/projects" className="compact-inline-link">← All projects</Link>}
    <h1>{title}</h1>
    <p>{description}</p>
  </header>;
}
const projectEvidence = {
  "Creator Retention Coach": { label: "LIVE AI PRODUCT", result: "Five-signal script diagnosis · Three rewrite options", steps: ["Script", "Risk analysis", "Rewrites"] },
  "AI Operations Agent": { label: "RELIABLE AGENT WORKFLOW", result: "Human approvals · Retries · Persistent audit events", steps: ["Request", "Plan + tools", "Approve", "Audit"] },
  "CampaignCrew AI": { label: "MULTI-AGENT SYSTEM", result: "Visual and copy collaboration · Approved-only export", steps: ["Brief", "Visual + copy", "Review", "Export"] },
  "AI Video Factory": { label: "ACTUAL VIDEO OUTPUTS", result: "210 local regression checks · 3/3 hosted CI jobs passed", media: true },
  "ReplyGuard AI": { label: "WORKING MVP", result: "Tone and risk analysis · Three reply styles", steps: ["Message", "Risk analysis", "Replies"] },
  "Taf’s Pilot": { label: "AGENTIC MEDIA PRODUCTION", result: "Human checkpoints · Render inspection · Recovery", steps: ["Plan", "Produce", "Inspect", "Correct"] },
  "Verified Shopping Assistant": { label: "DETERMINISTIC VERIFICATION", result: "Verified mandatory fees · Policy-based ranking", steps: ["Search", "Verify", "Rank"] },
  "Emotion Detection System": { label: "COMPUTER VISION APPLICATION", result: "Custom CNN · Seven emotion categories", image: true },
};
function ProjectEvidence({ project }) {
  const evidence = projectEvidence[project.title];
  if (!evidence) return null;
  const crc = project.title === "Creator Retention Coach";
  const ops = project.title === "AI Operations Agent";
  const campaign = project.title === "CampaignCrew AI";
  return <div className={"project-evidence" + (evidence.media ? " project-evidence-media" : "")}>
    {evidence.media ? <div className="evidence-thumbnails">
      <div><img src="/portfolio/four-stroke.jpg" alt="Actual four-stroke engine educational video output" width={360} height={640} loading="lazy" /></div>
      <div><img src="/portfolio/refrigeration.jpg" alt="Actual refrigerator educational video output" width={360} height={640} loading="lazy" /></div>
      <span className="evidence-play" aria-hidden="true">▶</span>
    </div> : evidence.image ? <img className="evidence-application" src="/emotion-detector-demo.png" alt="Actual Emotion Detection desktop application" width={996} height={788} loading="lazy" />
      : crc ? <div className="evidence-diagram evidence-crc"><div className="evidence-input"><strong>Script</strong><i/><i/><i/></div><span className="diagram-arrow" aria-hidden="true">→</span><div className="evidence-signal"><strong>5 retention signals</strong><span>Hook · Pacing · Emotion</span><span>Value · Call to action</span></div><span className="diagram-arrow" aria-hidden="true">→</span><div className="evidence-output"><strong>3 rewrites</strong><span>Actionable options</span></div></div>
      : ops ? <div className="evidence-diagram evidence-ops"><div className="evidence-input"><strong>Request</strong><span>Plan + tools</span></div><span className="diagram-arrow" aria-hidden="true">→</span><div className="evidence-gate"><strong>Human approval</strong><span>Validate · Retry</span></div><span className="diagram-arrow" aria-hidden="true">→</span><div className="evidence-output"><strong>Audit trail</strong><span>Persistent events</span></div></div>
      : campaign ? <div className="evidence-diagram evidence-campaign"><div className="evidence-input"><strong>Campaign brief</strong></div><span className="diagram-arrow" aria-hidden="true">→</span><div className="evidence-parallel"><div>Visual agent</div><div>Copy agent</div></div><span className="diagram-arrow" aria-hidden="true">→</span><div className="evidence-output"><strong>Review</strong><span>Approved export</span></div></div>
      : <div className="evidence-flow" aria-label="Architecture overview">{evidence.steps.map((step, index) => <React.Fragment key={step}><span className={index === evidence.steps.length - 1 ? "evidence-node outcome-node" : "evidence-node"}>{step}</span>{index < evidence.steps.length - 1 && <span aria-hidden="true" className="evidence-arrow">›</span>}</React.Fragment>)}</div>}
    <div className="evidence-caption">{evidence.media ? "Actual project outputs · Watch previews in case study" : evidence.image ? "Actual project evidence" : "System workflow overview"}</div>
  </div>;
}

function ProjectSummary({ project }) {
  const isCRC = project.title === "Creator Retention Coach";
  const slug = slugByTitle[project.title];
  const evidence = projectEvidence[project.title];
  return <article className="premium-project compact-project" id={isCRC ? "flagship-product" : undefined}>
    <Link href={"/projects/" + slug} className="project-evidence-link" aria-label={"View " + project.title + " case study"}><ProjectEvidence project={project} /></Link>
    <div className="premium-project-body">
      <span className="compact-project-tag">{isCRC ? "LIVE PRODUCT" : project.tag}</span>
      <h3><Link href={"/projects/" + slug}>{project.title}</Link></h3>
      <p>{compactDescriptions[project.title] || project.description}</p>
      {evidence && <p className="project-result"><Icons.Check /> {evidence.result}</p>}
      <div className="compact-tech">
        {project.tech.slice(0,3).map(tech => <span key={tech}>{tech}</span>)}
      </div>
      <div className="compact-project-actions">
        <Link href={"/projects/" + slug} className="project-primary-link">View case study <Icons.External /></Link>
        {project.href && <a href={project.href} target="_blank" rel="noreferrer">{project.linkLabel || "Source code"} <Icons.External /></a>}
      </div>
    </div>
  </article>;
}

function ContactPanel() {
  const [copied, setCopied] = useState(false);
  async function copyEmail() {
    try { await navigator.clipboard.writeText("aisantafeem@gmail.com"); setCopied(true); }
    catch { setCopied(false); }
  }
  return <section id="contact" className="section compact-section premium-contact">
    <div className="contact-intro"><h2>Have a challenge worth solving?</h2>
      <p>Tell me what you need to build, automate or improve. Let’s find the right technical approach.</p>
      <div className="contact-email-row"><a href="mailto:aisantafeem@gmail.com">aisantafeem@gmail.com</a><button type="button" onClick={copyEmail} aria-label={copied ? "Email copied" : "Copy email address"}><Icons.Copy /> {copied ? "Copied" : "Copy"}</button><span aria-live="polite" className="sr-only">{copied ? "Email copied to clipboard" : ""}</span></div>
    </div>
    <div className="contact-options">
      <article><h3>For businesses</h3><p>AI solutions, workflow automation, data projects and technical consulting.</p><a href="mailto:aisantafeem@gmail.com?subject=AI%20Project%20Enquiry" className="button primary">Discuss a project <Icons.External /></a></article>
      <article><h3>For recruiters</h3><p>AI engineering roles, contracts and technical collaborations.</p><a href="mailto:aisantafeem@gmail.com?subject=AI%20Engineering%20Opportunity" className="button secondary">Get in touch <Icons.External /></a><a href="/portfolio/Aisan_Tafeem_Amair_AI_Engineer_Resume.pdf" download className="compact-inline-link">Download résumé ↓</a></article>
    </div>
    <div className="contact-socials"><a href="https://github.com/tafeemamair" target="_blank" rel="noreferrer"><Icons.GitHub /> GitHub</a><a href="https://www.linkedin.com/in/aisan-tafeem-amair-721400147/" target="_blank" rel="noreferrer"><Icons.LinkedIn /> LinkedIn</a></div>
  </section>;
}

export function Home() {
  return <PortfolioShell>
    <section id="home" className="hero section premium-hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span className="dot" /> AVAILABLE FOR AI ENGINEERING &amp; CLIENT WORK</div>
          <p className="hero-name">Aisan Tafeem Amair <span>·</span> Founder, Tafeem AI Labs</p>
          <h1>AI systems that <em>work in the real world.</em></h1>
          <p className="hero-text">I build AI agents, workflow automation and intelligent products that turn complex problems into reliable, usable systems.</p>
          <div className="hero-actions">
            <a className="button primary" href="#contact">Discuss a project <Icons.External /></a>
            <Link className="button secondary" href="/projects">Explore my work <Icons.External /></Link>
          </div>
          <div className="hero-meta"><a href="/portfolio/Aisan_Tafeem_Amair_AI_Engineer_Resume.pdf" download>Download résumé ↓</a><span>Hyderabad, India · Remote</span></div>
        </div>
        <figure className="hero-portrait">
          <img src="/portfolio/profile.webp" alt="Portrait of Aisan Tafeem Amair" width={1145} height={1374} fetchPriority="high" />
          <figcaption><strong>Aisan Tafeem Amair</strong><span>AI &amp; ML Engineer</span></figcaption>
        </figure>
      </div>
    </section>

    <section className="section credibility-bar" id="freelance-experience" aria-label="Portfolio and client experience">
      <a href="https://www.fiverr.com/tafeem_amair" target="_blank" rel="noreferrer"><strong>4.9<span>/5</span></strong><span>Fiverr rating · 10+ reviews</span><Icons.External /></a>
      <div><strong>13<span>+</span></strong><span>Completed contracts and orders</span></div>
      <Link href="/projects"><strong>8</strong><span>Technical project case studies</span><Icons.External /></Link>
    </section>

    <div className="section recognition-home"><Link href="/about#recognition" className="recognition-strip" aria-label="Read about the third-place Best Use of Moss award"><span className="recognition-mark" aria-hidden="true"><Icons.Star /></span><div><strong>3rd place · Best Use of Moss</strong><span>YC Fall 2026 × Moss · The Zero-Latency Builder Sprint</span></div><span className="recognition-link">View award <Icons.External /></span></Link></div>

    <section id="work" className="section compact-section">
      <div className="premium-section-heading"><div><h2>Selected work</h2><p>Explore real products, engineered workflows and delivered outputs.</p></div><Link className="compact-inline-link" href="/projects">All 8 projects <Icons.External /></Link></div>
      <div className="compact-project-grid premium-project-grid">
        {featuredNames.map(name => projects.find(project => project.title === name)).filter(Boolean).map(project => <ProjectSummary key={project.title} project={project}/>)}
      </div>
    </section>

    <section id="services" className="section compact-section">
      <div className="premium-section-heading"><div><h2>What I can help you build</h2><p>From the first technical conversation to a usable solution.</p></div><Link className="compact-inline-link" href="/expertise">Explore expertise <Icons.External /></Link></div>
      <div className="compact-service-grid premium-services">
        {[
          [Icons.AI, "AI agents", "Turn complex tasks into controlled workflows using tools, validation and human approval."],
          [Icons.Automation, "Workflow automation", "Reduce repetitive manual operations with API integrations and reliable orchestration."],
          [Icons.ML, "Applied machine learning", "Develop predictive, classification and computer vision solutions using appropriate data and models."],
          [Icons.Data, "Data & analytics", "Convert raw data into meaningful reports, dashboards and practical decisions."]
        ].map(([Icon,title,description]) => <article className="compact-service" key={title}><span className="premium-service-icon"><Icon /></span><div><h3>{title}</h3><p>{description}</p></div></article>)}
      </div>
    </section>

    <section id="about" className="section compact-section premium-about">
      <div>
        <h2>Engineering discipline. <em>AI systems thinking.</em></h2>
        <p>My mechanical engineering coursework shaped how I approach problems. I now build practical AI systems with clear boundaries, validation and reliable delivery through Tafeem AI Labs.</p>
        <Link className="compact-inline-link" href="/about">More about my experience <Icons.External /></Link>
      </div>
      <blockquote><div className="rating-stars" aria-label="Five stars"><Icons.Star /><Icons.Star /><Icons.Star /><Icons.Star /><Icons.Star /></div><p>“Excellent work done on time, nice communication.”</p><cite>Fiverr client · Research &amp; Business Support</cite><Link className="compact-inline-link" href="/about#testimonials">Client feedback <Icons.External /></Link></blockquote>
    </section>
    <ContactPanel />
  </PortfolioShell>;
}

export function ProjectsPage() {
  const ordered = [...featuredNames.map(name => projects.find(project => project.title === name)).filter(Boolean), ...projects.filter(project => !featuredNames.includes(project.title))];
  return <PortfolioShell inner>
    <PageHeading title="Projects" description="Explore eight projects in AI agents, intelligent applications, data engineering and automation. Each case study includes the problem, approach, technology and result." />
    <section className="section route-content" aria-label="All projects">
      <div className="compact-project-grid">{ordered.map(project => <ProjectSummary key={project.title} project={project}/>)}</div>
    </section>
  </PortfolioShell>;
}

export function ProjectDetailPage({ slug }) {
  const project = projects.find(item => slugByTitle[item.title] === slug);
  if (!project) return <PortfolioShell inner><PageHeading title="Project not found" description="Explore the other projects in my portfolio." back /></PortfolioShell>;
  return <PortfolioShell inner>
    <PageHeading title={project.title} description={project.description} back/>
    <section className="section project-detail-proof" aria-label="Project evidence and links">
      <div><strong>What this demonstrates</strong><p>{projectEvidence[project.title]?.result || project.solution}</p></div>
      <div className="project-detail-actions">
        {project.href && <a className="button secondary" href={project.href} target="_blank" rel="noreferrer">{project.linkLabel || "View source code"} <Icons.External /></a>}
        <Link href="/#contact" className="button primary">Discuss similar work <Icons.External /></Link>
      </div>
    </section>
    {slug === "creator-retention-coach" ? <>
      {/* FLAGSHIP PRODUCT — CREATOR RETENTION COACH */}
      <section id="flagship-product" className="section flagship-section">
        <div className="flagship-container">
          <div className="flagship-content">
            <div className="flagship-eyebrow">
              <span className="flagship-live-dot" />
              <span>FLAGSHIP PRODUCT</span>
            </div>
            <h2>Product overview</h2>
            <p className="flagship-subtitle">
              AI script analysis for short-form video creators
            </p>
            <p className="flagship-desc">
              A live AI product that evaluates scripts before filming, flags potential drop-off risks using five retention signals, and generates three alternative rewrites for creators. The adjacent chart is illustrative, not measured audience data.
            </p>

            {/* Product Workflow */}
            <div className="flagship-workflow">
              <div className="flagship-workflow-header">
                <span className="flagship-workflow-label">PRODUCT WORKFLOW</span>
                <span className="flagship-workflow-chain">Analyze → Diagnose → Improve → Re-analyze</span>
              </div>
              <div className="flagship-workflow-grid">
                <div className="flagship-step">
                  <div className="flagship-step-num">01</div>
                  <div className="flagship-step-title">Analyze</div>
                  <p>Receives a short-form video script.</p>
                </div>
                <div className="flagship-step">
                  <div className="flagship-step-num">02</div>
                  <div className="flagship-step-title">Diagnose</div>
                  <p>Scores hook, pacing, emotion, value, and call to action.</p>
                </div>
                <div className="flagship-step">
                  <div className="flagship-step-num">03</div>
                  <div className="flagship-step-title">Improve</div>
                  <p>Highlights potential drop-off risks and offers three rewrites.</p>
                </div>
                <div className="flagship-step">
                  <div className="flagship-step-num">04</div>
                  <div className="flagship-step-title">Re-analyze</div>
                  <p>Lets creators refine the script before recording.</p>
                </div>
              </div>
            </div>

            <div className="flagship-meta">
              <div className="flagship-tech-pills">
                <span className="flagship-tech-pill">Next.js</span>
                <span className="flagship-tech-pill">React</span>
                <span className="flagship-tech-pill">OpenAI</span>
                <span className="flagship-tech-pill">Razorpay</span>
                <span className="flagship-tech-pill">Script Analytics</span>
              </div>
              <div className="flagship-cta-wrap">
                <a
                  className="button primary flagship-cta"
                  href="https://www.creatorretentioncoach.in/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>View Live Product</span>
                  <Icons.External />
                </a>
              </div>
            </div>
          </div>

          <div className="flagship-visual-col">
            <CRCProductVisual />
          </div>
        </div>
      </section>


      <section className="section route-content">
        <h2>Engineering case study</h2>
        <div className="detail-explanation-grid">{[["Challenge",project.challenge],["Approach",project.approach],["Result",project.solution]].map(([label,body])=><article key={label}><h3>{label}</h3><p>{body}</p></article>)}</div>
      </section>
    </> : <section className="section route-content"><CaseStudy project={project} showTitle={false}/></section>}
    {slug === "ai-video-factory" && <>
      <section className="section route-content">
        <h2>Production architecture</h2>
        <div className="detail-explanation-grid">
          <article><h3>01 · Plan and ground</h3><p>BGE-small semantic retrieval ranks local source and asset candidates. A provider-independent planner validates structured scenes, pacing and source traceability; the owner approves the plan before asset readiness checks.</p></article>
          <article><h3>02 · Produce and align</h3><p>Offline Kokoro synthesis creates a measured narration manifest. Faster-Whisper provides word-level caption estimates, and job-specific Remotion inputs drive the vertical MP4 render without cross-job contamination.</p></article>
          <article><h3>03 · Verify and release</h3><p>FFmpeg certifies technical media properties. RapidOCR, localized motion checks, dHash and advisory CLIP support visual review. Bounded revision recommendations and hash-bound owner approval govern release.</p></article>
        </div>
        <p>Persistent checkpoints, shared resource locks, artifact fingerprinting, targeted invalidation and structured event logs support recovery and repeatability across all eight stages.</p>
      </section>
      <section className="section route-content">
        <h2>Measured engineering results</h2>
        <div className="detail-explanation-grid">
          <article><h3>210/210 local checks</h3><p>202 Python tests and eight Remotion checks passed on the merged release. Hosted Windows/Linux CI passed all three jobs: 199 Python tests passed with three documented skips, eight Remotion checks passed, and the security scan found no secrets.</p></article>
          <article><h3>31.8s release-approved pilot</h3><p>The touchscreen explainer was corrected from 26.23s to 31.8s against a 30–40s target. Its normalized ASR WER was 3.7%; the owner reviewed the remaining pronunciation and visual QA flags before release.</p></article>
          <article><h3>Offline inference &amp; LLMOps</h3><p>Pinned CPU models, environment health checks, model and prompt lineage, a golden evaluation harness and sample-aware drift reporting. No paid API expenditure was reported for the local production runs.</p></article>
        </div>
        <p>Results are from the December 2026 release and small local evaluation datasets, not a general accuracy guarantee. Model-dependent inference is evaluated locally, not in hosted CI. The source repository is private; commercial end-to-end acceptance remains pending. New diagrams and factual review may require human input.</p>
      </section>
    </>}
    <section className="section route-next"><Link className="button secondary" href="/projects">← All projects</Link><Link href="/#contact" className="button primary">Discuss a project <Icons.External /></Link></section>
  </PortfolioShell>;
}

export function ExpertisePage() {
  return <PortfolioShell inner>
    <PageHeading title="Expertise" description="Practical AI engineering, automation, data science and machine learning. Explore architecture, code examples, technology and development approach." />
    <div className="section route-jump" aria-label="Expertise sections"><a href="#services">Capabilities</a><a href="#quick-data">Interactive demos</a><a href="#toolkit">Technology stack</a><a href="#process">Methodology</a></div>
      {/* TRUST STRIP WITH PILLAR ICONS */}
      <div className="trust-strip">
        <div>
          <div className="trust-pillar-header">
            <span className="trust-pillar-icon"><Icons.Data /></span>
            <strong>DATA</strong>
          </div>
          <span>Analysis · Insights · Visualization</span>
        </div>
        <div>
          <div className="trust-pillar-header">
            <span className="trust-pillar-icon"><Icons.ML /></span>
            <strong>ML</strong>
          </div>
          <span>Prediction · Forecasting · Modeling</span>
        </div>
        <div>
          <div className="trust-pillar-header">
            <span className="trust-pillar-icon"><Icons.AI /></span>
            <strong>AGENTS</strong>
          </div>
          <span>Reasoning · Tools · Guardrails</span>
        </div>
        <div>
          <div className="trust-pillar-header">
            <span className="trust-pillar-icon"><Icons.Automation /></span>
            <strong>BUILD</strong>
          </div>
          <span>APIs · Workflows · Production</span>
        </div>
      </div>


      {/* SERVICES WITH STRUCTURED CARDS & WORKFLOW VISUAL */}
      <section id="services" className="section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">
              <span className="section-kicker-dot" />
              SERVICES
            </span>
            <h2>Systems built around <em>the problem.</em></h2>
          </div>
          <p className="section-desc">
            I focus on useful systems: explicit workflows, reliable tool use, deterministic validation, and clear delivery rather than complexity for its own sake.
          </p>
        </div>
        
        <div className="capabilities-matrix">
          {services.map((service) => {
            const ServiceIcon = service.icon;
            return (
              <article className="capability-card" key={service.number}>
                <div>
                  <div className="capability-card-top">
                    <span className="capability-num">{service.number} // CAPABILITY</span>
                    <div className="capability-icon-pill">
                      <ServiceIcon />
                    </div>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </div>
                <div className="capability-tags">
                  {service.items.map((item) => (
                    <span className="tech-tag" key={item}>{item}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* AUTOMATION ARCHITECTURE BLUEPRINT */}
        <AutomationWorkflowVisual />
      </section>

      {/* QUICK DATA & CAPABILITIES CONSOLE */}
      <section id="quick-data" className="section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">
              <span className="section-kicker-dot" />
              TECHNICAL CAPABILITIES CONSOLE
            </span>
            <h2>Technical capabilities, in practice.</h2>
          </div>
          <p className="section-desc">
            Explore representative code patterns across data, automation, and AI engineering.
          </p>
        </div>
        <CapabilitiesConsole />
        <div className="training-demo"><HeroVisualizer /></div>
      </section>

      {/* TECHNICAL FOCUS / TOOLKIT WITH AUTHENTIC LOGOS */}
      <section id="toolkit" className="section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">
              <span className="section-kicker-dot" />
              TOOLKIT
            </span>
            <h2>Technologies & capabilities.</h2>
          </div>
          <p className="section-desc">Technologies and frameworks demonstrated across the current portfolio codebases — from ML foundations to agentic production systems.</p>
        </div>
        <div className="toolkit-grid">
          {toolkitData.map((tool) => {
            const LogoComponent = TechLogos[tool.logo] || Icons.Build;
            return (
              <div className="toolkit-card" key={tool.name}>
                <div>
                  <div className="toolkit-card-top">
                    <div className="toolkit-icon-wrap">
                      <LogoComponent />
                    </div>
                    <span className="toolkit-badge">{tool.category}</span>
                  </div>
                  <div className="toolkit-name">{tool.name}</div>
                </div>
                <p className="toolkit-desc">{tool.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">
              <span className="section-kicker-dot" />
              METHODOLOGY
            </span>
            <h2>From problem to reliable system.</h2>
          </div>
          <p className="section-desc">A practical build path that keeps reasoning flexible while making validation, control, and delivery explicit.</p>
        </div>
        <div className="process-grid">
          {[
            ["01", "Understand", "Understand the problem, desired outcome, available data, and technical requirements.", Icons.Search],
            ["02", "Analyze", "Examine the data, workflow, and constraints to identify the most practical approach.", Icons.Chart],
            ["03", "Build", "Implement the right data, machine learning, AI agent, or automation architecture.", Icons.Build],
            ["04", "Validate", "Test outputs, enforce deterministic rules, and handle failure paths before delivery.", Icons.Chart],
            ["05", "Deliver", "Provide a usable system with clear boundaries, documentation, and practical next steps.", Icons.Deliver]
          ].map(([n, title, text, StepIcon]) => (
            <div className="process-item" key={n}>
              <div>
                <div className="process-item-header">
                  <span className="process-step">{n} // PHASE</span>
                  <div className="process-icon-wrap">
                    <StepIcon />
                  </div>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>


  </PortfolioShell>;
}

export function AboutPage() {
  return <PortfolioShell inner>
    <PageHeading title="About Aisan" description="AI &amp; ML Engineer, founder of Tafeem AI Labs, based in Hyderabad, India."/>
    <section className="section route-content about-profile">
      <figure className="hero-portrait"><img src="/portfolio/profile.webp" alt="Aisan Tafeem Amair" width={1145} height={1374} loading="eager" /></figure>
      <div><h2>Engineering discipline. <em>AI systems thinking.</em></h2>
        <p>My background in Mechanical Engineering trained me to approach problems systematically — breaking complex problems down, understanding constraints, and working toward practical solutions. I later transitioned into Data Science, Machine Learning, and AI, combining that engineering discipline with modern data and AI technologies.</p>
        <p>I founded Tafeem AI Labs to bring practical AI, automation, data solutions, and AI-assisted media production to businesses. My personal work focuses on useful, testable, and understandable systems.</p>
        <a href="/portfolio/Aisan_Tafeem_Amair_AI_Engineer_Resume.pdf" download className="button primary">Download Résumé ↓</a>
        <div className="about-quote route-quote"><p>“Understand the problem. Work with the data. Build the solution. Deliver something useful.”</p><strong>AISAN TAFEEM AMAIR</strong></div>
      </div>
    </section>
      <section id="recognition" className="section compact-section recognition-section">
        <div className="premium-section-heading"><div><h2>Honors &amp; recognition</h2><p>Recognition for building and presenting practical AI solutions.</p></div></div>
        <article className="award-card">
          <div className="award-number"><Icons.Star /><strong>3rd</strong><span>PLACE</span></div>
          <div className="award-content"><span className="certification-type">HACKATHON AWARD · SEPTEMBER 2026</span><h3>Best Use of Moss</h3><p className="award-event">YC Fall 2026 × Moss: The Zero-Latency Builder Sprint</p><p>Recognized by AI House × HiDevs for LiveBrief, a real-time AI research copilot built around fast retrieval and traceable evidence. The organizer confirmed the third-place category award.</p>
          <div className="award-links"><a className="compact-inline-link" href="https://devpost.com/software/livebrief" target="_blank" rel="noreferrer">Explore LiveBrief <Icons.External /></a><a className="compact-inline-link" href="https://www.linkedin.com/in/aisan-tafeem-amair-721400147/" target="_blank" rel="noreferrer">LinkedIn honors <Icons.External /></a></div></div>
        </article>
        <div className="devpost-note"><span>Also built and submitted projects across in-person and online hackathons.</span><a href="https://devpost.com/aisantafeem/achievements" className="compact-inline-link" target="_blank" rel="noreferrer">Devpost achievements <Icons.External /></a></div>
      </section>
      {/* CLIENT ENGAGEMENT & SUPPORT */}
      <section id="freelance-experience" className="section freelance-section">
        <div>
          <span className="section-kicker">
            <span className="section-kicker-dot" />
            CLIENT ENGAGEMENT
          </span>
          <h2>Available for practical AI work.</h2>
          <p className="section-desc" style={{ marginTop: 20 }}>
            Alongside building AI systems and data products, I remain available for focused client work across AI, automation, data analysis, and technical problem-solving.
          </p>
          <div style={{ marginTop: 32 }}>
            <a className="button secondary" href="https://www.fiverr.com/tafeem_amair" target="_blank" rel="noreferrer">
              <span>View Fiverr Profile</span>
              <Icons.External />
            </a>
          </div>
        </div>
        <div className="freelance-stats">
          <div className="stat-box">
            <div className="stat-box-icon"><Icons.Star /></div>
            <div className="stat-num">4.9/5</div>
            <div className="rating-stars">
              <Icons.Star />
              <Icons.Star />
              <Icons.Star />
              <Icons.Star />
              <Icons.Star />
            </div>
            <div className="stat-lbl">Fiverr rating across 10+ client reviews</div>
          </div>
          <div className="stat-box">
            <div className="stat-box-icon"><Icons.Action /></div>
            <div className="stat-num">13+</div>
            <div className="stat-lbl" style={{ marginTop: 12 }}>Completed contracts and international orders</div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">
              <span className="section-kicker-dot" />
              TESTIMONIALS
            </span>
            <h2>Client feedback.</h2>
          </div>
          <p className="section-desc">Reviews received from international business support and data-related operations.</p>
        </div>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-top">
              <span className="verified-tag">
                <Icons.Verified />
                <span>VERIFIED ORDER</span>
              </span>
              <div className="rating-stars">
                <Icons.Star />
                <Icons.Star />
                <Icons.Star />
                <Icons.Star />
                <Icons.Star />
              </div>
            </div>
            <blockquote>"Excellent work done on time, nice communication."</blockquote>
            <cite>— Fiverr client, Research & Business Support</cite>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-top">
              <span className="verified-tag">
                <Icons.Verified />
                <span>VERIFIED ORDER</span>
              </span>
              <div className="rating-stars">
                <Icons.Star />
                <Icons.Star />
                <Icons.Star />
                <Icons.Star />
                <Icons.Star />
              </div>
            </div>
            <blockquote>"Exceeded expectations — professionalism, quick responsiveness, went above and beyond."</blockquote>
            <cite>— Fiverr client, Business Support Project</cite>
          </div>
        </div>
      </section>

      <section id="certifications" className="section compact-section certifications-section">
        <div className="premium-section-heading"><div><h2>Certifications &amp; professional development</h2><p>Completed training, job simulations and hands-on learning, presented by credential type.</p></div><a className="compact-inline-link" href="https://www.linkedin.com/in/aisan-tafeem-amair-721400147/" target="_blank" rel="noreferrer">LinkedIn <Icons.External /></a></div>
        <div className="credential-grid">
        {[{"initial":"AI","title":"Build with AI Bootcamp, Hyderabad","issuer":"Google for Developers · Hack2skill","date":"October 2026","type":"Participation certificate","description":"Hands-on practice in AI agents and generative AI workflows.","href":"https://certificate.hack2skill.com/verify/2026H2S10BWAIBHYD-P00188","label":"Verify certificate"},{"initial":"BCG","title":"BCG – Data Science Job Simulation","issuer":"Forage","date":"May 2026","type":"Job simulation completion","description":"Applied data science in a simulated business consulting context.","href":"https://www.linkedin.com/in/aisan-tafeem-amair-721400147/","label":"LinkedIn credential"},{"initial":"SN","title":"Welcome to ServiceNow (Zurich)","issuer":"ServiceNow University","date":"May 2026","type":"Micro-certification","description":"Hands-on introductory platform training and completion of the micro-certification."},{"initial":"Q","title":"Quantium – Data Analytics Job Simulation","issuer":"Forage","date":"April 2026","type":"Job simulation completion","description":"Applied retail analytics, customer insights and data-driven business recommendations.","href":"https://www.linkedin.com/in/aisan-tafeem-amair-721400147/","label":"LinkedIn credential"},{"initial":"DS","title":"Data Scientist Master’s Program","issuer":"Simplilearn","date":"March 2023","type":"Professional training completion","description":"Completed the Data Scientist training program, covering practical data science and machine learning."}].map(credential => <article className="certification-card credential-card" key={credential.title}>
          <div className="certification-emblem" aria-hidden="true">{credential.initial}</div>
          <div className="certification-content"><span className="certification-type">{credential.type}</span><h3>{credential.title}</h3><p className="certification-issuer">{credential.issuer}</p><p className="certification-description">{credential.description}</p><div className="certification-meta"><span>{credential.date}</span>{credential.href && <a className="compact-inline-link" href={credential.href} target="_blank" rel="noreferrer">{credential.label} <Icons.External /></a>}</div></div>
        </article>)}
        </div>
      </section>

    <section className="section route-next"><Link className="button secondary" href="/projects">View projects <Icons.External /></Link><Link className="button primary" href="/#contact">Work with me <Icons.External /></Link></section>
  </PortfolioShell>;
}
