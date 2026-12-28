<div align="center">

**🌐 Choose Language / Selecione o Idioma / Elija el Idioma**

[![🇺🇸 English](https://img.shields.io/badge/🇺🇸%20English-Current-005CA5?style=for-the-badge)](README.md)&nbsp;&nbsp;&nbsp;[![🇧🇷 Português](https://img.shields.io/badge/🇧🇷%20Português-README__PT.md-009C3B?style=for-the-badge)](README_PT.md)&nbsp;&nbsp;&nbsp;[![🇪🇸 Español](https://img.shields.io/badge/🇪🇸%20Español-README__ES.md-C60B1E?style=for-the-badge)](README_ES.md)

</div>

---

<div align="center">

```
██████╗ ██╗███████╗███████╗
██╔══██╗██║██╔════╝██╔════╝
██║  ██║██║█████╗  █████╗
██║  ██║██║██╔══╝  ██╔══╝
██████╔╝██║██║     ██║
╚═════╝ ╚═╝╚═╝     ╚═╝
██████╗ ███████╗████████╗███████╗ ██████╗████████╗ ██████╗ ██████╗
██╔══██╗██╔════╝╚══██╔══╝██╔════╝██╔════╝╚══██╔══╝██╔═══██╗██╔══██╗
██║  ██║█████╗     ██║   █████╗  ██║        ██║   ██║   ██║██████╔╝
██║  ██║██╔══╝     ██║   ██╔══╝  ██║        ██║   ██║   ██║██╔══██╗
██████╔╝███████╗   ██║   ███████╗╚██████╗   ██║   ╚██████╔╝██║  ██║
╚═════╝ ╚══════╝   ╚═╝   ╚══════╝ ╚═════╝   ╚═╝    ╚═════╝ ╚═╝  ╚═╝
        Documentation Drift Detector — CLI + HTTP API + PostgreSQL
```

---

[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A5%2020-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.21-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Vitest](https://img.shields.io/badge/Vitest-5.0.1-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)
[![Docker](https://img.shields.io/badge/Docker-multi--stage-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-MIT-8B5CF6?style=for-the-badge)](https://opensource.org/licenses/MIT)

<br/>

> **A drift detector between what your documentation claims and what your system actually is.**
> It parses code, specs and infrastructure, compares them against READMEs, runbooks and wikis, and reports every divergence with file, line and context.

<br/>

![Drift Types](https://img.shields.io/badge/Drift%20Types-10-E11D48?style=flat-square)
![Parsers](https://img.shields.io/badge/Parsers-15-0EA5E9?style=flat-square)
![CLI Commands](https://img.shields.io/badge/CLI%20Commands-9-F59E0B?style=flat-square)
![Report Formats](https://img.shields.io/badge/Report%20Formats-6-10B981?style=flat-square)
![Test Files](https://img.shields.io/badge/Test%20Files-32-8B5CF6?style=flat-square)
![Coverage Gate](https://img.shields.io/badge/Coverage%20Gate-88%25%20lines-22C55E?style=flat-square)

</div>

---

## 📑 Table of Contents

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

<table>
<tr>
<td valign="top" width="50%">

**🏗️ System**
- [Overview](#-overview)
- [System Architecture](#-system-architecture)
- [Technology Stack](#-technology-stack)
- [Design Patterns](#-design-patterns-applied)
- [Project Structure](#-project-structure)

**📦 Modules**
- [CLI — Command Surface](#-cli--command-surface)
- [HTTP API — Express Server](#-http-api--express-server)
- [Job Queue & Observability](#-job-queue--observability)
- [Scanner — Orchestrator](#-scanner--orchestrator)
- [ScanSource & Parse Cache](#-scansource--parse-cache)
- [Drift Engine — Rule Set](#-drift-engine--rule-set)
- [Configuration & Ignore List](#-configuration--ignore-list)
- [Code & Doc Parsers](#-code--doc-parsers)
- [Infra & Extra Resource Parsers](#-infra--extra-resource-parsers)
- [Persistence Layer](#-persistence-layer)
- [Reporting & Exporters](#-reporting--exporters)
- [Scan Root Policy](#-scan-root-policy)

</td>
<td valign="top" width="50%">

**💼 Business**
- [Business Rules](#-business-rules)
- [Functional Requirements](#-functional-requirements)
- [Non-Functional Requirements](#-non-functional-requirements)

**📐 Design**
- [Data Model](#-data-model)
- [System Flows](#-system-flows)

**🔐 Security & Ops**
- [Security](#-security)
- [Installation & Execution](#-installation--execution)
- [Automated Tests](#-automated-tests)
- [Metrics & Monitoring](#-metrics--monitoring)
- [Known Limitations](#-known-limitations)

</td>
</tr>
</table>

---

</details>

## 🌟 Overview

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

**DiffDetector** (package name `doc-drift-detector`) is a TypeScript tool that answers one question mechanically: does the documentation still describe the system that actually exists? It walks a code directory and a documentation directory, extracts verifiable facts from both sides, and reports every place where the two disagree, with a file, a line number and the text of that line.

Code-side facts come from a real TypeScript AST walk (`tsAstParser.ts`), regex route extraction for six additional languages (`multiLangRouteParser.ts`), Docker/Terraform/Kubernetes/CI manifests, GraphQL schemas, `.proto` definitions, SQL migrations, Prisma models and dependency manifests. Documentation-side facts come from Markdown, OpenAPI/Swagger, Postman collections, AsyncAPI channels, JSDoc `@route` tags, exported HTML pages, and `.env.example` files, treated as documentation because their whole purpose is to declare what a service expects.

The comparison lives in a rule pipeline (`driftEngine.ts`) that emits ten distinct drift types, each carrying a severity, a subject and dual `file:line` references. Results print in six formats, persist to PostgreSQL with a reconciliation step tracking first-seen and resolved timestamps, and are also reachable through an async HTTP API with a bounded job queue, structured logs, Prometheus metrics and a token-bucket rate limiter.

### 🎯 System Objectives

| Objective | Description |
|-----------|-------------|
| 🔍 **Fact extraction** | Parse endpoints, env vars, GraphQL ops, gRPC methods, queue topics, CLI commands, WS events, DB tables and roles from real source files |
| 📄 **Documentation parsing** | Read Markdown, OpenAPI, Postman, AsyncAPI, JSDoc tags, HTML exports and `.env.example` as documentation sources |
| ⚖️ **Deterministic comparison** | Run 8 independent rules producing 10 drift types, each with severity and dual `file:line` references |
| 🧭 **Rename detection** | Bounded Levenshtein distance suggests a "removed" endpoint was probably just renamed |
| 🗄️ **Historical tracking** | Persist every scan in PostgreSQL and reconcile findings so `first_seen_scan_id` / `resolved_at` are meaningful |
| 🚦 **CI enforcement** | `--fail-on-drift` turns a documentation gap into a non-zero exit code; the JUnit exporter feeds any CI report |
| 🌐 **Service mode** | Express API with an async job queue, 202 + `Location` semantics, health, metrics and graceful shutdown |
| 🔐 **Containment by default** | An HTTP-initiated scan can only read directories inside `DRIFT_ALLOWED_ROOTS`, symlinks resolved |
| ⚡ **Repeatable speed** | One filesystem traversal per scan, one read per file, one shared line index, optional on-disk parse cache |
| 🧪 **Verified behaviour** | 32 Vitest suites behind an enforced coverage gate, run against a real PostgreSQL service in CI |

---

</details>

## 🏗️ System Architecture

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### Module Diagram

```mermaid
flowchart TB
    subgraph ENTRY["🚪  ENTRY POINTS"]
        direction LR
        CLI["⌨️ src/cli/index.ts\ncommander program\nscan · watch · stub · diff\nhistory · latest · dashboard\ninit-hook · scan-workspace"]
        API["🌐 src/api/server.ts\nExpress 4 app\nPOST /scans → 202\nGET /scans/jobs/:id\nGET /health · /metrics"]
    end

    subgraph GUARD["🛡️  REQUEST GUARDS"]
        direction LR
        AUTH["🔑 requireApiToken\ntimingSafeEqual"]
        RL["🚦 RateLimiter\ntoken bucket"]
        ROOTS["📁 ScanRootPolicy\nrealpath containment"]
        QUEUE["📥 ScanJobQueue\nconcurrency 2\nmaxQueued 32"]
    end

    subgraph CORE["⚙️  SCAN CORE"]
        direction TB
        SCANNER["🧭 scanner.ts\nrunScan()\nAbortSignal + timeout"]
        SOURCE["📚 ScanSource\nfast-glob inventory\nread-once + memoize"]
        CACHE["💾 ParseCache\n.drift-cache.json"]
        ENGINE["🧠 driftEngine.ts\n8 rules → 10 drift types"]
    end

    subgraph PARSE["🔎  PARSER LAYER  (15 modules)"]
        direction LR
        PCODE["💻 Code\ntsAstParser · codeParser\nmultiLangRouteParser"]
        PDOC["📄 Docs\ndocParser · openapiParser\npostmanParser · asyncapiParser\njsdocParser · htmlDocParser"]
        PINFRA["🐳 Infra\ndockerInfraParser\niacParser"]
        PEXTRA["🧩 Extra\nextraResourceParser\nmentionParser · dependencyParser"]
    end

    subgraph OUT["📤  OUTPUT"]
        direction LR
        EXP["🖨️ exporters.ts\ntext · json · markdown\nhtml · csv · junit"]
        DASH["📊 dashboard.ts\nstatic SVG trend"]
        STUB["✍️ stubGenerator.ts"]
    end

    subgraph DB["🗄️  PERSISTENCE"]
        direction LR
        REPO["📦 ScanRepository\nsaveScan + reconcile"]
        MIG["🧱 migrate.ts"]
        PG[("🐘 PostgreSQL 16")]
    end

    CLI --> SCANNER
    API --> AUTH --> RL --> ROOTS --> QUEUE --> SCANNER
    SCANNER --> SOURCE
    SOURCE <--> CACHE
    SOURCE --> PCODE & PDOC & PINFRA & PEXTRA
    PCODE & PDOC & PINFRA & PEXTRA --> ENGINE
    ENGINE --> EXP --> CLI
    ENGINE --> REPO --> PG
    MIG --> PG
    REPO --> DASH
    ENGINE --> STUB

    style ENTRY fill:#1e3a5f,color:#fff,stroke:#4a90d9
    style GUARD fill:#3a1a1a,color:#fff,stroke:#e57373
    style CORE fill:#1a3a1a,color:#fff,stroke:#4caf50
    style PARSE fill:#3a2a1a,color:#fff,stroke:#ffb74d
    style OUT fill:#2a1a3a,color:#fff,stroke:#ce93d8
    style DB fill:#1e3a5f,color:#fff,stroke:#4a90d9
```

### Architecture Layers

```mermaid
flowchart LR
    subgraph L1["🚪 Interface"]
        A1["CLI (commander)"]
        A2["HTTP API (Express)"]
    end
    subgraph L2["🧠 Domain"]
        B1["driftEngine\n8 rules · 10 types"]
        B2["scanner\norchestration"]
    end
    subgraph L3["🔎 Extraction"]
        C1["15 parsers"]
        C2["ScanSource\nParseCache"]
    end
    subgraph L4["🗄️ Infrastructure"]
        D1["PostgreSQL\nrepository + migrate"]
        D2["Filesystem\nfast-glob"]
    end

    L1 --> L2 --> L3 --> L4

    style L1 fill:#1565C0,color:#fff
    style L2 fill:#2E7D32,color:#fff
    style L3 fill:#6A1B9A,color:#fff
    style L4 fill:#BF360C,color:#fff
```

---

</details>

## 🛠️ Technology Stack

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

<table>
<thead>
<tr><th>Layer</th><th>Technology</th><th>Version</th><th>Purpose</th></tr>
</thead>
<tbody>
<tr>
<td rowspan="2"><strong>🧠 Language &amp; Runtime</strong></td>
<td>TypeScript</td><td>^5.6.3</td>
<td>Entire source in <code>strict</code> mode</td>
</tr>
<tr><td>Node.js</td><td>&gt;= 20</td><td>Native ESM (<code>"type": "module"</code>, <code>NodeNext</code>), ES2022 target</td></tr>
<tr>
<td rowspan="2"><strong>⌨️ CLI</strong></td>
<td>commander</td><td>^12.1.0</td><td>9 subcommands, option parsing, boundary validation</td>
</tr>
<tr><td>node:fs <code>watch</code></td><td>built-in</td><td>Recursive watch with 300 ms debounce for <code>drift watch</code></td></tr>
<tr>
<td rowspan="2"><strong>🌐 HTTP</strong></td>
<td>Express</td><td>^4.21.1</td><td>API server, JSON body capped at 64 kb</td>
</tr>
<tr><td>dotenv</td><td>^16.4.5</td><td>Loads <code>.env</code> for connection string, port, token and limits</td></tr>
<tr>
<td rowspan="2"><strong>🗄️ Persistence</strong></td>
<td>PostgreSQL</td><td>16-alpine</td><td>Scan history and finding reconciliation (<code>docker-compose.yml</code>)</td>
</tr>
<tr><td>pg</td><td>^8.13.1</td><td>Pool, advisory locks, batched multi-row inserts</td></tr>
<tr>
<td rowspan="2"><strong>🔎 Parsing</strong></td>
<td>fast-glob</td><td>^3.3.2</td><td>Single traversal with <code>stats</code>, <code>dot</code>, symlinks not followed</td>
</tr>
<tr><td>yaml</td><td>^2.6.1</td><td>OpenAPI, AsyncAPI, compose, Kubernetes and CI/CD manifests</td></tr>
<tr>
<td rowspan="3"><strong>🧪 Quality</strong></td>
<td>Vitest</td><td>^5.0.1</td><td>32 suites under <code>test/**/*.test.ts</code></td>
</tr>
<tr><td>@vitest/coverage-v8</td><td>^5.0.1</td><td>V8 coverage with hard thresholds (88/88/76/86)</td></tr>
<tr><td>ESLint + typescript-eslint</td><td>^9.39.5 / ^8.65.0</td><td>Type-aware rules: <code>no-floating-promises</code>, <code>no-misused-promises</code></td></tr>
<tr>
<td rowspan="3"><strong>🔧 Build &amp; Ops</strong></td>
<td>tsx</td><td>^4.19.2</td><td>Runs TypeScript directly in development</td>
</tr>
<tr><td>Docker</td><td>node:24-alpine</td><td>Multi-stage build, non-root <code>node</code> user, HEALTHCHECK on <code>/health</code></td></tr>
<tr><td>GitHub Actions</td><td><code>.github/workflows/ci.yml</code></td><td>Typecheck, lint, migrations, coverage, build, audit, Docker job</td></tr>
</tbody>
</table>

---

</details>

## 🎨 Design Patterns Applied

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

| Pattern | Where | Rationale |
|---------|-------|-----------|
| 🧩 **Strategy as data** | `DRIFT_RULES` in `driftEngine.ts` | Every detection is a `DriftRule` with a `detect(ctx, emit)` function, so a new drift type is an array element, not an edit to a large function |
| 🗂️ **Table-driven parsing** | `LANGUAGES` in `multiLangRouteParser.ts` | Java/Go/Ruby/PHP/C#/Rust route syntax becomes regex + capture indexes instead of six near-identical functions |
| 🔌 **Dependency Inversion** | `TransactionalExecutor` in `queryExecutor.ts` | The repository never imports the pool; tests inject `fakeDatabase.ts` and exercise reconciliation without PostgreSQL |
| 🏛️ **Facade** | `runScan()` in `scanner.ts` | One call hides 15 parsers, cache handling, timeout wiring and comparison |
| 🎯 **Single filesystem port** | `ScanSource` in `scanSource.ts` | The only place that touches disk during a scan: one traversal, one read per file, one shared `LineIndex` |
| 📤 **Emitter / Callback** | `EmitFinding` in `driftEngine.ts` | Rules propose findings; the emitter centrally applies `disabledTypes` and the ignore list |
| 🔁 **Producer-Consumer w/ backpressure** | `ScanJobQueue` in `scanJobs.ts` | Bounded queue plus fixed concurrency; overflow refused with 503 and `Retry-After` |
| 🪣 **Token Bucket** | `RateLimiter` in `rateLimit.ts` | Absorbs bursts while capping sustained rate, LRU cap on tracked clients |
| 🧾 **Index / Lookup Table** | `IgnoreIndex` in `config.ts`, `LineIndex` in `lineIndex.ts` | Replaces linear scans with `Set` lookups and binary search |
| 🧱 **Versioned Migration** | `migrate.ts` + `db/migrations/*.sql` | `schema_migrations` control table, advisory lock, baseline detection |

---

</details>

## 📁 Project Structure

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

```
DiffDetector/
│
├── 📄 package.json                       # doc-drift-detector 1.0.0 · bin: drift · 12 scripts
├── 📄 tsconfig.json                      # ES2022 · NodeNext · strict · src → dist
├── 📄 vitest.config.ts                   # Test include + v8 coverage thresholds
├── 📄 eslint.config.js                   # Type-aware flat config
├── 📄 Dockerfile                         # Multi-stage build → node:24-alpine, USER node
├── 📄 docker-compose.yml                 # postgres:16-alpine with healthcheck + volume
├── 📄 .env.example                       # DATABASE_URL · PORT · ALLOWED_ROOTS · API_TOKEN
├── 📄 drift.config.example.json          # severityOverrides · renameDistance · disabledTypes
├── 📄 drift-ignore.example.json          # Suppression entries { type, subject, reason }
├── 📄 drift.workspace.example.json       # Monorepo list of { name, codeDir, docsDir }
│
├── 📂 .github/workflows/
│   └── 📄 ci.yml                         # verify job (Postgres service) + docker image job
│
├── 📂 scripts/
│   └── 📄 copy-sql.mjs                   # Copies migrations/*.sql into dist/ after tsc
│
├── 📂 docs/adr/                          # Documentation root used by the CI smoke scan
│
├── 📂 src/
│   ├── 📂 cli/
│   │   └── 📄 index.ts                   # ★ commander program · 9 subcommands
│   │
│   ├── 📂 api/
│   │   ├── 📄 server.ts                  # ★ Express app, guards, routes, graceful shutdown
│   │   ├── 📄 scanJobs.ts                # Bounded async scan queue with load shedding
│   │   ├── 📄 rateLimit.ts               # Token-bucket limiter with LRU client cap
│   │   ├── 📄 metrics.ts                 # RED histogram in Prometheus exposition format
│   │   └── 📄 logger.ts                  # JSON logs + AsyncLocalStorage request id
│   │
│   ├── 📂 core/
│   │   ├── 📄 types.ts                   # DriftType · DriftFinding · ScanReport · DriftConfig
│   │   ├── 📄 scanner.ts                 # runScan orchestration, AbortSignal, ScanTimeoutError
│   │   ├── 📄 scanSource.ts              # Filesystem inventory, read-once, cached collect()
│   │   ├── 📄 driftEngine.ts             # ★ 8 rules → 10 drift types · coverage score
│   │   ├── 📄 levenshtein.ts             # Full distance + bounded variant for renames
│   │   ├── 📄 lineIndex.ts               # Offset → line by binary search, context extraction
│   │   ├── 📄 parseCache.ts              # .drift-cache.json, atomic save, prune untouched
│   │   ├── 📄 config.ts                  # drift.config.json + drift-ignore.json + IgnoreIndex
│   │   ├── 📄 fileSystem.ts              # Shared ignore globs, path joining, safe text read
│   │   ├── 📄 scanRoots.ts               # ScanRootPolicy + ScanRootNotAllowedError
│   │   ├── 📄 exporters.ts               # text · json · markdown · html · csv · junit
│   │   ├── 📄 html.ts                    # escapeHtml / escapeXml for untrusted content
│   │   ├── 📄 dashboard.ts               # Static HTML dashboard with inline SVG trend chart
│   │   ├── 📄 scanDiff.ts                # added / removed / unchanged between two scans
│   │   ├── 📄 stubGenerator.ts           # Markdown stub for undocumented subjects
│   │   ├── 📄 hookGenerator.ts           # pre-commit shell script generator
│   │   └── 📄 workspace.ts               # drift.workspace.json loader (monorepos)
│   │
│   ├── 📂 parsers/                       # 15 modules, all funnelling into CodeFacts/DocFacts
│   │   ├── 📄 tsAstParser.ts             # TypeScript compiler API walk (js/jsx/ts/tsx)
│   │   ├── 📄 codeParser.ts              # Python routes/env + AST dispatch + normalizePath
│   │   ├── 📄 multiLangRouteParser.ts    # Java · Go · Ruby · PHP · C# · Rust route patterns
│   │   ├── 📄 docParser.ts               # Markdown endpoints/env vars + doc file listing
│   │   ├── 📄 openapiParser.ts           # OpenAPI / Swagger paths (yaml + json)
│   │   ├── 📄 postmanParser.ts           # *.postman_collection.json, nested folders
│   │   ├── 📄 asyncapiParser.ts          # AsyncAPI channels → documented queue topics
│   │   ├── 📄 jsdocParser.ts             # @route / @swagger tags embedded in source
│   │   ├── 📄 htmlDocParser.ts           # Confluence/Notion HTML exports, tag stripping
│   │   ├── 📄 envExampleParser.ts        # .env.example / .sample / .dist as documentation
│   │   ├── 📄 dockerInfraParser.ts       # Dockerfile ENV/ARG + compose service environment
│   │   ├── 📄 iacParser.ts               # Terraform variables · K8s env · CI/CD env
│   │   ├── 📄 extraResourceParser.ts     # GraphQL · gRPC · queues · CLI · WS · tables · roles
│   │   ├── 📄 mentionParser.ts           # Finds those subjects mentioned in Markdown
│   │   └── 📄 dependencyParser.ts        # package.json / requirements.txt vs doc versions
│   │
│   └── 📂 db/
│       ├── 📄 pool.ts                    # Lazy pg Pool, DATABASE_URL required, timeouts
│       ├── 📄 queryExecutor.ts           # QueryExecutor / TransactionalExecutor abstraction
│       ├── 📄 repository.ts              # ★ saveScan + reconciliation under advisory lock
│       ├── 📄 migrate.ts                 # Versioned migrations, baseline, idempotent
│       └── 📂 migrations/
│           ├── 📄 0001_schema_inicial.sql        # scans + findings + initial indexes
│           └── 📄 0002_constraints_e_indices.sql # CHECK constraints + composite indexes
│
├── 📂 test/                              # 32 *.test.ts suites · ~2 076 lines
│   ├── 📂 helpers/                       # fakeDatabase · fakeMigrationDatabase · scanSource
│   └── 📂 fixtures/                      # 10 mini repositories (multilang, iac, extras…)
│
├── 📄 README.md                          # 🇺🇸 English (primary)
├── 📄 README_PT.md                       # 🇧🇷 Português
└── 📄 README_ES.md                       # 🇪🇸 Español
```

---

</details>

## 📦 System Modules

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### ⌨️ CLI — Command Surface

`src/cli/index.ts` builds a `commander` program named `drift`. Options that reach SQL or the filesystem are validated at the boundary: `parsePositiveInteger` rejects anything outside 1..1000, and `parseReportFormat` restricts `--format` to the six known exporters.

| Command | Required options | What it does |
|---------|------------------|--------------|
| `scan` | `--code`, `--docs` | Runs a scan, emits the report, persists unless `--no-save`, exits 1 with `--fail-on-drift` |
| `watch` | `--code`, `--docs` | Re-runs on any change under either directory, debounced 300 ms |
| `scan-workspace` | `--workspace` | Iterates every `{ name, codeDir, docsDir }` in a workspace file |
| `stub` | `--code`, `--docs` | Prints a Markdown stub listing undocumented endpoints and env vars |
| `init-hook` | `--code`, `--docs` | Writes `.git/hooks/pre-commit` and chmods it 0755 |
| `diff` | `<scanIdA> <scanIdB>` | Compares two persisted scans: added / removed / unchanged |
| `dashboard` | — | Renders a standalone HTML dashboard of open findings per scan |
| `history` | — | Lists persisted scans with endpoint/env-var totals (`--limit`, default 20) |
| `latest` | — | Re-prints the most recent persisted scan in any format |

Shared options: `--format` (default `text`, one of six formats), `--out` (write to file, keep stdout clean), `--no-save` (skip persistence, no DB needed), `--fail-on-drift`, `--cache` (`.drift-cache.json`), `--no-extra-sources` (disable env/OpenAPI/Docker/IaC parsers), `--config`/`--ignore-file`.

> [!NOTE]
> Reports go to **stdout** and diagnostics to **stderr**, so `drift scan --format json > report.json` produces a clean file even while progress messages print.

---

### 🌐 HTTP API — Express Server

`src/api/server.ts` exposes the engine as a service. The app disables `x-powered-by`, sets four security headers by hand, and caps JSON bodies at 64 kb.

| Method | Route | Auth | Response |
|--------|-------|------|----------|
| `GET` | `/health` | open | `{ status, fila: { pendentes, executando } }` |
| `GET` | `/metrics` | token when configured | Prometheus text exposition |
| `POST` | `/scans` | token + scan limiter | `202` with `Location: /scans/jobs/:id` |
| `GET` | `/scans/jobs/:id` | token | Job status, full report when `concluido` |
| `GET` | `/scans` | token | Scan history, `?limit=` 1..200 (default 20) |
| `GET` | `/scans/latest` | token | Most recent scan plus its findings |
| `GET` | `/scans/:id` | token | One scan by id, `404` when absent |

Middleware chain: `correlationId` (echoes/generates `X-Request-Id`, propagates via `AsyncLocalStorage`) → `securityHeaders` (CSP `default-src 'none'`, nosniff, `DENY`, `no-referrer`) → `express.json` (64 kb) → `requireApiToken` (constant-time, skipped for `/health`) → general `rateLimit` (10 burst / 0.5 rps) → route-local scan `rateLimit` on `POST /scans` (3 burst / 0.1 rps).

Errors are RFC 7807 Problem Details (`application/problem+json`). `handleUnexpected` logs the real error and returns a generic `erro-interno`, so Postgres messages and host paths never reach a client.

---

### 📥 Job Queue & Observability

`src/api/scanJobs.ts` turns a scan into a job so the HTTP connection is not held open for the duration of a filesystem traversal.

| Concern | Default | Behaviour |
|---------|---------|-----------|
| Concurrent scans | 2 | `DEFAULT_CONCURRENCY` |
| Queued before refusal | 32 | `QueueFullError` → `503` + `Retry-After: 30` |
| Completed job retention | 30 minutes | Then deleted from memory |
| Job statuses | `pendente` → `executando` → `concluido` \| `falhou` | `drain()` waits for the queue during shutdown |
| Error exposure | Whitelist | Only `ScanTimeoutError`/`ScanRootNotAllowedError` messages reach clients |

Observability: `logger.ts` emits one JSON object per line, fields constrained by a closed `LogFields` interface, `requestId` attached via `AsyncLocalStorage`, level filtered by `LOG_LEVEL`. `metrics.ts` exposes `drift_http_request_duration_seconds` (11 buckets, 0.05s–120s, labels `method`/`route`/`status`), with unmatched routes collapsing to `desconhecida` to bound cardinality. `rateLimit.ts` runs a per-client token bucket with `X-RateLimit-*` headers and an LRU cap of 10 000 clients.

---

### 🧭 Scanner — Orchestrator

`src/core/scanner.ts` is the single entry point used by both CLI and API. It builds a `ScanSource` per directory (reused when `codeDir === docsDir`), runs base parsers in parallel, optionally runs thirteen extra-source parsers in parallel, and hands everything to `compareFacts`.

| Aspect | Behaviour |
|--------|-----------|
| Default timeout | `DEFAULT_SCAN_TIMEOUT_MS = 120_000`; `<= 0` disables it |
| Cancellation | `createScanSignal` merges the internal timeout with an optional external `AbortSignal` |
| Timeout error | `ScanTimeoutError` carries `timeoutMs`, safe to surface over HTTP |
| Extra sources | Toggled by `useExtraSources` (`--no-extra-sources`) |
| Cache | `ParseCache` created only when `useCache` is set |

---

### 📚 ScanSource & Parse Cache

`src/core/scanSource.ts` exists because fifteen parsers each globbing the same tree meant roughly seventeen traversals per scan, with files read repeatedly and a line index rebuilt each time.

| Capability | API | Notes |
|------------|-----|-------|
| Inventory | `ScanSource.create(rootDir, opts)` | One `fast-glob` pass, `dot: true`, symlinks not followed |
| Selection | `select` / `selectPaths` | Filter by extension, basename/path regex, predicate, excluded dirs |
| Reading | `read(entry)` | Memoized up to a 64 MB budget; unreadable files return `null` |
| Extraction | `collect(parserId, criteria, extract)` | Consults `ParseCache` per parser id, honours `AbortSignal` |
| Testing | `ScanSource.fromFiles([...])` | In-memory source used across the suite without touching disk |

Supporting modules: `fileSystem.ts` holds the single shared ignore-glob list (`node_modules`, `.git`, `dist`, `build`, `coverage`, `vendor`, `.terraform`); `lineIndex.ts` converts an offset to a line by binary search and returns a trimmed 200-character context; `parseCache.ts` stores `{ mtimeMs, size, facts }` per parser+path, saves atomically, and prunes untouched entries.

---

### 🧠 Drift Engine — Rule Set

`src/core/driftEngine.ts` builds a `DriftContext` of pre-grouped maps, then runs eight rules in significant order: `detectMethodMismatch` runs first because it fills `methodMismatchKeys`, which `detectRemovedEndpoints` consumes to avoid duplicate reports.

| Rule | Emits | Default severity |
|------|-------|------------------|
| `detectMethodMismatch` | `METODO_DIVERGENTE` | 🔴 alta |
| `detectRemovedEndpoints` | `ENDPOINT_REMOVIDO`, `ENDPOINT_POSSIVELMENTE_RENOMEADO` | 🔴 alta / 🟡 media |
| `detectUndocumentedEndpoints` | `ENDPOINT_NAO_DOCUMENTADO` | 🟡 media |
| `detectEnvVarDrift` | `ENV_VAR_REMOVIDA`, `ENV_VAR_NAO_DOCUMENTADA` | 🔴 alta / 🟢 baixa |
| `detectOrphanDocs` | `DOCUMENTACAO_ORFA` | 🟡 media |
| `detectUndocumentedResources` | `RECURSO_NAO_DOCUMENTADO` | 🟢 baixa |
| `detectDependencyMismatch` | `DEPENDENCIA_DIVERGENTE` | 🟡 media |
| `detectConflictingDocs` | `DOCUMENTACAO_DUPLICADA` | 🟡 media |

**Rename detection.** `findClosestPath` compares an orphaned documented path against code endpoints of the same method using `levenshteinWithin`, which short-circuits as soon as the length delta or row minimum exceeds the bound (default 3).

**Coverage score.** `calculateCoverageScore` returns the percentage of code endpoints plus env vars that are documented, counting only `ENDPOINT_NAO_DOCUMENTADO` and `ENV_VAR_NAO_DOCUMENTADA` as gaps. It is exported so `drift latest` can recompute it from persisted rows.

---

### ⚙️ Configuration & Ignore List

| File | Loader | Shape |
|------|--------|-------|
| `drift.config.json` | `loadConfig(path)` | `{ severityOverrides?, renameDetectionMaxDistance?, disabledTypes? }` |
| `drift-ignore.json` | `loadIgnoreList(path)` | `[{ type, subject, reason? }]` |
| `drift.workspace.json` | `loadWorkspace(path)` | `{ projects: [{ name, codeDir, docsDir }] }` |

A missing file is normal and yields the default; any other failure, including malformed JSON, is raised loudly, so a stray comma cannot silently discard suppression rules. `IgnoreIndex` joins type and subject with a `NUL` byte to keep the composite key unambiguous.

---

### 💻 Code & Doc Parsers

| Module | Inputs | Extracts |
|--------|--------|----------|
| `tsAstParser.ts` | `.js/.jsx/.ts/.tsx/.mjs/.cjs` | Route registrations on `app`/`router`/`api`/`server`/`fastify` receivers and `process.env` reads via the real TypeScript AST |
| `codeParser.ts` | Above plus `.py` | Dispatches to the AST parser for JS/TS; matches Python `@app.get(...)` decorators and `os.environ`/`os.getenv` |
| `multiLangRouteParser.ts` | `.java/.go/.rb/.php/.cs/.rs` | Spring, gin/mux, Rails, Laravel/Symfony, ASP.NET, actix/axum route patterns |
| `docParser.ts` | `.md/.mdx` | `METHOD /path` mentions and `UPPER_SNAKE` env-var references with line context; lists doc files for orphan detection |
| `openapiParser.ts` | `*openapi*`/`*swagger*` yaml/json | Every `paths.<path>.<method>` as a documented endpoint |
| `postmanParser.ts` | `*.postman_collection.json` | Requests from nested folder trees |
| `asyncapiParser.ts` | `asyncapi*.yaml/json` | Channel names as documented queue topics |
| `jsdocParser.ts` | `.js/.ts/.jsx/.tsx` | `@route` / `@swagger` tags in source |
| `htmlDocParser.ts` | `.html/.htm` | Strips scripts/styles/tags, decodes entities, reuses the Markdown extractor |
| `envExampleParser.ts` | `.env.example/.sample/.dist` | Declared variable names as documentation |

`normalizePath` is shared by every parser: it forces a leading slash, drops a trailing one, and rewrites `{id}`/`<id>` into `:id`, so `/users/{id}` and `/users/:id` compare equal. The Markdown env-var matcher carries a stopword set (`HTTP_GET`, `README_MD`, `TODO_LIST`...) to skip bare HTTP method names.

---

### 🐳 Infra & Extra Resource Parsers

`dockerInfraParser.ts` reads `ENV`/`ARG` from Dockerfiles and `services.<svc>.environment` from compose files. `iacParser.ts` reads Terraform `variable "x" {}` names, Kubernetes `env:` blocks plus ConfigMap/Secret keys, and CI/CD `env:` blocks. Everything above merges into the **code** side, so a variable declared only in a Dockerfile still counts as undocumented if no doc mentions it.

`extraResourceParser.ts` then models seven resource kinds generically, avoiding a dedicated `DriftType` per kind:

| `ExtraResourceKind` | Detected from |
|---------------------|---------------|
| `GRAPHQL_OPERATION` | `.graphql`/`.gql` `type Query {}` / `type Mutation {}` |
| `GRPC_METHOD` | `.proto` `service X { rpc Y(...) }` |
| `QUEUE_TOPICO` | `.send`/`.publish`/`.produce`/`.subscribe("topic")`, `topic:`/`queue:` literals |
| `CLI_COMANDO` | commander `.command()`, click, argparse, cobra `Use:` |
| `WEBSOCKET_EVENTO` | `socket.on`/`io.on`/`ws.on`/`channel.on` (built-ins excluded) |
| `TABELA_BANCO` | SQL `CREATE TABLE`, Prisma `model X {`, TypeORM `@Entity('x')` |
| `ROLE_PERMISSAO` | `@RequireRole`, `requireRole`, `@PreAuthorize`, `@role_required` |

`mentionParser.ts` pre-compiles one regex per subject and searches the docs for it. `dependencyParser.ts` reads real versions from `package.json`/`requirements*.txt` and only accepts doc versions with an explicit package marker (`name@1.2.3`), backed by a stopword list because a looser pattern once turned "porta 8080.1" into phantom drift.

---

### 🗄️ Persistence Layer

`pool.ts` lazily creates a `pg.Pool`; `DATABASE_URL` is required with no embedded default, 10s connect / 30s idle / 60s statement timeout, max 10 clients. `queryExecutor.ts` defines `QueryExecutor`/`TransactionalExecutor` plus a real `PoolExecutor` with BEGIN/COMMIT/ROLLBACK. `repository.ts` inserts the scan, reconciles against the previous scan's open findings, and batches finding inserts 500 rows at a time. `migrate.ts` loads `NNNN_snake_case.sql` files, rejects malformed names and duplicate versions, and records applied versions in `schema_migrations`.

**Reconciliation**: a `pg_advisory_xact_lock` is taken before reading the previous scan so two concurrent scans cannot both reconcile against stale state. Persisting findings keep their original `first_seen_scan_id`; disappeared findings flip to `resolvido` with `resolved_at = now()`.

**Migrations**: an advisory lock guards the run; a database with `scans` but no `schema_migrations` is baselined at `0001` without re-execution; each pending migration runs inside a transaction and is recorded immediately, making a second `npm run db:migrate` a no-op.

---

### 🖨️ Reporting & Exporters

| Format | Function | Notable detail |
|--------|----------|----------------|
| `text` | `exportText` | Human-readable summary with `doc:`/`code:` reference lines |
| `json` | `exportJson` | The full `ScanReport`, pretty-printed |
| `markdown` | `exportMarkdown` | Summary bullets plus a findings table, `\|` escaped |
| `html` | `exportHtml` | Self-contained page, `color-scheme: light dark`, severity-tinted rows |
| `csv` | `exportCsv` | Fields starting with `=+-@` get a `'` prefix to defeat formula injection |
| `junit` | `exportJunit` | One `<testcase>`+`<failure>` per finding, XML control chars stripped |

Adjacent generators: `dashboard.ts` renders a standalone page with an inline SVG trend of open findings; `stubGenerator.ts` produces Markdown TODO entries; `hookGenerator.ts` emits a `pre-commit` script running `npx drift scan ... --fail-on-drift`; `html.ts` centralizes `escapeHtml`/`escapeXml` since report content comes from third-party repositories.

---

### 🛡️ Scan Root Policy

`src/core/scanRoots.ts` is what makes `POST /scans` safe to expose at all, since the report returns the file, line and text of that line.

| Behaviour | Detail |
|-----------|--------|
| Configuration | `DRIFT_ALLOWED_ROOTS`, comma-separated plus the platform path-list separator (`;` on Windows, `:` on POSIX) |
| Default | The process working directory |
| Textual check | `assertAllowed` resolves an absolute path and requires it inside a root |
| Symlink check | `assertAllowedResolvingLinks` runs `realpath` on both sides |
| Failure | `ScanRootNotAllowedError` → HTTP `403` `diretorio-nao-permitido` |

---

</details>

## 💼 Business Rules

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### 🔍 Detection Rules

| # | Rule | Enforcement |
|---|------|-------------|
| BR-01 | A documented endpoint absent from the code is drift | `detectRemovedEndpoints` emits `ENDPOINT_REMOVIDO` |
| BR-02 | A similar path within the edit-distance bound is a probable rename | `findClosestPath` + `levenshteinWithin`, default bound 3 |
| BR-03 | A documented path present under a different verb is a method mismatch, not a removal | `detectMethodMismatch` runs first |
| BR-04 | An endpoint in code, absent from every doc source, is undocumented | `detectUndocumentedEndpoints` |
| BR-05 | An env var documented but never referenced in code/Docker/IaC is stale | `ENV_VAR_REMOVIDA` |
| BR-06 | An env var used anywhere and never documented is a gap | `ENV_VAR_NAO_DOCUMENTADA` |
| BR-07 | A Markdown file mentioning no recognizable subject is orphaned | `detectOrphanDocs`, only when `docFiles` supplied |
| BR-08 | An extra resource with no textual doc mention is undocumented | `detectUndocumentedResources`, grouped by `(kind, subject)` |
| BR-09 | A dependency version cited in docs differing from the manifest is drift | `detectDependencyMismatch` after version normalization |
| BR-10 | The same endpoint documented in 2+ files with 2+ distinct contexts is conflicting | `detectConflictingDocs` |

### ⚖️ Severity & Suppression

| # | Rule | Enforcement |
|---|------|-------------|
| BR-11 | Removals/method mismatches default to `alta`, undocumented items to `baixa` | `DEFAULT_SEVERITY` map |
| BR-12 | Findings are sorted by severity rank before being returned | `SEVERITY_RANK` sort |
| BR-13 | A type listed in `disabledTypes` is never emitted | Checked inside the `emit` closure |
| BR-14 | An exact `(type, subject)` pair in the ignore list is suppressed | `IgnoreIndex.has` |
| BR-15 | Config severity overrides win over defaults | `severityOverrides?.[type] ?? DEFAULT_SEVERITY[type]` |
| BR-16 | Invalid configuration fails loudly, never silently | `readOptionalJsonFile` distinguishes ENOENT from parse errors |

### 🗄️ Persistence & Service

| # | Rule | Enforcement |
|---|------|-------------|
| BR-17 | A finding present in the previous scan keeps its `first_seen_scan_id` | Lookup by `type` + `subject` |
| BR-18 | A previously open finding that disappears is marked `resolvido` | `resolveFindings` with `now()` |
| BR-19 | Reconciliation is serialized across concurrent scans | `pg_advisory_xact_lock(8142037)` |
| BR-20 | Migrations are applied at most once per version | `pg_advisory_xact_lock(8142038)` + `schema_migrations` |
| BR-21 | Persistence is optional; `--no-save` must never require a database | Guarded by `opts.save !== false` |
| BR-22 | A scan requested over HTTP must resolve inside an allowed root | `assertAllowedResolvingLinks` → `403` |
| BR-23 | Scans are accepted asynchronously and shed under overload | `202` + `Location`; `QueueFullError` → `503` |
| BR-24 | A scan may not run forever | `ScanTimeoutError` at 120 000 ms by default |

---

</details>

## ✅ Functional Requirements

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| **RF-01** | Extract HTTP endpoints from JS/TS via a real AST walk | 🔴 High | ✅ Implemented |
| **RF-02** | Extract endpoints from Java, Go, Ruby, PHP, C# and Rust | 🔴 High | ✅ Implemented |
| **RF-03** | Extract environment variables from application code (JS/TS, Python) | 🔴 High | ✅ Implemented |
| **RF-04** | Extract variables from Docker, Terraform, Kubernetes and CI/CD | 🟡 Medium | ✅ Implemented |
| **RF-05** | Parse Markdown documentation for endpoint/env-var references | 🔴 High | ✅ Implemented |
| **RF-06** | Parse OpenAPI/Swagger specs as a documentation source | 🔴 High | ✅ Implemented |
| **RF-07** | Parse Postman collections, AsyncAPI channels and JSDoc route tags | 🟡 Medium | ✅ Implemented |
| **RF-08** | Parse exported HTML documentation pages | 🟢 Low | ✅ Implemented |
| **RF-09** | Treat `.env.example` files as documentation | 🟡 Medium | ✅ Implemented |
| **RF-10** | Detect GraphQL, gRPC, queue, CLI, WS, table and role resources | 🟡 Medium | ✅ Implemented |
| **RF-11** | Report ten drift types with severity, subject and message | 🔴 High | ✅ Implemented |
| **RF-12** | Suggest probable renames using bounded edit distance | 🟡 Medium | ✅ Implemented |
| **RF-13** | Compute a documentation coverage percentage | 🟡 Medium | ✅ Implemented |
| **RF-14** | Export reports as text, JSON, Markdown, HTML, CSV and JUnit | 🔴 High | ✅ Implemented |
| **RF-15** | Persist scans and findings in PostgreSQL | 🔴 High | ✅ Implemented |
| **RF-16** | Reconcile findings across scans (first-seen, resolution) | 🔴 High | ✅ Implemented |
| **RF-17** | Apply versioned, idempotent database migrations | 🔴 High | ✅ Implemented |
| **RF-18** | Expose an HTTP API that accepts scans asynchronously | 🔴 High | ✅ Implemented |
| **RF-19** | Restrict API-initiated scans to configured root directories | 🔴 High | ✅ Implemented |
| **RF-20** | Rate-limit clients with separate general and scan budgets | 🟡 Medium | ✅ Implemented |
| **RF-21** | Expose Prometheus-format latency metrics per route | 🟡 Medium | ✅ Implemented |
| **RF-22** | Re-run scans automatically on filesystem changes | 🟢 Low | ✅ Implemented |
| **RF-23** | Scan multiple projects from a workspace file | 🟢 Low | ✅ Implemented |
| **RF-24** | Generate a Markdown stub and a git pre-commit hook | 🟢 Low | ✅ Implemented |
| **RF-25** | Render an HTML dashboard and diff two persisted scans | 🟢 Low | ✅ Implemented |
| **RF-26** | Exit non-zero on drift when `--fail-on-drift` is set | 🔴 High | ✅ Implemented |
| **RF-27** | Cache per-file parse results keyed by mtime and size | 🟢 Low | ✅ Implemented |

---

</details>

## ⚡ Non-Functional Requirements

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

| ID | Category | Requirement | Target |
|----|----------|-------------|--------|
| **RNF-01** | ⚡ Performance | Filesystem traversals per scanned directory | Exactly 1 (`ScanSource.create`) |
| **RNF-02** | ⚡ Performance | File reads per file per scan | At most 1, memoized within 64 MB |
| **RNF-03** | ⚡ Performance | Offset-to-line conversion cost | O(log n) via binary search |
| **RNF-04** | ⚡ Performance | Rename detection cost | Bounded by `maxDistance`, early exit |
| **RNF-05** | ⚡ Performance | Finding inserts per statement | Up to 500 rows |
| **RNF-06** | 🛡️ Resilience | Maximum scan duration | 120 000 ms, then `ScanTimeoutError` |
| **RNF-07** | 🛡️ Resilience | Unreadable or vanished files | Skipped, never abort the scan |
| **RNF-08** | 🛡️ Resilience | Concurrent scans in the API | 2 running, 32 queued, then `503` |
| **RNF-09** | 🛡️ Resilience | Shutdown behaviour | SIGTERM/SIGINT drain and close, 15s grace then force exit |
| **RNF-10** | 🔐 Security | Database credential source | `DATABASE_URL` only, no embedded default |
| **RNF-11** | 🔐 Security | Filesystem exposure over HTTP | Confined to `DRIFT_ALLOWED_ROOTS`, symlinks resolved |
| **RNF-12** | Security | API authentication | Bearer token compared in constant time; required for non-loopback binds |
| **RNF-13** | 🔐 Security | Container privileges | Runs as the non-root `node` user |
| **RNF-14** | 📊 Observability | Log format | One JSON line per event, closed field set |
| **RNF-15** | 📊 Observability | Metric cardinality | Route label is always a registered pattern |
| **RNF-16** | 🧪 Testability | Coverage gate | lines 88%, functions 88%, branches 76%, statements 86% |
| **RNF-17** | 🧱 Maintainability | Adding a drift type | One entry in `DRIFT_RULES` |
| **RNF-18** | 📦 Portability | Runtime requirement | Node.js >= 20, ESM only, Docker image for deployment |

---

</details>

## 🗄️ Data Model

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### Entity-Relationship Diagram

```mermaid
erDiagram
    SCANS ||--o{ FINDINGS : "produces"
    SCANS ||--o{ FINDINGS : "first observed in"
    SCAN_REPORT ||--o{ DRIFT_FINDING : "contains"
    SCAN_JOB ||--o| SCAN_REPORT : "yields"
    DRIFT_CONFIG ||--o{ DRIFT_FINDING : "reshapes"
    DRIFT_IGNORE ||--o{ DRIFT_FINDING : "suppresses"
    SCHEMA_MIGRATIONS ||--o{ SCANS : "versions the schema of"

    SCANS {
        bigserial id PK "auto-increment"
        timestamptz created_at "defaults to now()"
        text code_dir "root of the scanned code"
        text docs_dir "root of the scanned docs"
        int total_code_endpoints "endpoints found in code"
        int total_doc_endpoints "endpoint mentions in docs"
        int total_code_env_vars "env vars found in code"
        int total_doc_env_vars "env vars mentioned in docs"
    }

    FINDINGS {
        bigserial id PK "auto-increment"
        bigint scan_id FK "ON DELETE CASCADE"
        text type "one of 10 DriftType values"
        text severity "alta media baixa, CHECK constrained"
        text subject "endpoint key, var name or kind-subject"
        text message "human readable explanation"
        jsonb doc_refs "array of file line context"
        jsonb code_refs "array of file line"
        text status "aberto or resolvido, CHECK constrained"
        bigint first_seen_scan_id FK "scan where it first appeared"
        timestamptz resolved_at "null while open"
    }

    SCHEMA_MIGRATIONS {
        text version PK "NNNN prefix of the file name"
        text name "full migration file name"
        timestamptz applied_at "defaults to now()"
    }

    SCAN_REPORT {
        string createdAt "ISO 8601, in-memory shape"
        string codeDir "scanned code root"
        string docsDir "scanned docs root"
        number coverageScore "0 to 100 percent"
        array findings "DriftFinding list"
    }

    DRIFT_FINDING {
        string type "DriftType union"
        string severity "DriftSeverity union"
        string subject "stable identity key"
        string message "explanation"
        array docRefs "file line context"
        array codeRefs "file line"
    }

    SCAN_JOB {
        string id "randomUUID"
        string status "pendente executando concluido falhou"
        string createdAt "ISO 8601"
        string finishedAt "set on completion or failure"
        string error "safe message only"
    }

    DRIFT_CONFIG {
        object severityOverrides "DriftType to DriftSeverity"
        number renameDetectionMaxDistance "default 3"
        array disabledTypes "DriftType list"
    }

    DRIFT_IGNORE {
        string type "DriftType"
        string subject "exact match required"
        string reason "optional documentation"
    }
```

### Relational Schema (PostgreSQL)

| Object | Definition | Migration |
|--------|-----------|-----------|
| `scans` | 8 columns, `id BIGSERIAL PK`, `created_at TIMESTAMPTZ DEFAULT now()` | `0001` |
| `findings` | 11 columns, two FKs to `scans` `ON DELETE CASCADE`, JSONB reference arrays | `0001` |
| `idx_findings_subject` | `(subject, type)` | `0001` |
| `findings_status_valido` | `CHECK (status IN ('aberto','resolvido'))` | `0002` |
| `findings_severidade_valida` | `CHECK (severity IN ('alta','media','baixa'))` | `0002` |
| `idx_findings_scan_status` | `(scan_id, status)`, used by reconciliation | `0002` |
| `idx_findings_first_seen_scan` | `(first_seen_scan_id)` | `0002` |
| `schema_migrations` | `version TEXT PK`, `name`, `applied_at` | Created by `migrate.ts` |

### Configuration Keys

| Variable | Required | Default | Purpose |
|----------|----------|---------|---------|
| `DATABASE_URL` | for persisting commands | none, hard error | PostgreSQL connection string |
| `POSTGRES_PASSWORD` | required by Compose | none | Strong local Postgres password; use the same value in `DATABASE_URL` |
| `PORT` | no | `3000` | API listening port |
| `HOST` | no | `127.0.0.1` | Listen address; a non-loopback address requires `DRIFT_API_TOKEN` |
| `DRIFT_ALLOWED_ROOTS` | no | working directory | Comma-separated plus platform path-list separator (`;` on Windows, `:` on POSIX) |
| `DRIFT_API_TOKEN` | no | unset; loopback-only | Bearer token required for non-loopback binds; all routes except `/health` require it when set |
| `DRIFT_RATE_LIMIT_CAPACITY` | no | `10` | General limiter burst size |
| `DRIFT_RATE_LIMIT_REFILL_PER_SECOND` | no | `0.5` | General limiter sustained rate |
| `DRIFT_SCAN_RATE_LIMIT_CAPACITY` | no | `3` | `POST /scans` burst size |
| `DRIFT_SCAN_RATE_LIMIT_REFILL_PER_SECOND` | no | `0.1` | `POST /scans` sustained rate |
| `LOG_LEVEL` | no | `info` | `debug`, `info`, `warn` or `error` |

---

</details>

## 🔄 System Flows

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### CLI Scan Flow

```mermaid
sequenceDiagram
    autonumber
    participant U as 👤 Developer
    participant C as ⌨️ drift CLI
    participant S as 🧭 runScan
    participant F as 📚 ScanSource
    participant P as 🔎 15 Parsers
    participant E as 🧠 driftEngine
    participant D as 🐘 PostgreSQL

    U->>C: drift scan --code src --docs docs --format markdown
    C->>C: validate --format and --limit at the boundary
    C->>S: runScan({ codeDir, docsDir, useExtraSources, useCache })
    S->>S: createScanSignal(120000 ms + external signal)
    S->>F: ScanSource.create for code and docs
    F-->>S: file inventory with mtime and size
    par base parsers
        S->>P: parseCodeDirectory + parseMultiLangRoutes
    and doc parsers
        S->>P: parseDocsDirectory + listDocFiles
    end
    opt useExtraSources
        S->>P: 13 extra parsers in parallel
    end
    S->>E: compareFacts(codeFacts, docFacts, options)
    E->>E: run 8 rules, apply ignore list and disabled types
    E->>E: sort by severity, compute coverageScore
    E-->>C: ScanReport
    C-->>U: exportReport on stdout (or --out file)
    alt save enabled
        C->>D: migrate() then saveScan(report)
        D-->>C: scanId, newFindings, resolvedFindings
    end
    opt --fail-on-drift with findings
        C-->>U: process.exitCode = 1
    end
```

### Async API Scan Flow

```mermaid
sequenceDiagram
    autonumber
    participant CL as 🖥️ Client
    participant A as 🌐 Express app
    participant G as 🛡️ Guards
    participant Q as 📥 ScanJobQueue
    participant S as 🧭 runScan
    participant D as 🐘 PostgreSQL

    CL->>A: POST /scans { codeDir, docsDir }
    A->>A: correlationId sets and propagates X-Request-Id
    A->>G: requireApiToken (timingSafeEqual)
    G->>G: rateLimit general, then the scan bucket
    G->>G: assertAllowedResolvingLinks on both directories
    alt outside allowed roots
        G-->>CL: 403 diretorio-nao-permitido
    else queue full
        Q-->>CL: 503 fila-cheia + Retry-After 30
    else accepted
        Q-->>A: job { id, status: pendente }
        A-->>CL: 202 + Location /scans/jobs/:id
    end
    Q->>S: runScan when a slot frees up
    S-->>Q: ScanReport
    Q->>D: saveScan(report)
    D-->>Q: scanId + reconciliation deltas
    CL->>A: GET /scans/jobs/:id
    alt still running
        A-->>CL: 200 { status: executando } + Retry-After 2
    else finished
        A-->>CL: 200 { report, scanId, newFindings, resolvedFindings }
    else failed
        A-->>CL: 500 scan-falhou (safe message only)
    end
```

### Drift Rule Pipeline

```mermaid
flowchart TD
    START([compareFacts called]) --> CTX[Build DriftContext<br/>groupBy key, path, name]
    CTX --> R1[detectMethodMismatch<br/>fills methodMismatchKeys]
    R1 --> R2[detectRemovedEndpoints]
    R2 --> DEC{Similar path<br/>within distance 3?}
    DEC -- Yes --> REN[ENDPOINT_POSSIVELMENTE_RENOMEADO]
    DEC -- No --> REM[ENDPOINT_REMOVIDO]
    REN --> R3
    REM --> R3[detectUndocumentedEndpoints]
    R3 --> R4[detectEnvVarDrift] --> R5[detectOrphanDocs] --> R6[detectUndocumentedResources] --> R7[detectDependencyMismatch] --> R8[detectConflictingDocs]
    R8 --> EMIT{emit filter}
    EMIT -- in disabledTypes --> DROP[Discarded]
    EMIT -- IgnoreIndex hit --> DROP
    EMIT -- allowed --> PUSH[Apply severity override<br/>push DriftFinding]
    PUSH --> SORT[Sort by SEVERITY_RANK desc] --> COV[calculateCoverageScore] --> OUT([ScanReport])

    style START fill:#1565C0,color:#fff
    style OUT fill:#2E7D32,color:#fff
    style DROP fill:#BF360C,color:#fff
    style REM fill:#B71C1C,color:#fff
```

### Finding Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Detected: a rule emits a candidate
    Detected --> Suppressed: type in disabledTypes
    Detected --> Suppressed: (type, subject) in the ignore list
    Detected --> Reported: passes the emit filter
    Suppressed --> [*]
    Reported --> [*]: --no-save, report only
    Reported --> Aberto: saveScan sets status and first_seen_scan_id
    Aberto --> Aberto: still present next scan, first_seen preserved
    Aberto --> Resolvido: absent next scan, resolved_at = now()
    Resolvido --> Aberto: reappears later as a new row
```

---

</details>

## 🔐 Security

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### Implemented Controls

| Control | Implementation | Effect |
|---------|---------------|--------|
| 📁 **Path containment** | `ScanRootPolicy` with `DRIFT_ALLOWED_ROOTS`, default working directory | A client cannot point the scanner at `/etc` or `~/.ssh` |
| 🔗 **Symlink resolution** | `assertAllowedResolvingLinks` runs `realpath` on request and roots | A symlink planted inside an allowed root cannot escape it |
| 🔑 **Constant-time auth** | `timingSafeEqual` with a length check | Token comparison does not leak length or prefix through timing |
| 🚦 **Dual rate limiting** | A general bucket plus a stricter one on `POST /scans` | Expensive filesystem work cannot be triggered at request speed |
| 📥 **Load shedding** | `ScanJobQueue` with `maxQueued = 32` | Overload is refused explicitly instead of degrading every route |
| 🧱 **Security headers** | CSP `default-src 'none'`, nosniff, `DENY`, `no-referrer`, `x-powered-by` off | Minimal browser attack surface for a JSON/text API |
| 🙈 **Error redaction** | Problem Details with a generic `detail`; stack traces only in logs | Postgres messages and host paths never reach the client |
| 🔒 **Whitelisted exposure** | `EXPOSABLE_ERROR_NAMES` in the job queue | Only timeout and root-policy messages may be echoed back |
| 🧾 **Closed log schema** | The `LogFields` interface | Prevents PII/file content interpolation into aggregated logs |
| 🗝️ **No default credentials** | `requireConnectionString()` throws when `DATABASE_URL` is missing | The old hardcoded `postgres:postgres` default is gone |
| 🧼 **Output escaping** | `escapeHtml`/`escapeXml`, CSV formula neutralization, XML control stripping | Untrusted repository content cannot inject into reports |
| 👤 **Non-root container** | `USER node` in the runtime stage | Limits blast radius for a tool reading arbitrary directories |

### Known Security Limitations

> [!WARNING]
> This tool reads arbitrary source trees by design. The gaps below matter before exposing it beyond a trusted network.

| Limitation | Risk | Mitigation path |
|------------|------|-----------------|
| **Loopback-only without a token** | Local machine users can access scans and saved reports | Set a strong token for a non-loopback bind and terminate TLS at a trusted reverse proxy |
| 👥 **Single shared token** | No per-client identity, no rotation, no scopes | Move to per-client keys or an OIDC-validating proxy |
| 🌐 **Rate limiting keyed on `req.ip`** | Behind a proxy without `trust proxy`, clients share one bucket | Configure `trust proxy` and key on a validated forwarded address |
| 💾 **In-memory limiter and queue** | State is per-process; N replicas multiply effective limits | Back both with Redis or an external queue |
| 📄 **Report content is unfiltered** | A raw source line can carry a secret next to an env var | Redact known secret patterns before persisting contexts |
| 🗄️ **No row-level authorization** | Any authenticated caller reads every scan of every project | Add per-project ownership and filter history by it |
| 🔐 **No TLS in the application** | Tokens travel in clear without a reverse proxy | Terminate TLS at an ingress or put HTTPS in front |
| 🧪 **`.drift-cache.json` is unauthenticated** | A writable working directory lets an attacker plant fabricated facts | Treat the cache as untrusted, avoid `--cache` in shared environments |

---

</details>

## 🚀 Installation & Execution

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### Prerequisites

```bash
# Node.js 24 or newer (declared in package.json engines)
node --version

# PostgreSQL 16 — only needed for commands that persist
# Environment file
cp .env.example .env
# Set a strong POSTGRES_PASSWORD and use the same password in DATABASE_URL.
docker compose up -d postgres
docker compose ps
```

### Build

```bash
npm ci                  # exact locked dependency graph
npm run build            # compile to dist/ and copy .sql migrations
npm run typecheck        # type-check source and tests
npm run lint              # lint with type information
npm run lint:fix
npm run verify            # typecheck + lint + coverage + audit
```

### Execution

```bash
npm run db:migrate       # apply migrations (idempotent)

# Scan with no database at all
npm run scan -- --code ./src --docs ./docs --no-save --format markdown

# Persisted scan, JUnit output, non-zero exit on drift
npm run cli -- scan --code ./src --docs ./docs \
  --format junit --out drift-report.xml --fail-on-drift

npm run cli -- watch --code ./src --docs ./docs
npm run cli -- scan-workspace --workspace drift.workspace.json --fail-on-drift
npm run cli -- stub --code ./src --docs ./docs > docs/TODO-endpoints.md
npm run cli -- init-hook --code ./src --docs ./docs
npm run cli -- history --limit 10
npm run cli -- latest --format html > latest.html
npm run cli -- diff 12 13
npm run cli -- dashboard --out drift-dashboard.html --limit 50

npm run dev               # start the API in development (tsx)
node dist/api/server.js   # start the API compiled
```

```bash
curl -s localhost:3000/health

curl -s -i -X POST localhost:3000/scans \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer <DRIFT_API_TOKEN>' \
  -d '{"codeDir":"./src","docsDir":"./docs"}'

curl -s -H 'Authorization: Bearer <token>' localhost:3000/scans/jobs/<jobId>
curl -s -H 'Authorization: Bearer <token>' 'localhost:3000/scans?limit=5'
curl -s -H 'Authorization: Bearer <token>' localhost:3000/metrics
```

```bash
docker build -t doc-drift-detector .
docker run --rm -p 127.0.0.1:3000:3000 \
  -e DATABASE_URL="$DATABASE_URL" \
  -e DRIFT_ALLOWED_ROOTS=/workspace \
  -e DRIFT_API_TOKEN="${DRIFT_API_TOKEN:?Set a long random token}" \
  -e HOST=0.0.0.0 \
  -v "$PWD":/workspace:ro doc-drift-detector
```

### npm Scripts

| Script | Command | Purpose |
|--------|---------|---------|
| `build` | `tsc -p tsconfig.json && node scripts/copy-sql.mjs` | Emit `dist/` and copy migrations |
| `dev` | `tsx src/api/server.ts` | Run the API from source |
| `scan` / `cli` | `tsx src/cli/index.ts [scan]` | Run the CLI from source |
| `db:migrate` | `tsx src/db/migrate.ts` | Apply pending migrations |
| `test` / `test:watch` | `vitest run` / `vitest` | Run the suite once, or in watch mode |
| `test:coverage` | `vitest run --coverage` | Run with the coverage gate enforced |
| `typecheck` | `tsc -p tsconfig.test.json` | Type-check source and tests |
| `lint` / `lint:fix` | `eslint .` / `eslint . --fix` | Type-aware linting |
| `audit:ci` | `npm audit --audit-level=high` | Fail on high-severity advisories |
| `verify` | typecheck + lint + coverage + audit | The complete local gate |

### Build Configuration

| Setting | Value | Declared in |
|---------|-------|-------------|
| `target` / `module` | `ES2022` / `NodeNext` | `tsconfig.json` |
| `strict` | `true` | `tsconfig.json` |
| `rootDir` / `outDir` | `src` / `dist` | `tsconfig.json` |
| `type` | `module` (ESM) | `package.json` |
| `bin.drift` | `./dist/cli/index.js` | `package.json` |
| Coverage thresholds | lines 88, functions 88, branches 76, statements 86 | `vitest.config.ts` |
| Base image | `node:24-alpine`, two stages, `USER node` | `Dockerfile` |

---

</details>

## 🧪 Automated Tests

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### Test Architecture

```mermaid
flowchart TB
    subgraph UNIT["🔬 Pure Unit — no I/O"]
        U1["levenshtein · lineIndex\nconfig · exporters\nstubGenerator · dashboard"]
    end
    subgraph PARSER["🔎 Parser Suites — ScanSource.fromFiles"]
        P1["codeParser · tsAstParser\ndocParser · multiLangRouteParser\niacParser · extraResourceParser\ndependencyParser"]
    end
    subgraph ENGINE["🧠 Engine Suites"]
        E1["driftEngine\ndriftEngineAdvanced\ndriftEngineRegression\nduplicateDoc"]
    end
    subgraph INFRA["🗄️ Infrastructure Doubles"]
        I1["fakeDatabase · fakeMigrationDatabase\nreconciliation · repository · migrate"]
    end
    subgraph SERVICE["🌐 Service Suites"]
        S1["api · apiRateLimit · rateLimit\nscanJobs · scanRoots\nscanTimeout · observability"]
    end
    subgraph FIX["📁 Fixtures — 10 mini repositories"]
        F1["code · docs · deps · multilang\niac · extras · docsources"]
    end

    FIX --> PARSER --> ENGINE
    UNIT --> ENGINE
    I1 --> ENGINE --> SERVICE

    style UNIT fill:#1e3a5f,color:#fff
    style PARSER fill:#3a2a1a,color:#fff
    style ENGINE fill:#1a3a1a,color:#fff
    style INFRA fill:#2a1a3a,color:#fff
    style SERVICE fill:#3a1a1a,color:#fff
    style FIX fill:#1e3a5f,color:#fff
```

### Test Suites

| Suite | Focus |
|-------|-------|
| `driftEngine` · `driftEngineAdvanced` · `driftEngineRegression` | Core comparison, extra resources/dependencies, 8 pinned regressions |
| `duplicateDoc` | `DOCUMENTACAO_DUPLICADA` requires 2+ files and 2+ distinct contexts |
| `codeParser` · `tsAstParser` · `multiLangRouteParser` | Regex and AST extraction across nine languages |
| `docParser` · `docSources` · `extraSources` | Markdown, OpenAPI, Postman, AsyncAPI, HTML, `.env.example`, Docker |
| `iacParser` · `extraResourceParser` | Terraform, Kubernetes, CI/CD and the seven extra resource kinds |
| `dependencyParser` | Manifest vs documented versions, false-positive stopwords |
| `config` · `configLoading` | Ignore index, severity overrides, loud failure on bad JSON |
| `levenshtein` · `lineIndex` | Distance bounds and offset-to-line correctness |
| `parseCache` · `sourceHygiene` | Hit/miss accounting, pruning, atomic save, single-read guarantee |
| `scanTimeout` | `ScanTimeoutError`, external abort, timer disposal |
| `exporters` · `dashboard` · `stubGenerator` | All six formats, CSV injection, XML control chars, escaping |
| `repository` · `reconciliation` | First-seen preservation, resolution, batching |
| `migrate` | Ordering, idempotency, baseline, malformed names, duplicate versions |
| `api` | Routes, auth, Problem Details, validation, 404 |
| `apiRateLimit` · `rateLimit` · `scanJobs` | Bucket refill, `Retry-After`, LRU cap, queue concurrency |
| `scanRoots` · `observability` | Containment/symlink escape; log discipline, request id, RED histogram |

### Running the Tests

```bash
npm test                                     # full suite
npm run test:watch                           # watch mode
npm run test:coverage                        # with the coverage gate enforced
npx vitest run test/driftEngine.test.ts      # a single suite

# Reports: terminal summary, coverage/lcov.info,
# and browsable HTML at coverage/lcov-report/index.html
```

### Manual Acceptance Checklist

| # | Scenario | Expected result |
|---|----------|-----------------|
| 1 | `scan --no-save` with no `DATABASE_URL` set | Report prints normally, no connection attempted |
| 2 | Remove a documented endpoint from the code | `ENDPOINT_REMOVIDO` with severity `alta` |
| 3 | Rename `/users/:id` to `/user/:id` in code only | `ENDPOINT_POSSIVELMENTE_RENOMEADO` with the distance in the message |
| 4 | Document `POST /orders` while code exposes `GET /orders` | `METODO_DIVERGENTE`, no duplicate `ENDPOINT_REMOVIDO` |
| 5 | Add `process.env.NEW_FLAG` with no doc mention | `ENV_VAR_NAO_DOCUMENTADA` with severity `baixa` |
| 6 | Add that same variable to `.env.example` | The finding disappears on the next scan |
| 7 | Put the finding's `(type, subject)` into `drift-ignore.json` | It is suppressed without changing any code |
| 8 | Introduce a syntax error into `drift.config.json` | The scan fails loudly, naming the file |
| 9 | Run `scan --fail-on-drift` with drift present | Process exits 1 |
| 10 | `POST /scans` pointing outside `DRIFT_ALLOWED_ROOTS` | `403 diretorio-nao-permitido` |
| 11 | `POST /scans` with no bearer token when one is configured | `401 nao-autenticado` |
| 12 | Exceed the scan burst allowance | `429 limite-excedido` with `Retry-After` |
| 13 | Run `db:migrate` twice in a row | The second run applies nothing |
| 14 | Send SIGTERM while a scan job is running | Queue drains, pool closes, process exits cleanly |

---

</details>

## 📊 Metrics & Monitoring

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

### Codebase Metrics

| Metric | Value |
|--------|-------|
| TypeScript source files (`src/`) | 42 |
| Total lines under `src/` | ~4 860 (including 2 SQL migrations) |
| Largest modules | `driftEngine.ts` 448 · `server.ts` 417 · `cli/index.ts` 369 · `repository.ts` 280 |
| Module split | 17 core · 15 parsers · 5 api · 4 db + 2 migrations · 1 cli |
| Drift types / detection rules | 10 / 8 |
| CLI subcommands / report formats | 9 / 6 |
| HTTP routes | 7 plus a catch-all 404 |
| Extra resource kinds | 7 |
| Languages with route extraction | 9 (JS, TS, Python, Java, Go, Ruby, PHP, C#, Rust) |
| Test files / lines / fixtures | 32 suites + 3 helpers / ~2 076 lines / 10 fixture trees |
| Dependencies | 7 runtime · 9 development |

### Runtime Signals

| Signal | Source | Where to observe |
|--------|--------|------------------|
| Request served | `requisição atendida` | stdout JSON with `requestId`, `route`, `status`, `durationMs` |
| Scan enqueued / completed / failed | `job.enfileirado` / `job.concluido` / `job.falhou` | stdout/stderr JSON |
| Auth refused | `auth.recusada` | stderr JSON, no credential material logged |
| Rate limit hit | `ratelimit.excedido` | stderr JSON plus a `429` response |
| Directory denied | `scan.diretorio_negado` | stderr JSON plus a `403` response |
| Queue depth | `GET /health` | `{ fila: { pendentes, executando } }` |
| Latency distribution | `GET /metrics` | `drift_http_request_duration_seconds` histogram |
| Migrations applied | `db.migrado` | Startup log with the applied count |
| Unauthenticated start | `api.sem_autenticacao` | Warning when `DRIFT_API_TOKEN` is unset |
| Shutdown progress | `api.encerrando` / `api.encerrada` | Or `api.encerramento_forcado` after the 15s grace |

### Diagnostic Commands

```bash
LOG_LEVEL=debug npm run dev
curl -s -H 'Authorization: Bearer <token>' localhost:3000/metrics | grep drift_http
watch -n 2 'curl -s localhost:3000/health'

psql "$DATABASE_URL" -c "SELECT id, created_at, total_code_endpoints, total_doc_endpoints FROM scans ORDER BY id DESC LIMIT 10;"
psql "$DATABASE_URL" -c "SELECT severity, count(*) FROM findings WHERE scan_id = (SELECT max(id) FROM scans) AND status = 'aberto' GROUP BY severity;"
psql "$DATABASE_URL" -c "SELECT * FROM schema_migrations ORDER BY version;"

npm run cli -- dashboard --out drift-dashboard.html --limit 100
```

### Status & Exit Codes

| Code | Where | Meaning |
|------|-------|---------|
| `0` | CLI | Command completed; no drift, or drift without `--fail-on-drift` |
| `1` | CLI | Drift with `--fail-on-drift`, unknown scan id in `diff`, or an unhandled error |
| `200` / `202` | API | Successful read / scan accepted, poll the `Location` header |
| `400` | API | `requisicao-invalida` or `parametro-invalido` |
| `401` | API | `nao-autenticado`, missing or invalid bearer token |
| `403` | API | `diretorio-nao-permitido`, outside `DRIFT_ALLOWED_ROOTS` |
| `404` | API | `scan-nao-encontrado`, `job-nao-encontrado` or `rota-nao-encontrada` |
| `429` | API | `limite-excedido`, token bucket exhausted, see `Retry-After` |
| `500` / `503` | API | `erro-interno`/`scan-falhou` · `fila-cheia`, retry after 30s |

---

</details>

## ⚠️ Known Limitations

<details>
<summary>▶️ <strong>Click to expand / collapse this section</strong></summary>

> [!IMPORTANT]
> Detection is **static and heuristic**. The tool sees literal routes, literal variable names and literal mentions; anything assembled at runtime is invisible to it, and a finding is a prompt for human review rather than a verdict.

| Category | Issue | Status |
|----------|-------|--------|
| 🧩 **Dynamic routes** | Paths built from variables (`app.get(BASE + '/users')`) are not extracted, only literals are | ➕ Intentional |
| 🔤 **Regex-based languages** | Only JS/TS get a real AST; six others rely on regex and can miss unconventional formatting | ⚠️ Open |
| 🌍 **Portuguese domain vocabulary** | `DriftType`, severities and job statuses are Portuguese identifiers, as are CLI/API messages | ➕ Intentional |
| 📚 **Env-var heuristics in Markdown** | Any `UPPER_SNAKE_CASE` token reads as an env-var mention, minus a small stopword list | ⚠️ Open |
| 🔗 **Mention matching is textual** | An extra resource counts as documented if its subject appears anywhere in any Markdown file | ⚠️ Open |
| 🧾 **Orphan detection scope** | Only `.md`/`.mdx` are considered; HTML and OpenAPI files are never flagged orphaned | ⚠️ Open |
| 🗄️ **Empty `docs/` tree** | `docs/adr/` ships with no records, so the CI smoke scan runs against an empty doc root | ⚠️ Open |
| 🧵 **Single-process state** | The rate limiter, job queue and job results all live in process memory | ⚠️ Open |
| 🧪 **CLI excluded from coverage** | `src/cli/**` is excluded in `vitest.config.ts` | ⚠️ Open |
| 🐘 **Postgres-specific SQL** | Advisory locks, `JSONB`, `FILTER (WHERE ...)` tie the repository to PostgreSQL | ➕ Intentional |
| 📉 **Narrow coverage score** | Only undocumented endpoints/env vars reduce the score; the other eight drift types do not | ➕ Intentional |

> [!TIP]
> The single highest-value improvement is extending the real-AST approach beyond JavaScript and TypeScript. Every remaining language runs on regex, concentrating both false negatives and false positives there. A tree-sitter grammar per language would reuse `ScanSource` and `DriftContext` untouched, since every parser already funnels into the same `CodeFacts`.

</details>

---

<div align="center">

---

### 🔍 DiffDetector

*Documentation that lies is worse than no documentation at all*

[![TypeScript](https://img.shields.io/badge/Written%20in-TypeScript%205.6-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node](https://img.shields.io/badge/Runs%20on-Node%2020%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Postgres](https://img.shields.io/badge/History-PostgreSQL%2016-4169E1?style=flat-square&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Rules](https://img.shields.io/badge/Detection-8%20rules%20·%2010%20types-E11D48?style=flat-square)]()
[![License](https://img.shields.io/badge/License-MIT-8B5CF6?style=flat-square)](https://opensource.org/licenses/MIT)

<br/>

```
"Code and documentation drift apart the moment nobody measures the distance.
 This measures it, on every commit, with a file and a line number."
```

</div>
