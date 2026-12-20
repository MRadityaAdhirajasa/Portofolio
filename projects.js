const GH = 'https://github.com/MRadityaAdhirajasa/';
const gh = repo => ({ label: 'GitHub', icon: 'fab fa-github', url: GH + repo });
const ext = (label, url) => ({ label, icon: 'fas fa-arrow-up-right-from-square', url });

const SS = 'Screenshot/';
const IL = 'Screenshot/illustrations/';

const TYPES = {
    all: 'All',
    featured: 'Featured',
    data: 'Data',
    aiml: 'AI / ML',
    webapp: 'Web/App'
};

const TYPE_ICON = {
    data: 'fas fa-database',
    aiml: 'fas fa-brain',
    webapp: 'fas fa-laptop-code'
};

// type: 'data' | 'aiml' | 'webapp'. date: 'YYYY-MM' (used for sorting, newest first).
const PROJECTS = [
    {
        id: 'hc-copilot',
        title: 'HC Copilot — Recruitment & CV Screening Portal',
        date: '2026-12',
        type: 'webapp',
        featured: false,
        thumb: SS + 'HC Copilot.png',
        tech: ['Vue 3', 'TypeScript', 'Supabase', 'Vercel', 'AI / LLM API'],
        tagline: 'Multi-role recruitment portal with automated AI CV screening, rule-based fallback, and RLS privacy.',
        summary: 'A role-based recruitment and automated technical CV screening portal built for PT Nusantara Tech Digital, uniting self-service applicant submissions with an HR evaluation workspace and 1-click demo access.',
        links: [ext('Live Demo', 'https://hc-copilot-six.vercel.app'), gh('HC_Copilot')],
        detail: {
            heroCaption: 'HR Recruitment Dashboard: tracking active engineering roles, applicant totals, pending reviews, and AI technical screening verdicts per position.',
            goal: 'Early-stage technical hiring slows down when HR reviews PDF resumes manually across spreadsheets and shared folders without a consistent rubric or strict privacy boundaries. HC Copilot unifies job postings, candidate submissions, and objective technical CV screening in one role-isolated web portal.',
            achievements: [
                {
                    title: 'Automated 0–100 technical CV screening',
                    desc: 'Extracts text directly from uploaded PDF and TXT resumes via serverless-native unpdf to score candidates (0–100), list matched and missing skills, summarize reasoning, and assign Strong Hire, Hire, or No Go verdicts.'
                },
                {
                    title: 'Fail-safe AI + deterministic fallback engine',
                    desc: 'Supports OpenAI-compatible AI APIs and Google Gemini out of the box, falling back automatically to a deterministic rule-based scorer so single or batch screening never blocks during API downtime.'
                },
                {
                    title: 'Strict applicant privacy across every layer',
                    desc: 'Enforces one application per role at the database level while keeping internal HR scores, reasoning, and verdicts hidden from applicants across the UI, API, and Supabase Row Level Security policies.'
                },
                {
                    title: 'Multi-role workspace with 1-click demo access',
                    desc: 'Provides separate portals for HR (job management, role/status filters, batch screening, original PDF downloads) and Applicants (role catalog, CV upload/download, neutral review status), plus a fast-login DEMO panel.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/hc-copilot/candidate-screening.png',
                    title: 'Candidate Screening Detail Drawer',
                    caption: 'Inspecting an applicant\'s 0–100 Technical Score, active AI screening engine, matched/missing skills, reasoning summary, and direct PDF CV download.'
                },
                {
                    src: SS + 'projects/hc-copilot/flow.svg',
                    title: 'Dual-Portal Recruitment & Screening Flow',
                    caption: 'How candidate CVs flow from the applicant portal through private Supabase Storage and RLS isolation into fail-safe AI screening and HR verdicts.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Apply — Self-Service Applicant Portal',
                    desc: 'Applicants browse open roles, upload PDF or TXT resumes (capped at one application per role), re-download their submitted CVs anytime, and view a neutral under-review status.'
                },
                {
                    stage: '02',
                    title: 'Secure — Private Supabase Storage & RLS',
                    desc: 'Uploaded resumes are stored in a private cvs bucket while PostgreSQL Row Level Security and dedicated RPCs isolate internal HR screening fields from applicant sessions.'
                },
                {
                    stage: '03',
                    title: 'Screen — Serverless PDF Extraction & AI Scoring',
                    desc: 'Vercel Serverless Functions (/api/screen and /api/screen-batch) extract CV text with unpdf and evaluate fit against required/preferred skills via OpenAI-compatible AI, Gemini, or automatic rule-based fallback.'
                },
                {
                    stage: '04',
                    title: 'Decide — HR Recruitment Workspace',
                    desc: 'HR manages open/closed postings, filters candidates by role or verdict tier, drills into matched/missing skills and reasoning, re-runs screening, and downloads original PDFs.'
                }
            ],
            techRoles: [
                {
                    name: 'Vue 3, TypeScript & Tailwind CSS',
                    role: 'Powers the multi-role HR dashboard, job catalog, candidate detail drawer, CV uploader, and 1-click DEMO login panel.'
                },
                {
                    name: 'Vercel Serverless Functions & unpdf',
                    role: 'Runs the /api/health, /api/screen, and /api/screen-batch endpoints alongside serverless-safe PDF and TXT text extraction.'
                },
                {
                    name: 'Supabase (PostgreSQL, Auth & Storage)',
                    role: 'Handles authentication, private CV file storage, unique-application constraints, and Row Level Security hiding HR evaluations from applicants.'
                },
                {
                    name: 'AI / LLM API & Fallback Engine',
                    role: 'Scores technical fit using OpenAI-compatible models or Google Gemini (@google/genai) with automatic fallback to a deterministic rule-based scorer.'
                }
            ]
        }
    },
    {
        id: 'job-scan',
        title: 'Job Scan & Application Tracker',
        date: '2026-12',
        type: 'webapp',
        featured: false,
        thumb: IL + 'job-scan.svg',
        tech: ['Vue 3', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vercel'],
        tagline: 'Mobile-first PWA dashboard tracking daily job scans, application channels, and hiring pipeline stages.',
        summary: 'A personal mobile-first web app and PWA for organizing daily job discovery, tracking applications across portals, and following progress from scan to offer.',
        links: [gh('job-scan')],
        detail: {
            heroCaption: 'Dashboard overview: mobile-friendly interface combining daily job scoring, quick filtering, and application status tracking.',
            goal: 'Tracking job openings across multiple boards and spreadsheets quickly becomes messy. This app centralizes daily job scans, tailored CV versions, and application progress into one installable dashboard synced with a private cloud database.',
            achievements: [
                {
                    title: 'Unified job & application tracker',
                    desc: 'Brought daily job scans, application channels, CV versions, and status history into one mobile-ready dashboard.'
                },
                {
                    title: 'Fast daily triage & filtering',
                    desc: 'Added instant filters by date, priority tier, job portal, and CV so high-fit roles stand out immediately.'
                },
                {
                    title: 'Automated deduplication & sync',
                    desc: 'Built secure cloud API routes and sync scripts so duplicate job postings are filtered out before saving.'
                },
                {
                    title: 'Private, installable PWA',
                    desc: 'Protected personal tracking data with owner-only database access while running smoothly like a native mobile app.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/job-scan/pipeline-flow.svg',
                    title: 'Job Sync & Application Tracking Flow',
                    caption: 'Daily scans and local trackers pass through automated deduplication into a private cloud database and PWA dashboard.'
                },
                {
                    src: SS + 'projects/job-scan/app-views.svg',
                    title: 'Core Dashboard Views',
                    caption: 'Separate views for daily opportunity triage (filters & tiers) and active application follow-ups (channel, CV & age).'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Capture — Daily Job Scans & Imports',
                    desc: 'Collects new roles from daily scans or existing markdown trackers and sends them to the cloud sync API.'
                },
                {
                    stage: '02',
                    title: 'Deduplicate — Automated Validation',
                    desc: 'Serverless API endpoints validate incoming entries and filter out duplicate listings before writing to storage.'
                },
                {
                    stage: '03',
                    title: 'Store — Private Cloud Database',
                    desc: 'Supabase stores scan runs, job records, and status changes protected by owner-only access rules.'
                },
                {
                    stage: '04',
                    title: 'Track — Mobile-First PWA Dashboard',
                    desc: 'Filter openings by tier, portal, or CV, log where each application was submitted, and monitor progress toward interviews and offers.'
                }
            ],
            techRoles: [
                {
                    name: 'Vue 3 & TypeScript',
                    role: 'Powers the responsive dashboard views, instant filtering, and installable PWA experience.'
                },
                {
                    name: 'Tailwind CSS',
                    role: 'Provides clean mobile-first layouts and consistent card styling across phone and desktop screens.'
                },
                {
                    name: 'Supabase',
                    role: 'Stores job records, scan runs, and status timelines with private owner-only security rules.'
                },
                {
                    name: 'Vercel',
                    role: 'Hosts the web app alongside lightweight serverless endpoints for secure sync and deduplication.'
                }
            ]
        }
    },
    {
        id: 'ecommerce-batch-data-pipeline',
        title: 'E-commerce Batch Data Pipeline',
        date: '2026-11',
        type: 'data',
        featured: true,
        thumb: SS + 'E-commerce Batch Data Pipeline.png',
        contain: true,
        tech: ['PySpark', 'dbt', 'Apache Airflow', 'Databricks', 'Delta Lake'],
        tagline: 'Idempotent daily Databricks batch pipeline turning raw e-commerce events into tested Power BI marts.',
        summary: 'An automated daily data pipeline on Databricks that converts raw e-commerce events into tested, analytics-ready tables behind a Power BI report.',
        links: [gh('ecommerce-de-pipeline')],
        detail: {
            heroCaption: 'Daily batch architecture: raw e-commerce files flow through PySpark cleaning, 20 automated dbt quality checks, and star-schema marts feeding Power BI.',
            goal: 'Raw daily e-commerce logs often arrive with missing uploads, duplicates, or messy records that quietly corrupt business dashboards. This pipeline automates daily processing, catches bad runs early, and guarantees safe date reruns without duplicating data.',
            achievements: [
                {
                    title: 'Safe reruns without duplicates',
                    desc: 'Built partition-level updates so rerunning any date cleanly replaces that day\'s records — verified through a full end-to-end rerun.'
                },
                {
                    title: 'Fail-fast automated scheduling',
                    desc: 'Orchestrated daily runs in Airflow that halt immediately when input files are missing, incomplete, or produce empty tables.'
                },
                {
                    title: '20 automated quality checks',
                    desc: 'Added dbt tests on every build while keeping raw data anomalies transparent rather than silently dropping bad records.'
                },
                {
                    title: 'BI-ready reporting tables',
                    desc: 'Delivered clean product dimensions and incremental sales marts directly powering a Power BI report.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/ecommerce-batch-data-pipeline/flow.svg',
                    title: 'Daily Batch Flow & Rerun Safety',
                    caption: 'How daily files pass through PySpark cleaning, 20 dbt quality gates, and safe partition overwrites into Power BI.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Arrival Check — Daily Event Files',
                    desc: 'Airflow verifies that daily e-commerce files arrived intact before kicking off any processing job.'
                },
                {
                    stage: '02',
                    title: 'Clean — PySpark Bronze & Silver Layers',
                    desc: 'PySpark cleans raw event logs into structured Delta tables using partition-level overwrites so reruns never duplicate rows.'
                },
                {
                    stage: '03',
                    title: 'Model & Verify — dbt Staging, Gold & Tests',
                    desc: 'dbt builds incremental fact and mart tables while running 20 automated tests on every build.'
                },
                {
                    stage: '04',
                    title: 'Deliver — Power BI Analytics',
                    desc: 'Clean Gold tables feed the downstream Power BI dashboard with reliable, consistent daily metrics.'
                }
            ],
            techRoles: [
                {
                    name: 'PySpark & Delta Lake',
                    role: 'Cleans raw daily events into Bronze and Silver tables with safe partition overwrites.'
                },
                {
                    name: 'dbt',
                    role: 'Builds incremental product, fact, and mart models while running 20 automated quality tests per build.'
                },
                {
                    name: 'Apache Airflow',
                    role: 'Schedules daily backfills and stops runs immediately if inputs are missing or incomplete.'
                },
                {
                    name: 'Databricks',
                    role: 'Hosts the layered Delta Lakehouse and runs both PySpark and dbt SQL workloads.'
                }
            ]
        }
    },
    {
        id: 'reality-check',
        title: 'Reality Check — Screen Time & Routine App',
        date: '2026-11',
        type: 'webapp',
        featured: false,
        thumb: IL + 'reality-check.svg',
        tech: ['Kotlin', 'Jetpack Compose', 'Room', 'WorkManager'],
        tagline: 'Local-first Android app monitoring social media screen time with customizable routine alarms.',
        summary: 'A privacy-first Android app that monitors social media screen time and keeps daily routines on track with customizable reminders — running 100% on-device.',
        links: [gh('Reality_Check')],
        detail: {
            heroCaption: 'Mobile interface preview: live screen-time indicator paired with customizable daily routine reminder cards.',
            goal: 'Endless scrolling makes it easy to lose track of time and skip daily habits. This native Android app helps users monitor social media usage and stick to routines without requiring an account, internet connection, or cloud tracking.',
            achievements: [
                {
                    title: '100% private & offline',
                    desc: 'All usage tracking, routine schedules, and alarm preferences stay strictly on the phone with zero external servers.'
                },
                {
                    title: 'Battery-smart screen-time alerts',
                    desc: 'Tracks selected social media apps in real time, sends limit alerts, and pauses automatically when the screen turns off.'
                },
                {
                    title: 'Customizable routine alarms',
                    desc: 'Delivers exact-time reminders with personalized messages, separate alert channels, snooze caps, and quick stop controls.'
                },
                {
                    title: 'Built for everyday reliability',
                    desc: 'Handles midnight resets across Indonesian time zones (WIB/WITA/WIT), battery-saving Doze mode, and recovery after phone reboots.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/reality-check/app-screens.svg',
                    title: 'Core Android Experience (Material 3)',
                    caption: 'Three clean screens covering daily overview, searchable app monitoring with limits, and customizable routine alarms.'
                },
                {
                    src: SS + 'projects/reality-check/reliability-flow.svg',
                    title: 'On-Device Privacy & Reliability Design',
                    caption: 'Battery-aware screen-off pausing, time-zone midnight resets, and reboot recovery running fully offline.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Select Apps & Daily Limits',
                    desc: 'Choose which social media apps to watch through a searchable app picker and set personal daily time limits.'
                },
                {
                    stage: '02',
                    title: 'Track Usage Efficiently',
                    desc: 'Monitors active foreground app usage while automatically pausing whenever the phone screen turns off to preserve battery.'
                },
                {
                    stage: '03',
                    title: 'Trigger Custom Routine Alarms',
                    desc: 'Sends exact-time reminders with custom messages, capped snoozes (up to 3 times), and quick recap or dismiss controls.'
                },
                {
                    stage: '04',
                    title: 'Reset & Recover Automatically',
                    desc: 'Resets daily usage cleanly at midnight in WIB, WITA, or WIT time zones and restores scheduled alarms after phone restarts.'
                }
            ],
            techRoles: [
                {
                    name: 'Kotlin',
                    role: 'Powers the native Android application logic, usage monitoring, and alarm scheduling.'
                },
                {
                    name: 'Jetpack Compose',
                    role: 'Builds the modern Material 3 screens, screen-time progress visuals, and searchable app picker.'
                },
                {
                    name: 'Room',
                    role: 'Stores tracked app lists, routine schedules, and custom reminder settings privately on the device.'
                },
                {
                    name: 'WorkManager',
                    role: 'Handles reliable background scheduling, midnight resets, and automatic recovery after device reboots.'
                }
            ]
        }
    },
    {
        id: 'walmart-retail-data-pipeline',
        title: 'Walmart Retail Data Pipeline',
        date: '2026-10',
        type: 'data',
        featured: true,
        thumb: SS + 'Walmart Retail Data Pipeline.png',
        contain: true,
        tech: ['dbt', 'Apache Airflow', 'Databricks', 'Supabase', 'Docker'],
        tagline: 'End-to-end Airflow + dbt ELT moving Supabase retail data into a Databricks SCD Type 2 star schema.',
        summary: 'An automated retail data pipeline that turns live store transactions into clean, history-tracked analytics tables ready for business reporting.',
        links: [gh('walmart_data_engineer_project')],
        detail: {
            heroCaption: 'Pipeline overview: live retail data flows from Supabase into Databricks through automated cleaning, quality checks, and historical modeling.',
            goal: 'Operational store databases are built for fast daily transactions, not historical analysis. This project automates moving six retail datasets — orders, order items, customers, products, stores, and staff — into one reliable analytics warehouse.',
            achievements: [
                {
                    title: 'Fully automated end-to-end flow',
                    desc: 'Connected data capture and transformations into a single scheduled workflow that stops automatically if upstream capture fails.'
                },
                {
                    title: 'Built-in data quality gates',
                    desc: 'Added automated checks between stages so missing or duplicate records are caught before reaching reporting tables.'
                },
                {
                    title: 'Complete historical tracking',
                    desc: 'Preserved past updates to customers, products, orders, stores, and staff instead of overwriting old records.'
                },
                {
                    title: 'Reporting-ready data model',
                    desc: 'Unified six separate operational tables into a clean star schema built for fast sales and store performance analysis.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/walmart-retail-data-pipeline/star-schema.svg',
                    title: 'Analytics Star Schema (Gold Layer)',
                    caption: 'Central sales metrics linked to five history-tracked tables for reliable current and historical analysis.'
                },
                {
                    src: SS + 'projects/walmart-retail-data-pipeline/airflow-dag.svg',
                    title: 'Automated Workflow & Quality Gates',
                    caption: 'Step-by-step execution managed by Airflow that stops immediately if data capture or validation fails.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Source — Live Store Data (Supabase)',
                    desc: 'Holds six operational retail tables: orders, order items, customers, products, stores, and employees.'
                },
                {
                    stage: '02',
                    title: 'Bronze — Automated Data Capture',
                    desc: 'Airflow triggers a Databricks job to capture updates via CDC. If capture fails, the run halts before any transformation starts.'
                },
                {
                    stage: '03',
                    title: 'Silver — Incremental Cleaning & Checks',
                    desc: 'Processes only newly added or updated records, then runs automated checks to catch missing or duplicate IDs.'
                },
                {
                    stage: '04',
                    title: 'Unified View — Joining All Six Datasets',
                    desc: 'Combines all six cleaned tables into one consolidated dataset and verifies that links across orders, products, and stores stay intact.'
                },
                {
                    stage: '05',
                    title: 'Gold — Star Schema & Change History',
                    desc: 'Publishes final sales tables alongside five history-tracked dimensions (SCD Type 2) so past changes remain queryable.'
                }
            ],
            techRoles: [
                {
                    name: 'Apache Airflow',
                    role: 'Orchestrates the entire workflow and stops downstream steps automatically if capture or checks fail.'
                },
                {
                    name: 'dbt',
                    role: 'Manages data cleaning, table joins, historical change tracking, and automated quality tests.'
                },
                {
                    name: 'Databricks',
                    role: 'Hosts the layered data warehouse (Bronze, Silver, Gold) and runs transformation workloads.'
                },
                {
                    name: 'Supabase',
                    role: 'Serves as the operational source database holding live retail records.'
                },
                {
                    name: 'Docker',
                    role: 'Packages the pipeline runtime so the whole stack runs consistently in any environment.'
                }
            ]
        }
    },
    {
        id: 'agentic-rag-regdocs',
        title: 'Agentic RAG for Indonesian Regulatory Documents',
        date: '2026-09',
        type: 'aiml',
        featured: true,
        thumb: IL + 'agentic-rag-regdocs.svg',
        tech: ['LangGraph', 'Qdrant', 'FastAPI'],
        tagline: 'Self-verifying LangGraph RAG agent over PP 28/2025 & OSS FAQs with article-level citations.',
        summary: 'A self-checking AI assistant over Indonesian business licensing regulations (PP 28/2025 & OSS FAQs) that cites exact legal articles and refuses out-of-scope questions.',
        links: [gh('agentic-rag-regdocs')],
        detail: {
            heroCaption: 'System overview: article-based legal retrieval paired with a self-verification loop that double-checks answers before responding.',
            goal: 'Business licensing rules are dense and easy to misread, while standard chatbots often guess when they lack legal evidence. This assistant retrieves exact regulation articles, checks every draft against its sources, and refuses unanswerable questions safely.',
            achievements: [
                {
                    title: 'Article-exact legal citations',
                    desc: 'Split regulations by legal article (829 chunks) so every response cites the exact article and page for easy human verification.'
                },
                {
                    title: 'Self-verifying answer loop',
                    desc: 'Built a LangGraph workflow that grades each draft against retrieved text and retries with new search settings if evidence is weak.'
                },
                {
                    title: 'Refuses instead of fabricating',
                    desc: 'Verified that 4 out of 4 out-of-corpus test questions returned an honest refusal rather than invented legal advice.'
                },
                {
                    title: 'Accurate & low-cost search',
                    desc: 'Combined hybrid search with reranking to reach 0.73 recall@10 while keeping operating cost to USD 0.43 per 1,000 questions.'
                }
            ],
            gallery: [
                {
                    src: SS + 'agentic-rag-regdocs.png',
                    title: 'Live Regulatory Q&A Interface',
                    caption: 'Answering an OSS business licensing question with direct citation to Pasal 138 ayat (3) and optional rerank/verify controls.'
                },
                {
                    src: SS + 'projects/agentic-rag-regdocs/flow.svg',
                    title: 'Self-Verifying Regulatory Q&A Flow',
                    caption: 'How questions move from hybrid article search through draft verification to cited answers or safe refusals.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Index — Legal Article Chunking',
                    desc: 'Splits PP 28/2025 and OSS BKPM FAQs along legal article boundaries so every retrieved passage maps cleanly to an article and page.'
                },
                {
                    stage: '02',
                    title: 'Retrieve — Hybrid Search & Reranking',
                    desc: 'Fuses semantic and keyword search inside Qdrant and reranks top matches to surface the most relevant regulations.'
                },
                {
                    stage: '03',
                    title: 'Verify — Grounding Check & Smart Retry',
                    desc: 'Scores each draft answer against its sources; if support is weak, routes back to search with adjusted parameters.'
                },
                {
                    stage: '04',
                    title: 'Respond — Cited Answer or Safe Refusal',
                    desc: 'Returns clear answers citing exact articles, or declines politely when a question falls outside the legal corpus.'
                }
            ],
            techRoles: [
                {
                    name: 'LangGraph',
                    role: 'Orchestrates the 7-step workflow including answer drafting, source verification, and smart retry routing.'
                },
                {
                    name: 'Qdrant',
                    role: 'Runs fast hybrid semantic-plus-keyword search across 829 indexed legal chunks.'
                },
                {
                    name: 'FastAPI',
                    role: 'Serves the question-answering backend and connects the search and verification pipeline to the web UI.'
                }
            ]
        }
    },
    {
        id: 'card-portfolio-leakage-analysis',
        title: 'Card Portfolio Leakage Analysis',
        date: '2026-09',
        type: 'data',
        featured: true,
        thumb: SS + 'Card Portfolio Leakage Analysis.png',
        tech: ['PostgreSQL', 'Docker', 'Power BI (DAX)'],
        tagline: 'Star-schema analysis of 13.3M card transactions isolating actionable bank-fixable decline leakage.',
        summary: 'A large-scale transaction analysis over 13.3M card payments revealing where revenue leaks to declined transactions — and which share the bank can actually fix.',
        links: [gh('data-analyst-portfolio/tree/main/finansial-transaction-analytics')],
        detail: {
            heroCaption: 'Power BI executive report summarizing 3.95M filtered transactions ($208M spend), decline rates across channels, and category spend trends.',
            goal: 'Declined card transactions represent millions in lost volume, but not every decline is fixable by the bank. This project models 13.3M historical payment records into a reporting warehouse to isolate genuinely recoverable revenue.',
            achievements: [
                {
                    title: 'Separated fixable vs. unavoidable loss',
                    desc: 'Quantified $4.17M in declined transaction value and showed that only 12.8% was actually actionable by the bank.'
                },
                {
                    title: 'Pinpointed the #1 actionable driver',
                    desc: 'Isolated stale saved card credentials as the main fixable leak: a 29x higher decline rate worth $365,061.'
                },
                {
                    title: 'Fast star-schema warehouse',
                    desc: 'Modeled 13.3M card transactions in PostgreSQL on Docker to power responsive Power BI DAX analysis.'
                },
                {
                    title: 'Disciplined data integrity',
                    desc: 'Withheld misleading channel fraud comparisons after discovering incomplete labels (67% coverage) and a 2017 labeling change.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/card-portfolio-leakage-analysis/flow.svg',
                    title: 'Card Leakage Analysis Workflow',
                    caption: 'From 13.3M raw transactions to a star schema that pinpointed $365K in actionable stale-card declines.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Load — 13.3M Card Payment Records',
                    desc: 'Ingests multi-year transaction records and multi-reason decline codes into a Dockerized PostgreSQL warehouse.'
                },
                {
                    stage: '02',
                    title: 'Model — Star Schema & Bridge Table',
                    desc: 'Organizes transactions, cards, merchants, and multiple decline reasons per payment for accurate revenue rollups.'
                },
                {
                    stage: '03',
                    title: 'Attribute — Fixable vs. Customer Declines',
                    desc: 'Separates bank-addressable issues (such as outdated card-on-file details) from customer-side declines.'
                },
                {
                    stage: '04',
                    title: 'Visualize — Executive Power BI Dashboard',
                    desc: 'Publishes interactive DAX visuals slicing spend, channel mix, and decline rates while documenting fraud-label limits.'
                }
            ],
            techRoles: [
                {
                    name: 'PostgreSQL',
                    role: 'Stores and queries the 13.3M-row star schema and decline-reason bridge table cleanly.'
                },
                {
                    name: 'Docker',
                    role: 'Runs a reproducible local PostgreSQL database container for fast loading and repeatable analysis.'
                },
                {
                    name: 'Power BI (DAX)',
                    role: 'Delivers the executive leakage dashboard with channel, year, and spend-category filters.'
                }
            ]
        }
    },
    {
        id: 'us-hospital-trauma-access',
        title: 'US Hospital Trauma Access',
        date: '2026-09',
        type: 'data',
        featured: false,
        thumb: SS + 'US Hospital Trauma Access.png',
        tech: ['PostgreSQL', 'Tableau'],
        tagline: 'Three-layer SQL pipeline and Tableau map revealing rural trauma-care gaps hidden by national medians.',
        summary: 'A nationwide hospital access analysis combining a verified SQL pipeline and Tableau map to highlight rural trauma-care gaps hidden behind national averages.',
        links: [ext('Tableau Public', 'https://public.tableau.com/views/USHospitalTraumaAccess/Dashboard1')],
        detail: {
            heroCaption: 'Interactive Tableau report showing 7,551 open US hospitals, 649 Level I/II trauma centers, and states with the highest share of facilities over 100 km away.',
            goal: 'National medians often make healthcare access look stronger than it is for rural communities. This project measures distance from US hospitals to the nearest major trauma center to show where geographic gaps actually sit.',
            achievements: [
                {
                    title: 'Uncovered hidden rural gaps',
                    desc: 'Showed that a reassuring 18.8 km national median concealed 989 hospitals located more than 100 km from Level I/II trauma care.'
                },
                {
                    title: 'Standardized messy hospital labels',
                    desc: 'Normalized 31 inconsistent trauma-designation variants across 8,013 hospital records before mapping.'
                },
                {
                    title: 'Verified three-layer SQL pipeline',
                    desc: 'Structured raw, staging, and mart SQL layers with verification checks gating every step.'
                },
                {
                    title: 'Stronger policy ranking metric',
                    desc: 'Demonstrated why ranking states by their share of hospitals beyond 100 km reveals need far better than median distance.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/us-hospital-trauma-access/flow.svg',
                    title: 'Trauma Access Data Pipeline',
                    caption: 'How 8,013 hospital records are standardized, verified across three SQL layers, and mapped in Tableau.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Ingest — National Hospital Registry',
                    desc: 'Loads 8,013 US hospital facility records into a raw PostgreSQL layer without altering source values.'
                },
                {
                    stage: '02',
                    title: 'Clean — Normalize 31 Trauma Variants',
                    desc: 'Standardizes inconsistent trauma-level codes and filters to open facilities in the staging layer.'
                },
                {
                    stage: '03',
                    title: 'Calculate — Nearest Major Trauma Distance',
                    desc: 'Computes distances to the nearest Level I/II trauma center and verifies totals before publishing the mart.'
                },
                {
                    stage: '04',
                    title: 'Visualize — State & Map Breakdown',
                    desc: 'Publishes a Tableau map and state-ranking bar charts spotlighting rural Critical Access hospital isolation.'
                }
            ],
            techRoles: [
                {
                    name: 'PostgreSQL',
                    role: 'Runs the three-layer SQL pipeline (raw, staging, mart), label normalization, and verification queries.'
                },
                {
                    name: 'Tableau',
                    role: 'Delivers the interactive US geographic map, facility-type comparison, and state-level gap rankings.'
                }
            ]
        }
    },
    {
        id: 'biller-analytics-pipeline',
        title: 'Biller Analytics Pipeline',
        date: '2026-09',
        type: 'data',
        featured: false,
        thumb: SS + 'Biller Analytics Pipeline.png',
        tech: ['Python', 'PostgreSQL', 'Tableau'],
        tagline: 'Automated Python-to-PostgreSQL star schema powering a live Tableau transaction reporting dashboard.',
        summary: 'An automated spreadsheet-to-warehouse pipeline over 200,000 bill-payment transactions feeding a live Tableau revenue, success-rate, and channel report.',
        links: [ext('Tableau Public', 'https://public.tableau.com/views/Book1_17760717152110/TransactionReport')],
        detail: {
            heroCaption: 'Live Tableau transaction dashboard tracking 200,000 bill payments (Rp55.4B total revenue, 91.4% success rate) across billers and banking channels.',
            goal: 'Analyzing monthly bill payments from raw spreadsheets is slow and easy to misinterpret when data coverage is incomplete. This project automates loading Excel records into a SQL star schema connected live to Tableau.',
            achievements: [
                {
                    title: 'Automated warehouse loading',
                    desc: 'Replaced manual Excel prep with a repeatable Python-to-PostgreSQL pipeline processing 200,000 transactions.'
                },
                {
                    title: 'Live BI connection',
                    desc: 'Connected Tableau directly to the warehouse star schema rather than static snapshots for consistent multi-biller reporting.'
                },
                {
                    title: 'Prevented a false alarm',
                    desc: 'Flagged that April held only a single day of data, clarifying that the steep chart drop was a coverage limit, not a crash.'
                },
                {
                    title: 'Clear metric definitions',
                    desc: 'Documented treating pending payments as unsuccessful so success rates stay unambiguous across stakeholders.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/biller-analytics-pipeline/flow.svg',
                    title: 'Automated Biller Reporting Pipeline',
                    caption: 'Automated flow from Excel files through Python staging and PostgreSQL star schema into live Tableau visuals.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Extract — Monthly Excel Exports',
                    desc: 'Reads 200,000 bill-payment transactions across billers (PLN, PDAM, BPJS, internet, TV) and banking channels.'
                },
                {
                    stage: '02',
                    title: 'Stage — Automated Python Loader',
                    desc: 'Python cleans and loads raw rows reliably into PostgreSQL staging tables.'
                },
                {
                    stage: '03',
                    title: 'Model — Star Schema & Status Rules',
                    desc: 'SQL builds clean dimension and fact tables with surrogate keys and documented payment-status rules.'
                },
                {
                    stage: '04',
                    title: 'Report — Live Tableau Dashboard',
                    desc: 'Connects live to PostgreSQL to track monthly trends, Rp55.4B revenue, channel mix, and coverage notes.'
                }
            ],
            techRoles: [
                {
                    name: 'Python',
                    role: 'Automates reading raw Excel exports and loading cleaned transaction batches into staging.'
                },
                {
                    name: 'PostgreSQL',
                    role: 'Transforms staged records into a structured star schema queried live by Tableau.'
                },
                {
                    name: 'Tableau',
                    role: 'Presents transaction volume, revenue trends, success rates, and biller/channel breakdowns interactively.'
                }
            ]
        }
    },
    {
        id: 'coffee-shop-sales-analysis',
        title: 'Coffee Shop Sales Analysis',
        date: '2026-09',
        type: 'data',
        featured: false,
        thumb: SS + 'Coffee Shop Sales Analysis.png',
        tech: ['Google Sheets', 'Looker Studio'],
        tagline: 'Zero-code Google Sheets and Looker Studio analysis uncovering true revenue drivers across three stores.',
        summary: 'A zero-code sales analysis across three coffee shops built entirely in Google Sheets and published as an interactive Looker Studio dashboard over 149,116 transactions.',
        links: [ext('Looker Studio', 'https://datastudio.google.com/reporting/dd257a9e-f591-4e20-b7d4-b4c97d23618a')],
        detail: {
            heroCaption: 'Looker Studio dashboard tracking $698.8K revenue across 149K transactions, daily trends by store, product categories, and day-normalized weekday vs. weekend sales.',
            goal: 'Small retail businesses often need trustworthy sales dashboards without paying for databases or custom code. This project delivers clean multi-store insights using only Google Sheets and Looker Studio.',
            achievements: [
                {
                    title: 'Fair weekday vs. weekend analysis',
                    desc: 'Normalized totals by operating day count (130 weekdays vs. 51 weekend days), cutting a misleading weekday lead to under 1.2% per day.'
                },
                {
                    title: 'Separated volume from revenue',
                    desc: 'Showed stakeholders that the highest-selling item by quantity was not the store\'s biggest revenue driver.'
                },
                {
                    title: 'Zero-infrastructure BI',
                    desc: 'Built an interactive dashboard filtering by date, store location, and product category with zero databases or scripts.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/coffee-shop-sales-analysis/flow.svg',
                    title: 'Lightweight Coffee Chain Analytics',
                    caption: 'How 149K transactions move from raw POS logs through Google Sheets modeling into a live Looker Studio report.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Prepare — Clean 149K Store Transactions',
                    desc: 'Organizes six months of sales across three store locations directly inside Google Sheets.'
                },
                {
                    stage: '02',
                    title: 'Normalize — Fair Daily Comparisons',
                    desc: 'Calculates per-day averages so weekday and weekend performance are compared fairly despite unequal day counts.'
                },
                {
                    stage: '03',
                    title: 'Visualize — Interactive Looker Studio Report',
                    desc: 'Publishes store, date, and category filters comparing daily revenue trends and product performance.'
                }
            ],
            techRoles: [
                {
                    name: 'Google Sheets',
                    role: 'Handles data cleaning, revenue calculations, and day-count normalization with zero code.'
                },
                {
                    name: 'Looker Studio',
                    role: 'Turns spreadsheet tables into an interactive, shareable executive sales dashboard.'
                }
            ]
        }
    },
    {
        id: 'cot-faithfulness-cost',
        title: 'The Faithfulness Cost of CoT Compression',
        date: '2026-08',
        type: 'aiml',
        featured: false,
        thumb: IL + 'cot-faithfulness-cost.svg',
        tech: ['QLoRA', 'Qwen3', 'Counterfactual Evaluation'],
        tagline: 'Counterfactual study testing whether distilled chain-of-thought reasoning actually drives model answers.',
        summary: 'A controlled AI evaluation study testing whether longer step-by-step explanations make smaller models genuinely more trustworthy — or just slower and costlier.',
        links: [gh('cot-faithfulness-cost')],
        detail: {
            heroCaption: 'Study illustration: comparing reasoning faithfulness and token cost across short, moderate, and long explanation styles.',
            goal: 'Teams often train smaller AI models to generate long explanations assuming more detail means more reliable answers. This study tests whether stated reasoning truly drives the model\'s final answer so teams can balance trust against cost.',
            achievements: [
                {
                    title: 'Tested reasoning honesty directly',
                    desc: 'Looked past final-answer accuracy using three counterfactual tests checking whether answers actually depended on the written steps.'
                },
                {
                    title: 'Challenged a common AI assumption',
                    desc: 'Found moderate reasoning beat verbose reasoning on mistake sensitivity (97-99% vs. 76-83%) across 16 fine-tuning runs.'
                },
                {
                    title: 'Clear cost-versus-value takeaway',
                    desc: 'Showed long explanations cost 3.9x more output tokens while adding only 2.84 accuracy points.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/cot-faithfulness-cost/flow.svg',
                    title: 'Reasoning Faithfulness Experiment',
                    caption: 'How 16 QLoRA runs across four reasoning densities revealed moderate explanations beat long ones on both cost and faithfulness.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Prepare — Four Reasoning Densities',
                    desc: 'Constructs training datasets ranging from brief to long step-by-step explanations over the same underlying problems.'
                },
                {
                    stage: '02',
                    title: 'Train — 16 QLoRA Fine-Tuning Runs',
                    desc: 'Fine-tunes two Qwen3 student models systematically across all four explanation styles.'
                },
                {
                    stage: '03',
                    title: 'Evaluate — Three Counterfactual Stress Tests',
                    desc: 'Alters intermediate steps to verify whether each model\'s final answer genuinely follows its own reasoning.'
                }
            ],
            techRoles: [
                {
                    name: 'QLoRA',
                    role: 'Enables efficient, controlled fine-tuning across 16 student model runs.'
                },
                {
                    name: 'Qwen3',
                    role: 'Serves as the two compact open-weight student models tested under each reasoning density.'
                },
                {
                    name: 'Counterfactual Evaluation',
                    role: 'Measures whether stated reasoning truly causes the final answer instead of post-hoc rationalizing.'
                }
            ]
        }
    },
    {
        id: 'cot-granularity-qlora',
        title: 'Does Granularity Still Matter Under QLoRA?',
        date: '2026-08',
        type: 'aiml',
        featured: true,
        thumb: IL + 'cot-granularity-qlora.svg',
        tech: ['CoT Distillation', 'QLoRA', 'GSM8K'],
        tagline: 'Controlled 14-run QLoRA study measuring how teacher rationale detail impacts student math reasoning.',
        summary: 'A controlled fine-tuning study testing whether detailed teacher explanations actually improve small-model math reasoning — benchmarked honestly against untrained baselines.',
        links: [gh('cot-granularity-qlora')],
        detail: {
            heroCaption: 'Experiment overview: holding problems, answers, and training settings fixed so explanation detail is the single tested variable.',
            goal: 'Fine-tuning small language models takes time and compute, yet many experiments skip checking the untrained baseline. This project tests whether more detailed training explanations truly improve accuracy across 14 controlled runs.',
            achievements: [
                {
                    title: 'Strict single-variable experiments',
                    desc: 'Ran 14 controlled QLoRA training runs on GSM8K holding questions, answers, and settings constant so only explanation length varied.'
                },
                {
                    title: 'Baselines reversed the headline',
                    desc: 'Scoring untrained models showed a +24.0 point boost on the 0.6B student, while half the runs left the 1.7B student below baseline.'
                },
                {
                    title: 'Honest null-result reporting',
                    desc: 'Reported transparently that extra detail cost 3.9x more tokens without reliable accuracy gains over simpler explanations.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/cot-granularity-qlora/flow.svg',
                    title: 'Controlled Fine-Tuning Study (GSM8K)',
                    caption: 'How measuring untrained baselines before 14 controlled QLoRA runs uncovered opposite outcomes on 0.6B vs. 1.7B models.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Baseline — Score Untrained Models First',
                    desc: 'Measures both the 0.6B and 1.7B student models before any fine-tuning to establish an honest benchmark.'
                },
                {
                    stage: '02',
                    title: 'Train — 14 Controlled QLoRA Runs',
                    desc: 'Trains across four explanation detail levels while keeping problems, gold answers, and hyperparameters identical.'
                },
                {
                    stage: '03',
                    title: 'Compare — Accuracy vs. Token Overhead',
                    desc: 'Evaluates gains against variance and token cost, documenting where extra granularity adds overhead without benefit.'
                }
            ],
            techRoles: [
                {
                    name: 'CoT Distillation',
                    role: 'Transfers step-by-step teacher explanations at four controlled levels of detail into smaller models.'
                },
                {
                    name: 'QLoRA',
                    role: 'Runs 14 repeatable low-cost fine-tuning trials efficiently within limited GPU budgets.'
                },
                {
                    name: 'GSM8K',
                    role: 'Provides the standardized math reasoning benchmark used to score models before and after training.'
                }
            ]
        }
    },
    {
        id: 'llm-judge-langfuse',
        title: 'LLM-as-a-Judge Evaluation Pipeline',
        date: '2026-03',
        type: 'aiml',
        featured: true,
        thumb: IL + 'llm-judge-langfuse.svg',
        tech: ['Langfuse', 'Gemini'],
        tagline: 'Repeatable Langfuse evaluation pipeline exposing why high rubric scores can miss broken citations.',
        summary: 'A repeatable AI quality evaluation pipeline tracking prompt and model updates in Langfuse — while uncovering a critical blind spot in automated grading.',
        links: [gh('llm-judge-langfuse')],
        detail: {
            heroCaption: 'Evaluation concept: automated rubric scoring logged to Langfuse across releases, paired with audit checks for citation accuracy.',
            goal: 'Judging chatbot updates by gut feeling lets silent regressions slip into production. This pipeline turns quality checks into repeatable Langfuse experiments while verifying whether automated AI judges can safely approve releases.',
            achievements: [
                {
                    title: 'Repeatable release benchmarking',
                    desc: 'Logged structured rubric scores to Langfuse as dataset experiments so every prompt or model tweak is compared objectively.'
                },
                {
                    title: 'Caught a dangerous grading blind spot',
                    desc: 'Exposed how the rubric returned 4.93 out of 5 even when citations pointed to unrelated websites because the judge never saw source docs.'
                },
                {
                    title: 'Defined safer release guardrails',
                    desc: 'Specified source-grounded verification and human-agreement checks as prerequisites before automated scores drive production decisions.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/llm-judge-langfuse/flow.svg',
                    title: 'Repeatable LLM Evaluation & Audit',
                    caption: 'How standardized dataset experiments in Langfuse exposed a misleading 4.93/5 score on broken citations.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Run — Standardized Public-Services Test Set',
                    desc: 'Feeds consistent evaluation prompts through each new prompt or model version of the QA agent.'
                },
                {
                    stage: '02',
                    title: 'Score — Automated Gemini Rubric Judge',
                    desc: 'Grades every response on structured criteria and pushes traces and scores into Langfuse.'
                },
                {
                    stage: '03',
                    title: 'Audit — Validate Against Real Sources',
                    desc: 'Inspects high-scoring outputs against actual citations, catching rubric gaps before automating release gates.'
                }
            ],
            techRoles: [
                {
                    name: 'Langfuse',
                    role: 'Stores traces, rubric scores, and dataset experiments for side-by-side comparison across releases.'
                },
                {
                    name: 'Gemini',
                    role: 'Acts as the automated rubric evaluator scoring public-service QA outputs consistently.'
                }
            ]
        }
    },
    {
        id: 'rag-chatbot-llm-judge',
        title: 'RAG Chatbot with Inline LLM-as-a-Judge',
        date: '2026-02',
        type: 'aiml',
        featured: false,
        thumb: IL + 'rag-chatbot-llm-judge.svg',
        tech: ['Vertex AI RAG Engine', 'Streamlit', 'Docker'],
        tagline: 'OSS BKPM licensing chatbot on Vertex AI that scores and displays its own answer quality inline.',
        summary: 'A live OSS BKPM licensing chatbot on Vertex AI that evaluates every reply in real time and displays transparent quality scores beneath each chat bubble.',
        links: [gh('rag-chatbot-llm-judge')],
        detail: {
            heroCaption: 'Chat experience: every licensing answer is paired with an inline 5-criteria quality card visible directly inside the conversation.',
            goal: 'Most AI chatbots hide quality metrics inside separate engineering dashboards. This licensing assistant surfaces real-time answer quality right inside the chat while adding practical usage limits for live deployment.',
            achievements: [
                {
                    title: 'Real-time inline quality transparency',
                    desc: 'Scored every answer across five criteria using a stronger judge model and rendered the score card directly beneath each reply.'
                },
                {
                    title: 'Revealed rubric averaging flaws',
                    desc: 'Live inline cards exposed how unhelpful answers still earned high marks on coherence, showing why plain averages can mislead.'
                },
                {
                    title: 'Protected live deployment',
                    desc: 'Containerized with Docker on Hugging Face Spaces with per-IP daily rate limits (15 chats/day) to control API costs.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/rag-chatbot-llm-judge/flow.svg',
                    title: 'Inline Self-Scoring Chatbot Flow',
                    caption: 'How each licensing question flows through Vertex AI retrieval, live 5-criteria scoring, and rate-limited chat delivery.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Ask — Rate-Limited Chat Input',
                    desc: 'Accepts user OSS licensing questions through Streamlit while enforcing a 15-chat daily limit per IP.'
                },
                {
                    stage: '02',
                    title: 'Answer — Vertex AI RAG Engine',
                    desc: 'Retrieves relevant licensing documentation and drafts a grounded response.'
                },
                {
                    stage: '03',
                    title: 'Score — Inline 5-Criteria Judge',
                    desc: 'A stronger model evaluates the response in real time across five quality dimensions.'
                },
                {
                    stage: '04',
                    title: 'Display — Answer + Score Card',
                    desc: 'Shows the reply and its transparent breakdown directly in the conversation thread.'
                }
            ],
            techRoles: [
                {
                    name: 'Vertex AI RAG Engine',
                    role: 'Handles document retrieval and response generation over OSS BKPM licensing guidance.'
                },
                {
                    name: 'Streamlit',
                    role: 'Powers the interactive chat interface and inline quality score cards beneath each reply.'
                },
                {
                    name: 'Docker',
                    role: 'Packages the chatbot cleanly for reliable hosting on Hugging Face Spaces.'
                }
            ]
        }
    },
    {
        id: 'smart-waste-classification',
        title: 'Smart Waste Classification System',
        date: '2025-11',
        type: 'aiml',
        featured: false,
        thumb: IL + 'smart-waste-classification.svg',
        tech: ['YOLOv8', 'Streamlit Cloud'],
        tagline: 'Fine-tuned YOLOv8 waste detector deployed as a CPU-only Streamlit app for photo-based sorting.',
        summary: 'A photo-based waste detector built with fine-tuned YOLOv8 and deployed as a fast, GPU-free web app that sorts six waste categories from a single snapshot.',
        links: [ext('Live Demo', 'https://waste-detection-yolov8.streamlit.app/'), gh('garbage-detection-yolov8')],
        detail: {
            heroCaption: 'Computer-vision overview: uploading a waste photo to detect and classify recyclable items into six categories directly in the browser.',
            goal: 'Sorting waste accurately from a quick glance can be confusing. This project turns a custom-trained computer-vision detector into a public browser app that identifies recyclable materials instantly without requiring GPU servers.',
            achievements: [
                {
                    title: 'Six-category object detection',
                    desc: 'Trained YOLOv8 to locate and label biodegradable, cardboard, glass, metal, paper, and plastic items in one photo.'
                },
                {
                    title: 'Balanced tricky training data',
                    desc: 'Applied targeted image augmentation to overcome severe class imbalance and boost detection accuracy.'
                },
                {
                    title: 'Accessible CPU-only live demo',
                    desc: 'Deployed on Streamlit Cloud running entirely on CPU with an interactive confidence slider anyone can try.'
                }
            ],
            gallery: [
                {
                    src: SS + 'Smart Waste Classification System.png',
                    title: 'Live Waste Detection Web App',
                    caption: 'Side-by-side original photo and YOLOv8 detection highlighting metal cans with confidence scores and adjustable threshold.'
                },
                {
                    src: SS + 'projects/smart-waste-classification/flow.svg',
                    title: 'Photo-Based Waste Sorting Flow',
                    caption: 'From single photo upload to fine-tuned YOLOv8 inference across six waste classes on CPU.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Train — Custom Waste Dataset & Augmentation',
                    desc: 'Fine-tunes YOLOv8 across six waste categories using targeted augmentation to strengthen rare classes.'
                },
                {
                    stage: '02',
                    title: 'Detect — Browser Photo Upload',
                    desc: 'Users upload any photo and tune the confidence threshold slider to inspect detected items.'
                },
                {
                    stage: '03',
                    title: 'Deploy — Lightweight CPU Web Service',
                    desc: 'Runs inference smoothly on Streamlit Cloud without requiring costly GPU hosting.'
                }
            ],
            techRoles: [
                {
                    name: 'YOLOv8',
                    role: 'Detects and draws labeled bounding boxes for six recyclable and organic waste categories.'
                },
                {
                    name: 'Streamlit Cloud',
                    role: 'Hosts the interactive photo-upload web app running reliably on standard CPU compute.'
                }
            ]
        }
    },
    {
        id: 'real-time-privacy-blur',
        title: 'Real-Time Privacy Preservation Module',
        date: '2025-11',
        type: 'aiml',
        featured: false,
        thumb: IL + 'privacy-blur.svg',
        tech: ['OpenCV', 'YOLOv8-Face', 'NumPy'],
        tagline: 'Real-time CPU face anonymization for CCTV footage using YOLOv8-Face and distance-aware blur.',
        summary: 'A real-time face-anonymization tool for CCTV video streams that detects and blurs faces automatically on everyday CPU hardware for privacy compliance.',
        links: [gh('Real-Time-Privacy-Blur-Face-Anonymization-')],
        detail: {
            heroCaption: 'Privacy workflow: detecting faces across angles and lighting conditions, then applying adaptive blur in real time.',
            goal: 'Manual video blurring cannot keep up with modern privacy rules for CCTV and public footage. This module anonymizes faces automatically in real time without needing dedicated GPU servers.',
            achievements: [
                {
                    title: 'More reliable face detection',
                    desc: 'Upgraded from traditional Haar Cascades to YOLOv8-Face for noticeably stronger detection on side profiles and dim scenes.'
                },
                {
                    title: 'Adaptive distance-aware blur',
                    desc: 'Scaled blur strength automatically to each detected face\'s size so close and distant faces stay properly anonymized.'
                },
                {
                    title: 'Real-time CPU performance',
                    desc: 'Optimized video processing to run smoothly on standard CPU machines without GPU dependencies.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/real-time-privacy-blur/flow.svg',
                    title: 'Real-Time CCTV Face Anonymization',
                    caption: 'How live frames move through YOLOv8-Face detection and adaptive Gaussian blurring on standard CPU.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Capture — Live CCTV or Video Frames',
                    desc: 'Reads incoming frames continuously via OpenCV across varying lighting and camera angles.'
                },
                {
                    stage: '02',
                    title: 'Detect — YOLOv8-Face Localization',
                    desc: 'Finds frontal, angled, and low-light faces more reliably than older cascade detectors.'
                },
                {
                    stage: '03',
                    title: 'Anonymize — Distance-Aware Blurring',
                    desc: 'Applies a Gaussian blur scaled to each face\'s bounding-box dimensions in real time.'
                }
            ],
            techRoles: [
                {
                    name: 'YOLOv8-Face',
                    role: 'Detects human faces accurately across side angles and low-light CCTV frames.'
                },
                {
                    name: 'OpenCV',
                    role: 'Handles real-time video stream reading, adaptive Gaussian blur masking, and output rendering.'
                },
                {
                    name: 'NumPy',
                    role: 'Supports fast frame array slicing and dynamic blur-kernel sizing on CPU.'
                }
            ]
        }
    },
    {
        id: 'pistachio-species-classification',
        title: 'Pistachio Species Classification',
        date: '2025-11',
        type: 'aiml',
        featured: false,
        thumb: IL + 'pistachio-classification.svg',
        tech: ['Custom CNN', 'TensorFlow/Keras', 'OpenCV'],
        tagline: 'Custom TensorFlow/Keras CNN built from scratch with leakage-free splits to classify pistachio varieties.',
        summary: 'A custom computer-vision classifier built from scratch in TensorFlow/Keras to tell pistachio varieties apart with strict anti-leakage evaluation.',
        links: [ext('Google Colab', 'https://colab.research.google.com/drive/13izQ9UD_kCgcyYAaQ1l5XI3qc5RtRexN?usp=sharing')],
        detail: {
            heroCaption: 'Vision modeling overview: classifying pistachio varieties with a from-scratch convolutional network and clean validation splits.',
            goal: 'Sorting closely related agricultural varieties by eye is repetitive and inconsistent. This project builds a custom image classifier from scratch while enforcing strict data splits so reported accuracy holds up on unseen samples.',
            achievements: [
                {
                    title: 'Built vision network from scratch',
                    desc: 'Designed and trained a custom CNN in TensorFlow/Keras rather than relying on off-the-shelf pretrained weights.'
                },
                {
                    title: 'Leakage-free model evaluation',
                    desc: 'Enforced strict train, validation, and test splits before augmentation so evaluation scores stay trustworthy.'
                },
                {
                    title: 'Reduced overfitting visibly',
                    desc: 'Used rotation, shift, and zoom augmentations to narrow the gap between training and validation accuracy.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/pistachio-species-classification/flow.svg',
                    title: 'Custom Vision Classification Pipeline',
                    caption: 'Clean train/val/test separation paired with image augmentation and a custom TensorFlow/Keras CNN.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Prepare — Clean Split & Preprocessing',
                    desc: 'Separates images strictly into train, validation, and test sets before applying any resizing or augmentation.'
                },
                {
                    stage: '02',
                    title: 'Augment — Rotation, Shift & Zoom',
                    desc: 'Expands training variety artificially so the network learns shape cues instead of memorizing photos.'
                },
                {
                    stage: '03',
                    title: 'Train & Test — Custom Keras CNN',
                    desc: 'Trains the custom convolutional architecture and evaluates generalization on held-out pistachio images.'
                }
            ],
            techRoles: [
                {
                    name: 'TensorFlow/Keras',
                    role: 'Builds, augments, and trains the custom convolutional neural network from scratch.'
                },
                {
                    name: 'Custom CNN',
                    role: 'Learns visual shape and texture differences directly from pistachio images without pretrained shortcuts.'
                },
                {
                    name: 'OpenCV',
                    role: 'Handles image loading, resizing, and preprocessing across the dataset.'
                }
            ]
        }
    },
    {
        id: 'tokopedia-review-scraper',
        title: 'Tokopedia Review Scraper',
        date: '2025-11',
        type: 'data',
        featured: false,
        thumb: IL + 'tokopedia-scraper.svg',
        tech: ['Selenium', 'BeautifulSoup'],
        tagline: 'Automated Selenium and BeautifulSoup scraper capturing Tokopedia reviews across lazy-loaded pages.',
        summary: 'An automated scraping tool that collects product reviews, usernames, and star ratings from Tokopedia for downstream sentiment and customer analysis.',
        links: [gh('Tokopedia-Scraping-using-Selenium-and-BeautifulSoup')],
        detail: {
            heroCaption: 'Collection flow: automating browser navigation to pull structured customer reviews and ratings out of dynamic product pages.',
            goal: 'E-commerce reviews contain valuable customer insights, but infinite scrolling and multi-level pagination make manual gathering impractical. This scraper automates browsing and saves clean review tables ready for analysis.',
            achievements: [
                {
                    title: 'Handled dynamic lazy-loading',
                    desc: 'Automated browser scrolling and multi-page navigation to collect reviews hidden behind dynamic JavaScript loading.'
                },
                {
                    title: 'Structured review extraction',
                    desc: 'Parsed clean usernames, review text, and ratings directly out of page HTML for immediate downstream NLP use.'
                },
                {
                    title: 'Stable long-running sessions',
                    desc: 'Configured custom browser user-agents and driver settings so extraction stays reliable across extended runs.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/tokopedia-review-scraper/flow.svg',
                    title: 'Automated E-commerce Review Collection',
                    caption: 'How Selenium browser automation and BeautifulSoup parsing turn dynamic Tokopedia pages into structured data.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Navigate — Automated Browser Control',
                    desc: 'Launches Selenium WebDriver with custom headers to open product listings and trigger lazy-loaded reviews.'
                },
                {
                    stage: '02',
                    title: 'Paginate — Infinite Scroll & Multi-Page Loops',
                    desc: 'Steps reliably through review pages so full customer feedback history is captured.'
                },
                {
                    stage: '03',
                    title: 'Parse — Structured Review Output',
                    desc: 'Uses BeautifulSoup to extract clean usernames, ratings, and review text ready for analytics.'
                }
            ],
            techRoles: [
                {
                    name: 'Selenium',
                    role: 'Automates live browser scrolling, button clicks, and pagination across dynamic e-commerce pages.'
                },
                {
                    name: 'BeautifulSoup',
                    role: 'Parses rendered HTML cleanly to extract usernames, star ratings, and review comments.'
                }
            ]
        }
    },
    {
        id: 'hadoop-sentiment-analysis',
        title: 'Hadoop Sentiment Analysis',
        date: '2025-11',
        type: 'data',
        featured: false,
        thumb: IL + 'hadoop-sentiment.svg',
        tech: ['Hadoop Streaming', 'MapReduce', 'Naive Bayes'],
        tagline: 'Distributed Hadoop Streaming MapReduce pipeline running from-scratch Naive Bayes sentiment analysis.',
        summary: 'A distributed text-processing and sentiment classification pipeline on Hadoop Streaming implementing Naive Bayes from scratch without external ML libraries.',
        links: [gh('Hadoop-Sentiment-Analysis')],
        detail: {
            heroCaption: 'Distributed processing view: splitting text cleaning, word counting, and sentiment probability scoring across MapReduce stages.',
            goal: 'Large text collections quickly outgrow single-machine scripts. This project demonstrates scalable text preprocessing and sentiment modeling built from first principles on Hadoop MapReduce.',
            achievements: [
                {
                    title: 'Distributed MapReduce pipeline',
                    desc: 'Separated text cleaning, tokenization, and word-frequency counting cleanly across Hadoop mapper and reducer jobs.'
                },
                {
                    title: 'Built Naive Bayes from scratch',
                    desc: 'Implemented sentiment classification directly on distributed probability counts without calling prebuilt ML packages.'
                },
                {
                    title: 'Visual sentiment patterns',
                    desc: 'Generated comparative word clouds highlighting distinct vocabulary trends across sentiment categories.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/hadoop-sentiment-analysis/flow.svg',
                    title: 'Distributed MapReduce Sentiment Flow',
                    caption: 'How raw text moves through distributed Map and Reduce jobs into from-scratch Naive Bayes classification.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Map — Clean & Tokenize Text',
                    desc: 'Cleans incoming documents and emits normalized word tokens across distributed worker nodes.'
                },
                {
                    stage: '02',
                    title: 'Reduce — Aggregate Word Counts',
                    desc: 'Sums word frequencies per sentiment class across the entire corpus.'
                },
                {
                    stage: '03',
                    title: 'Classify & Visualize — Naive Bayes & Word Clouds',
                    desc: 'Scores new text from distributed probability tables and compares class vocabularies visually.'
                }
            ],
            techRoles: [
                {
                    name: 'Hadoop Streaming',
                    role: 'Runs Python text-processing scripts seamlessly across Hadoop\'s distributed execution engine.'
                },
                {
                    name: 'MapReduce',
                    role: 'Splits preprocessing and frequency aggregation into scalable parallel map and reduce steps.'
                },
                {
                    name: 'Naive Bayes',
                    role: 'Classifies sentiment directly from distributed word probability counts built from scratch.'
                }
            ]
        }
    },
    {
        id: 'interactive-sentiment-pipeline',
        title: 'Interactive Sentiment Analysis Pipeline',
        date: '2025-10',
        type: 'aiml',
        featured: false,
        thumb: IL + 'sentiment-pipeline.svg',
        tech: ['Streamlit', 'Scikit-learn', 'Bahasa Indonesia NLP'],
        tagline: 'No-code Streamlit workbench for end-to-end Indonesian sentiment training, evaluation, and inference.',
        summary: 'A no-code Streamlit web app enabling non-technical users to run complete Indonesian sentiment experiments — from upload and training to live testing and export.',
        links: [gh('streamlit-indonesian-sentiment-pipeline')],
        detail: {
            heroCaption: 'Workbench overview: guiding users step by step from raw Indonesian text upload to trained sentiment models without writing code.',
            goal: 'Running Indonesian text sentiment analysis normally requires coding every step in Python. This app puts the full workflow behind an intuitive browser interface so anyone can experiment, compare models, and download results.',
            achievements: [
                {
                    title: 'Complete no-code NLP workflow',
                    desc: 'Covered data ingestion, automated labeling, model training, evaluation charts, and live text testing in one web app.'
                },
                {
                    title: 'Configurable modeling options',
                    desc: 'Let users switch text-feature extraction methods and Scikit-learn classifiers directly from the sidebar.'
                },
                {
                    title: 'Reproducible downloads',
                    desc: 'Enabled one-click downloads of processed datasets and trained model artifacts so experiments remain reusable.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/interactive-sentiment-pipeline/flow.svg',
                    title: 'No-Code Indonesian Sentiment Workbench',
                    caption: 'Self-service browser flow taking raw Indonesian text through auto-labeling, training, live testing, and export.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Upload — Raw Indonesian Text Data',
                    desc: 'Loads user-supplied review or social-media text files directly in the browser.'
                },
                {
                    stage: '02',
                    title: 'Prepare — Auto-Label & Feature Options',
                    desc: 'Applies Indonesian text cleaning, automatic sentiment labeling, and user-chosen text features.'
                },
                {
                    stage: '03',
                    title: 'Train — Configurable Classifiers',
                    desc: 'Trains and scores chosen Scikit-learn models with clear evaluation feedback.'
                },
                {
                    stage: '04',
                    title: 'Test & Export — Live Predictions & Artifacts',
                    desc: 'Lets users test custom Indonesian sentences live and download both cleaned data and model files.'
                }
            ],
            techRoles: [
                {
                    name: 'Streamlit',
                    role: 'Turns the full NLP pipeline into a friendly, interactive no-code web application.'
                },
                {
                    name: 'Scikit-learn',
                    role: 'Provides configurable text vectorization, sentiment classifiers, and evaluation metrics.'
                },
                {
                    name: 'Bahasa Indonesia NLP',
                    role: 'Handles Indonesian text normalization, labeling, and language-specific preprocessing.'
                }
            ]
        }
    },
    {
        id: 'speech-emotion-recognition',
        title: 'Speech Emotion Recognition',
        date: '2025-06',
        type: 'aiml',
        featured: false,
        thumb: IL + 'speech-emotion-recognition.svg',
        tech: ['CRNN (CNN + BiLSTM)', 'TensorFlow', 'Streamlit'],
        tagline: 'Undergraduate thesis CRNN (CNN + BiLSTM) recognizing emotions from speech audio, live on Streamlit.',
        summary: 'An undergraduate thesis deep-learning model recognizing speaker emotions from audio recordings — outperforming the published CNN baseline and deployed live on Streamlit.',
        links: [ext('Live Demo', 'https://speech-emotion-recognition-cnn-bilstm-model.streamlit.app/'), gh('Speech_Emotion_Recognition_CNN_Log-Mel-Spectogram')],
        detail: {
            heroCaption: 'Audio AI pipeline: turning speech waveforms into spectral features classified by a CNN + BiLSTM network.',
            goal: 'Human speech conveys emotion through pitch, rhythm, and tone, but background noise and speaker differences make recognition difficult. This thesis builds a noise-hardened audio model and makes it easy to test online.',
            achievements: [
                {
                    title: 'Beat published baseline by 10 points',
                    desc: 'Reached 68% accuracy on the CREMA-D benchmark, outperforming the published CNN reference model by 10 percentage points.'
                },
                {
                    title: 'Hardened against audio noise',
                    desc: 'Used pitch-shifting and time-stretching augmentation so predictions stay resilient to real-world voice variation.'
                },
                {
                    title: 'Shipped as a live web demo',
                    desc: 'Deployed the thesis model as an interactive Streamlit app where anyone can test emotion predictions on audio clips.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/speech-emotion-recognition/flow.svg',
                    title: 'Speech Emotion Recognition Pipeline (Thesis)',
                    caption: 'From raw voice clip and spectral feature extraction through CRNN classification to the live Streamlit demo.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Augment — Audio Noise Resilience',
                    desc: 'Applies pitch-shifting and time-stretching to expand vocal diversity during training.'
                },
                {
                    stage: '02',
                    title: 'Extract — Spectral Audio Features',
                    desc: 'Converts raw speech clips into visual spectrogram patterns capturing tone and energy.'
                },
                {
                    stage: '03',
                    title: 'Classify — CRNN (CNN + BiLSTM)',
                    desc: 'Combines convolutional pattern extraction with bidirectional sequence modeling to read emotion across time.'
                },
                {
                    stage: '04',
                    title: 'Deploy — Interactive Streamlit App',
                    desc: 'Serves live emotion predictions in a simple browser interface.'
                }
            ],
            techRoles: [
                {
                    name: 'CRNN (CNN + BiLSTM)',
                    role: 'Captures both spectral audio patterns and temporal voice dynamics to classify speaker emotions.'
                },
                {
                    name: 'TensorFlow',
                    role: 'Trains and runs the deep-learning audio classification model efficiently.'
                },
                {
                    name: 'Streamlit',
                    role: 'Hosts the live public web demo for interactive voice emotion testing.'
                }
            ]
        }
    },
    {
        id: 'book-recommendation-system',
        title: 'Book Recommendation System',
        date: '2025-02',
        type: 'aiml',
        featured: false,
        thumb: IL + 'book-recommendation.svg',
        tech: ['SVD', 'TF-IDF', 'Collaborative Filtering'],
        tagline: 'Hybrid SVD collaborative and TF-IDF content-based book recommender built for cold-start users.',
        summary: 'A hybrid book recommender combining reader preference patterns with content similarity so both returning readers and brand-new users receive tailored picks.',
        links: [gh('Book_Recommendation_System')],
        detail: {
            heroCaption: 'Recommendation overview: pairing collaborative taste matching with content-based similarity for new users.',
            goal: 'Standard recommenders often fail when a brand-new user has no reading history, while basic popularity lists ignore personal taste. This hybrid system blends both signals for stronger everyday discovery.',
            achievements: [
                {
                    title: 'Hybrid recommendation design',
                    desc: 'Combined collaborative SVD modeling with content-based TF-IDF similarity in one recommendation engine.'
                },
                {
                    title: 'Beat popularity baseline',
                    desc: 'Captured personal reader preferences cleanly, outperforming generic top-seller recommendations.'
                },
                {
                    title: 'Solved cold-start readers',
                    desc: 'Used author and content similarity so users with zero prior ratings still receive relevant suggestions.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/book-recommendation-system/flow.svg',
                    title: 'Hybrid Book Recommendation Flow',
                    caption: 'How SVD collaborative filtering and TF-IDF content fallback work together for active and new readers.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Model Taste — Collaborative Filtering (SVD)',
                    desc: 'Learns hidden preference patterns across the user-book rating matrix for returning readers.'
                },
                {
                    stage: '02',
                    title: 'Cover New Users — Content & Author Similarity',
                    desc: 'Applies TF-IDF and cosine similarity to recommend matching books when rating history is empty.'
                },
                {
                    stage: '03',
                    title: 'Rank — Personalized Book Suggestions',
                    desc: 'Delivers tailored top-book recommendations benchmarked against a popularity baseline.'
                }
            ],
            techRoles: [
                {
                    name: 'SVD & Collaborative Filtering',
                    role: 'Uncovers latent taste patterns from historical user-book ratings.'
                },
                {
                    name: 'TF-IDF',
                    role: 'Matches book metadata and authors cleanly to solve cold-start recommendations.'
                }
            ]
        }
    },
    {
        id: 'air-quality-analysis-dashboard',
        title: 'Air Quality Analysis Dashboard',
        date: '2025-01',
        type: 'data',
        featured: false,
        thumb: IL + 'air-quality.svg',
        tech: ['Python', 'Streamlit'],
        tagline: 'Multi-year air pollution analysis across Chinese monitoring stations published as an interactive dashboard.',
        summary: 'A multi-year environmental analysis of hourly air-quality and weather readings across Chinese monitoring stations published as a public Streamlit dashboard.',
        links: [ext('Live Demo', 'https://airqualityanalysis2712.streamlit.app/'), gh('Air_Quality_Analysis')],
        detail: {
            heroCaption: 'Analytics preview: comparing air pollutants and weather trends across monitoring stations and times of day.',
            goal: 'Multi-year hourly sensor logs span millions of readings across multiple pollutants, making key environmental patterns hard to see. This project distills those logs into a clear, interactive public dashboard.',
            achievements: [
                {
                    title: 'Multi-pollutant analysis',
                    desc: 'Analyzed multi-year hourly readings covering PM2.5, PM10, SO2, NO2, CO, O3, and local weather variables.'
                },
                {
                    title: 'Clear station & rush-hour insights',
                    desc: 'Identified which stations stay consistently cleanest and highlighted recurring daily rush-hour pollution peaks.'
                },
                {
                    title: 'Accessible public dashboard',
                    desc: 'Published an interactive Streamlit web app designed for non-technical readers to explore trends effortlessly.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/air-quality-analysis-dashboard/flow.svg',
                    title: 'Air Quality Exploration Workflow',
                    caption: 'Turning multi-year hourly pollutant and weather readings into clear public takeaways on Streamlit.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Clean — Multi-Year Hourly Station Logs',
                    desc: 'Combines and cleans multi-year pollutant and weather records across monitoring sites in Python.'
                },
                {
                    stage: '02',
                    title: 'Analyze — Location & Time-of-Day Patterns',
                    desc: 'Compares station cleanliness and identifies daily rush-hour spikes across major pollutants.'
                },
                {
                    stage: '03',
                    title: 'Share — Interactive Streamlit Dashboard',
                    desc: 'Publishes clear, filterable charts online so any reader can inspect air-quality trends.'
                }
            ],
            techRoles: [
                {
                    name: 'Python',
                    role: 'Cleans multi-year hourly sensor datasets and computes station and hourly pollution trends.'
                },
                {
                    name: 'Streamlit',
                    role: 'Delivers the live interactive public dashboard for easy exploration.'
                }
            ]
        }
    },
    {
        id: 'loan-repayment-prediction',
        title: 'Loan Repayment Prediction',
        date: '2024-04',
        type: 'aiml',
        featured: false,
        thumb: IL + 'loan-repayment.svg',
        tech: ['Random Forest', 'Scikit-learn', 'Seaborn'],
        tagline: 'End-to-end loan default modeling benchmarking Random Forest against Logistic Regression on ROC-AUC.',
        summary: 'A credit-risk modeling workflow cleaning messy loan applications, benchmarking Random Forest against a baseline, and visualizing the biggest drivers of on-time repayment.',
        links: [ext('Google Colab', 'https://colab.research.google.com/drive/12gCyjisSX-PCf1VXJw3bSldQaIrG0D0N?usp=sharing')],
        detail: {
            heroCaption: 'Modeling overview: turning cleaned applicant records into fair model benchmarks and clear repayment risk visuals.',
            goal: 'Raw lending records often contain missing entries, outliers, and messy columns that skew credit scoring. This project cleans applicant history, benchmarks predictive models fairly, and highlights key risk factors visually.',
            achievements: [
                {
                    title: 'Cleaned noisy financial data',
                    desc: 'Profiled and fixed missing values, outliers, and schema inconsistencies before training any model.'
                },
                {
                    title: 'Fair baseline benchmarking',
                    desc: 'Compared Random Forest against Logistic Regression on ROC-AUC, confirming stronger repayment-risk ranking.'
                },
                {
                    title: 'Actionable risk visuals',
                    desc: 'Visualized the strongest applicant factors driving on-time loan repayment so findings stay easy to interpret.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/loan-repayment-prediction/flow.svg',
                    title: 'Loan Repayment Modeling Workflow',
                    caption: 'Structured path from cleaning raw loan records to ROC-AUC benchmarking and driver visualization.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Clean — Resolve Data Quality Issues',
                    desc: 'Profiles historical loan applications and handles missing fields, outliers, and inconsistent formats.'
                },
                {
                    stage: '02',
                    title: 'Benchmark — Random Forest vs. Baseline',
                    desc: 'Trains and compares Random Forest against Logistic Regression objectively on ROC-AUC.'
                },
                {
                    stage: '03',
                    title: 'Explain — Visualize Key Repayment Drivers',
                    desc: 'Highlights the top variables influencing repayment likelihood through clear Seaborn charts.'
                }
            ],
            techRoles: [
                {
                    name: 'Random Forest & Scikit-learn',
                    role: 'Builds, benchmarks, and evaluates the repayment prediction models cleanly.'
                },
                {
                    name: 'Seaborn',
                    role: 'Visualizes exploratory patterns and the strongest applicant drivers behind repayment timeliness.'
                }
            ]
        }
    },
    {
        id: 'us-flight-delay-visualization',
        title: 'US Flight Delay Visualization',
        date: '2023-11',
        type: 'data',
        featured: false,
        thumb: IL + 'flight-delay.svg',
        tech: ['Tableau', 'Excel'],
        tagline: 'Interactive Tableau geographic delay map pinpointing hub congestion across US airports and carriers.',
        summary: 'An interactive Tableau map and delay analysis revealing that US flight delays cluster around busy hub airports rather than longer flight distances.',
        links: [ext('Tableau Public', 'https://public.tableau.com/app/profile/bejo.subejo/viz/FlightDelay_17006300929420/USFlightDelay')],
        detail: {
            heroCaption: 'Map overview: comparing US airports, carriers, and routes to pinpoint where flight delays concentrate most.',
            goal: 'Passengers often blame long flight routes for delays, while the real operational bottlenecks sit elsewhere. This project cleans US flight records and maps delay hotspots to show what actually drives late arrivals.',
            achievements: [
                {
                    title: 'Standardized messy flight logs',
                    desc: 'Cleaned inconsistent airport codes and missing timestamps in Excel to build a reliable reporting base.'
                },
                {
                    title: 'Pinpointed hub congestion',
                    desc: 'Revealed that delays cluster tightly in a small set of major hub airports rather than correlating with route distance.'
                },
                {
                    title: 'Interactive geographic dashboard',
                    desc: 'Published a Tableau map ranking worst-affected airports with live filters by airline carrier and route.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/us-flight-delay-visualization/flow.svg',
                    title: 'US Flight Delay Mapping Workflow',
                    caption: 'From Excel data cleaning to a geographic Tableau dashboard spotlighting hub airport congestion.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Clean — Standardize Airport & Time Records',
                    desc: 'Resolves inconsistent airport codes and missing timestamps directly in Excel.'
                },
                {
                    stage: '02',
                    title: 'Rank — Identify Delay Hotspots',
                    desc: 'Aggregates delay volume across airports, carriers, and routes to separate hub congestion from distance.'
                },
                {
                    stage: '03',
                    title: 'Explore — Interactive Tableau Map',
                    desc: 'Publishes a public geographic visualization letting viewers filter delays by airline and route.'
                }
            ],
            techRoles: [
                {
                    name: 'Excel',
                    role: 'Cleans raw flight logs, standardizes airport codes, and prepares summary inputs.'
                },
                {
                    name: 'Tableau',
                    role: 'Powers the interactive US delay map, airport rankings, and carrier/route filters.'
                }
            ]
        }
    },
    {
        id: 'traditional-attire-ordering-web',
        title: 'Traditional Attire Ordering Web App',
        date: '2023-11',
        type: 'webapp',
        featured: false,
        thumb: IL + 'baju-adat-order.svg',
        tech: ['PHP', 'MySQL', 'Bootstrap'],
        tagline: 'Multi-role PHP & MySQL e-commerce app connecting customer ordering, admin CRUD, and shipment tracking.',
        summary: 'A multi-role online store for ordering Indonesian traditional attire — connecting customers, store admins, and delivery teams in one end-to-end workflow.',
        links: [gh('web-pemesanan-baju-adat')],
        detail: {
            heroCaption: 'Storefront and delivery flow: browsing regional traditional attire through cart checkout, admin processing, and shipment tracking.',
            goal: 'Ordering regional traditional attire often relies on manual chats that make stock, payments, and delivery status hard to follow. This web application brings catalog browsing, checkout, order processing, and courier tracking into one organized platform.',
            achievements: [
                {
                    title: 'Three role-specific portals',
                    desc: 'Built dedicated workflows for Customers, Store Admins, and Expedition staff so each role only sees its own actions.'
                },
                {
                    title: 'End-to-end order lifecycle',
                    desc: 'Connected catalog browsing, shopping cart, payment checkout, admin confirmation, and live shipment notifications.'
                },
                {
                    title: 'Synchronized store database',
                    desc: 'Structured customer, product, order, and payment records in MySQL so order status stays consistent across all portals.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/traditional-attire-ordering-web/role-workflow.svg',
                    title: '3-Role Order & Delivery Workflow',
                    caption: 'How each order moves from Customer checkout to Admin confirmation and Expedition shipment tracking.'
                },
                {
                    src: SS + 'projects/traditional-attire-ordering-web/data-model.svg',
                    title: 'Connected Store Database (MySQL)',
                    caption: 'Four relational tables linking customer accounts, attire catalog items, orders, and payment confirmations.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Customer Portal — Browse, Cart & Checkout',
                    desc: 'Shoppers register, explore regional attire collections, manage their shopping cart, submit payment, and receive order updates.'
                },
                {
                    stage: '02',
                    title: 'Admin Portal — Catalog & Order Management',
                    desc: 'Store admins add, update, or remove product listings and verify incoming customer orders before shipping.'
                },
                {
                    stage: '03',
                    title: 'Expedition Portal — Dispatch & Tracking',
                    desc: 'Delivery staff view assigned shipments, update tracking status, and trigger shipping notifications for buyers.'
                }
            ],
            techRoles: [
                {
                    name: 'PHP',
                    role: 'Handles login sessions, role-based access, shopping cart actions, and order updates on the server.'
                },
                {
                    name: 'MySQL',
                    role: 'Stores customer accounts, product listings, order records, and payment statuses across four connected tables.'
                },
                {
                    name: 'Bootstrap',
                    role: 'Provides responsive navigation, product catalog grids, and clean checkout and admin forms.'
                }
            ]
        }
    },
    {
        id: 'mushroom-classification',
        title: 'Mushroom Classification',
        date: '2023-10',
        type: 'aiml',
        featured: false,
        thumb: IL + 'mushroom-classification.svg',
        tech: ['K-Nearest Neighbors', 'Scikit-learn', 'Matplotlib'],
        tagline: 'Exploratory KNN classification pipeline with grid search and cross-validation for edible vs. poisonous fungi.',
        summary: 'A foundational supervised machine-learning project classifying mushrooms as edible or poisonous with clean feature encoding, cross-validated tuning, and honest evaluation.',
        links: [ext('Google Colab', 'https://colab.research.google.com/drive/1Ya7TjEs93IbTI1hRXnZXlNfxa5ifZcsZ?usp=sharing')],
        detail: {
            heroCaption: 'Classification overview: encoding categorical traits and tuning K-Nearest Neighbors through cross-validation.',
            goal: 'Built as an early machine-learning study to practice clean exploratory analysis, categorical encoding, and cross-validated model tuning with transparent evaluation.',
            achievements: [
                {
                    title: 'End-to-end classification workflow',
                    desc: 'Completed exploratory analysis, categorical feature encoding, and distance-based classification cleanly from start to finish.'
                },
                {
                    title: 'Systematic parameter tuning',
                    desc: 'Applied grid search with cross-validation to select the optimal neighborhood size objectively.'
                },
                {
                    title: 'Honest result interpretation',
                    desc: 'Highlighted transparently that near-perfect accuracy reflects how cleanly the dataset separates rather than model complexity.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/mushroom-classification/flow.svg',
                    title: 'Supervised Classification Study',
                    caption: 'Clean workflow from categorical exploration and encoding to cross-validated KNN tuning.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Explore — Inspect Categorical Traits',
                    desc: 'Profiles mushroom attributes visually to see which physical traits separate edible and poisonous classes.'
                },
                {
                    stage: '02',
                    title: 'Encode — Prepare Distance Features',
                    desc: 'Converts categorical labels into clean numeric encodings suited for K-Nearest Neighbors.'
                },
                {
                    stage: '03',
                    title: 'Tune & Evaluate — Cross-Validated KNN',
                    desc: 'Tests candidate K values via grid search cross-validation and validates predictions cleanly.'
                }
            ],
            techRoles: [
                {
                    name: 'K-Nearest Neighbors & Scikit-learn',
                    role: 'Handles categorical preprocessing, cross-validated grid search, and classification scoring.'
                },
                {
                    name: 'Matplotlib',
                    role: 'Visualizes trait distributions and cross-validation accuracy across candidate K values.'
                }
            ]
        }
    },
    {
        id: 'sanara-cafe-web',
        title: 'SANARA Cafe Web (CodeIgniter 4)',
        date: '2023-10',
        type: 'webapp',
        featured: false,
        thumb: IL + 'sanara-cafe.svg',
        tech: ['CodeIgniter 4', 'PHP', 'Bootstrap', 'SCSS'],
        tagline: 'CodeIgniter 4 MVC foundation and responsive Bootstrap frontend built for a cafe reservation site.',
        summary: 'A responsive cafe website foundation built with CodeIgniter 4 and Bootstrap, establishing the page structure, menu showcase, and reservation interface for SANARA Cafe.',
        links: [gh('Web-Reservasi-Cafe-CI4')],
        detail: {
            heroCaption: 'Interface preview: responsive cafe web layout covering hero banner, menu showcase, and table reservation sections.',
            goal: 'Built as a university web development project to establish a clean MVC web structure and modern customer-facing storefront for SANARA Cafe ready for full booking logic integration.',
            achievements: [
                {
                    title: 'Structured MVC foundation',
                    desc: 'Configured CodeIgniter 4 routing, controllers, and shared layout templates to keep pages clean and maintainable.'
                },
                {
                    title: 'Responsive cafe storefront UI',
                    desc: 'Integrated a mobile-friendly Bootstrap and SCSS design covering hero, story, menu showcase, team, and reservation sections.'
                },
                {
                    title: 'Ready-to-extend architecture',
                    desc: 'Organized views, static assets, and framework folders so database-backed booking features can plug in cleanly.'
                }
            ],
            gallery: [
                {
                    src: SS + 'projects/sanara-cafe-web/site-structure.svg',
                    title: 'CodeIgniter 4 MVC & Storefront Structure',
                    caption: 'Clean separation between framework routing/layouts and responsive cafe UI sections.'
                }
            ],
            pipeline: [
                {
                    stage: '01',
                    title: 'Routing & Controller Layer',
                    desc: 'Maps clean URLs through CodeIgniter 4 controllers to serve each cafe page.'
                },
                {
                    stage: '02',
                    title: 'Reusable Layout Templates',
                    desc: 'Shares navigation, header, and footer structure across pages for a consistent visual look.'
                },
                {
                    stage: '03',
                    title: 'Responsive Cafe Interface',
                    desc: 'Presents menus, cafe highlights, testimonials, and booking inputs cleanly across desktop and mobile screens.'
                }
            ],
            techRoles: [
                {
                    name: 'CodeIgniter 4',
                    role: 'Lightweight PHP MVC framework organizing URL routing, controllers, and view inheritance.'
                },
                {
                    name: 'PHP',
                    role: 'Handles server-side page rendering and shared template layouts.'
                },
                {
                    name: 'Bootstrap',
                    role: 'Delivers responsive grids, navigation bars, and clean UI components across screen sizes.'
                },
                {
                    name: 'SCSS',
                    role: 'Structures custom theme colors and modular stylesheets cleanly.'
                }
            ]
        }
    }
].sort((a, b) => b.date.localeCompare(a.date)); // stable: same-month projects keep the order above

const fmtDate = d => new Date(d + '-01').toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
const filterProjects = type => PROJECTS.filter(p => type === 'all' || (type === 'featured' ? p.featured : p.type === type));
const getProjectById = id => PROJECTS.find(p => p.id === id) || null;
