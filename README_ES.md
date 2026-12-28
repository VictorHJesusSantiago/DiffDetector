<div align="center">

**🌐 Choose Language / Selecione o Idioma / Elija el Idioma**

[![🇺🇸 English](https://img.shields.io/badge/🇺🇸%20English-README.md-005CA5?style=for-the-badge)](README.md)&nbsp;&nbsp;&nbsp;[![🇧🇷 Português](https://img.shields.io/badge/🇧🇷%20Português-README__PT.md-009C3B?style=for-the-badge)](README_PT.md)&nbsp;&nbsp;&nbsp;[![🇪🇸 Español](https://img.shields.io/badge/🇪🇸%20Español-Actual-C60B1E?style=for-the-badge)](README_ES.md)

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
        Detector de Desviación de Documentación — CLI + API HTTP + PostgreSQL
```

---

[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A5%2020-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.21-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Vitest](https://img.shields.io/badge/Vitest-5.0.1-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)
[![Docker](https://img.shields.io/badge/Docker-multi--stage-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![License](https://img.shields.io/badge/Licencia-MIT-8B5CF6?style=for-the-badge)](https://opensource.org/licenses/MIT)

<br/>

> **Un detector de desviación entre lo que su documentación afirma y lo que el sistema realmente es.**
> Analiza código, especificaciones e infraestructura, los compara con READMEs, runbooks y wikis, y reporta cada divergencia con archivo, línea y contexto.

<br/>

![Drift Types](https://img.shields.io/badge/Tipos%20de%20Desviación-10-E11D48?style=flat-square)
![Parsers](https://img.shields.io/badge/Parsers-15-0EA5E9?style=flat-square)
![CLI Commands](https://img.shields.io/badge/Comandos%20CLI-9-F59E0B?style=flat-square)
![Report Formats](https://img.shields.io/badge/Formatos%20de%20Reporte-6-10B981?style=flat-square)
![Test Files](https://img.shields.io/badge/Archivos%20de%20Prueba-32-8B5CF6?style=flat-square)
![Coverage Gate](https://img.shields.io/badge/Piso%20de%20Cobertura-88%25%20líneas-22C55E?style=flat-square)

</div>

---

## 📑 Tabla de Contenidos

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

<table>
<tr>
<td valign="top" width="50%">

**🏗️ Sistema**
- [Visión General](#-visión-general)
- [Arquitectura del Sistema](#-arquitectura-del-sistema)
- [Stack Tecnológico](#-stack-tecnológico)
- [Patrones de Diseño](#-patrones-de-diseño-aplicados)
- [Estructura del Proyecto](#-estructura-del-proyecto)

**📦 Módulos**
- [CLI — Superficie de Comandos](#-cli--superficie-de-comandos)
- [API HTTP — Servidor Express](#-api-http--servidor-express)
- [Cola de Jobs & Observabilidad](#-cola-de-jobs--observabilidad)
- [Scanner — Orquestador](#-scanner--orquestador)
- [ScanSource & Caché de Parse](#-scansource--caché-de-parse)
- [Motor de Desviación — Conjunto de Reglas](#-motor-de-desviación--conjunto-de-reglas)
- [Configuración & Lista de Ignorados](#-configuración--lista-de-ignorados)
- [Parsers de Código & Documentación](#-parsers-de-código--documentación)
- [Parsers de Infra & Recursos Extra](#-parsers-de-infra--recursos-extra)
- [Capa de Persistencia](#-capa-de-persistencia)
- [Reportes & Exportadores](#-reportes--exportadores)
- [Política de Raíz de Escaneo](#-política-de-raíz-de-escaneo)

</td>
<td valign="top" width="50%">

**💼 Negocio**
- [Reglas de Negocio](#-reglas-de-negocio)
- [Requisitos Funcionales](#-requisitos-funcionales)
- [Requisitos No Funcionales](#-requisitos-no-funcionales)

**📐 Diseño**
- [Modelo de Datos](#-modelo-de-datos)
- [Flujos del Sistema](#-flujos-del-sistema)

**🔐 Seguridad y Operaciones**
- [Seguridad](#-seguridad)
- [Instalación & Ejecución](#-instalación--ejecución)
- [Pruebas Automatizadas](#-pruebas-automatizadas)
- [Métricas & Monitoreo](#-métricas--monitoreo)
- [Limitaciones Conocidas](#-limitaciones-conocidas)

</td>
</tr>
</table>

---

</details>

## 🌟 Visión General

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

**DiffDetector** (nombre del paquete `doc-drift-detector`) es una herramienta en TypeScript que responde mecánicamente a una pregunta: ¿la documentación todavía describe el sistema que realmente existe? Recorre un directorio de código y un directorio de documentación, extrae hechos verificables de ambos lados y reporta cada lugar donde los dos discrepan, con un archivo, un número de línea y el texto de esa línea.

Los hechos del lado del código provienen de un recorrido AST real de TypeScript (`tsAstParser.ts`), extracción de rutas por regex para seis lenguajes adicionales (`multiLangRouteParser.ts`), manifiestos de Docker/Terraform/Kubernetes/CI, esquemas GraphQL, definiciones `.proto`, migraciones SQL, modelos Prisma y manifiestos de dependencias. Los hechos del lado de la documentación provienen de Markdown, OpenAPI/Swagger, colecciones Postman, canales AsyncAPI, tags `@route` de JSDoc, páginas HTML exportadas y archivos `.env.example`, tratados como documentación porque todo su propósito es declarar lo que un servicio espera.

La comparación vive en un pipeline de reglas (`driftEngine.ts`) que emite diez tipos distintos de desviación, cada uno con una severidad, un sujeto y referencias dobles `archivo:línea`. Los resultados se imprimen en seis formatos, se persisten en PostgreSQL con un paso de reconciliación que rastrea marcas de tiempo de primera observación y resolución, y también son accesibles mediante una API HTTP asíncrona con una cola de jobs acotada, logs estructurados, métricas Prometheus y un limitador de tasa de token bucket.

### 🎯 Objetivos del Sistema

| Objetivo | Descripción |
|-----------|-------------|
| 🔍 **Extracción de hechos** | Analizar endpoints, variables de entorno, operaciones GraphQL, métodos gRPC, tópicos de cola, comandos CLI, eventos WS, tablas de BD y roles desde archivos fuente reales |
| 📄 **Análisis de documentación** | Leer Markdown, OpenAPI, Postman, AsyncAPI, tags JSDoc, exportaciones HTML y `.env.example` como fuentes de documentación |
| ⚖️ **Comparación determinista** | Ejecutar 8 reglas independientes que producen 10 tipos de desviación, cada uno con severidad y referencias dobles `archivo:línea` |
| 🧭 **Detección de renombrado** | La distancia de Levenshtein acotada sugiere que un endpoint "eliminado" probablemente solo fue renombrado |
| 🗄️ **Rastreo histórico** | Persistir cada escaneo en PostgreSQL y reconciliar hallazgos para que `first_seen_scan_id` / `resolved_at` tengan sentido |
| 🚦 **Aplicación en CI** | `--fail-on-drift` convierte una brecha de documentación en un código de salida distinto de cero; el exportador JUnit alimenta cualquier reporte de CI |
| 🌐 **Modo servicio** | API Express con cola de jobs asíncrona, semántica 202 + `Location`, health, métricas y apagado ordenado |
| 🔐 **Contención por defecto** | Un escaneo iniciado por HTTP solo puede leer directorios dentro de `DRIFT_ALLOWED_ROOTS`, con symlinks resueltos |
| ⚡ **Velocidad repetible** | Un recorrido del sistema de archivos por escaneo, una lectura por archivo, un índice de líneas compartido, caché de parse opcional en disco |
| 🧪 **Comportamiento verificado** | 32 suites de Vitest bajo un piso de cobertura obligatorio, ejecutadas contra un servicio PostgreSQL real en CI |

---

</details>

## 🏗️ Arquitectura del Sistema

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### Diagrama de Módulos

```mermaid
flowchart TB
    subgraph ENTRY["🚪  PUNTOS DE ENTRADA"]
        direction LR
        CLI["⌨️ src/cli/index.ts\nprograma commander\nscan · watch · stub · diff\nhistory · latest · dashboard\ninit-hook · scan-workspace"]
        API["🌐 src/api/server.ts\napp Express 4\nPOST /scans → 202\nGET /scans/jobs/:id\nGET /health · /metrics"]
    end

    subgraph GUARD["🛡️  GUARDIAS DE SOLICITUD"]
        direction LR
        AUTH["🔑 requireApiToken\ntimingSafeEqual"]
        RL["🚦 RateLimiter\ntoken bucket"]
        ROOTS["📁 ScanRootPolicy\ncontención vía realpath"]
        QUEUE["📥 ScanJobQueue\nconcurrencia 2\nmaxQueued 32"]
    end

    subgraph CORE["⚙️  NÚCLEO DE ESCANEO"]
        direction TB
        SCANNER["🧭 scanner.ts\nrunScan()\nAbortSignal + timeout"]
        SOURCE["📚 ScanSource\ninventario fast-glob\nlectura única + memoización"]
        CACHE["💾 ParseCache\n.drift-cache.json"]
        ENGINE["🧠 driftEngine.ts\n8 reglas → 10 tipos de desviación"]
    end

    subgraph PARSE["🔎  CAPA DE PARSERS  (15 módulos)"]
        direction LR
        PCODE["💻 Código\ntsAstParser · codeParser\nmultiLangRouteParser"]
        PDOC["📄 Docs\ndocParser · openapiParser\npostmanParser · asyncapiParser\njsdocParser · htmlDocParser"]
        PINFRA["🐳 Infra\ndockerInfraParser\niacParser"]
        PEXTRA["🧩 Extra\nextraResourceParser\nmentionParser · dependencyParser"]
    end

    subgraph OUT["📤  SALIDA"]
        direction LR
        EXP["🖨️ exporters.ts\ntext · json · markdown\nhtml · csv · junit"]
        DASH["📊 dashboard.ts\ntendencia SVG estática"]
        STUB["✍️ stubGenerator.ts"]
    end

    subgraph DB["🗄️  PERSISTENCIA"]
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

### Capas de Arquitectura

```mermaid
flowchart LR
    subgraph L1["🚪 Interfaz"]
        A1["CLI (commander)"]
        A2["API HTTP (Express)"]
    end
    subgraph L2["🧠 Dominio"]
        B1["driftEngine\n8 reglas · 10 tipos"]
        B2["scanner\norquestación"]
    end
    subgraph L3["🔎 Extracción"]
        C1["15 parsers"]
        C2["ScanSource\nParseCache"]
    end
    subgraph L4["🗄️ Infraestructura"]
        D1["PostgreSQL\nrepository + migrate"]
        D2["Sistema de archivos\nfast-glob"]
    end

    L1 --> L2 --> L3 --> L4

    style L1 fill:#1565C0,color:#fff
    style L2 fill:#2E7D32,color:#fff
    style L3 fill:#6A1B9A,color:#fff
    style L4 fill:#BF360C,color:#fff
```

---

</details>

## 🛠️ Stack Tecnológico

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

<table>
<thead>
<tr><th>Capa</th><th>Tecnología</th><th>Versión</th><th>Propósito</th></tr>
</thead>
<tbody>
<tr>
<td rowspan="2"><strong>🧠 Lenguaje &amp; Runtime</strong></td>
<td>TypeScript</td><td>^5.6.3</td>
<td>Todo el código fuente en modo <code>strict</code></td>
</tr>
<tr><td>Node.js</td><td>&gt;= 20</td><td>ESM nativo (<code>"type": "module"</code>, <code>NodeNext</code>), target ES2022</td></tr>
<tr>
<td rowspan="2"><strong>⌨️ CLI</strong></td>
<td>commander</td><td>^12.1.0</td><td>9 subcomandos, parseo de opciones, validación en la frontera</td>
</tr>
<tr><td>node:fs <code>watch</code></td><td>nativo</td><td>Watch recursivo con debounce de 300 ms para <code>drift watch</code></td></tr>
<tr>
<td rowspan="2"><strong>🌐 HTTP</strong></td>
<td>Express</td><td>^4.21.1</td><td>Servidor de la API, cuerpo JSON limitado a 64 kb</td>
</tr>
<tr><td>dotenv</td><td>^16.4.5</td><td>Carga el <code>.env</code> para la cadena de conexión, puerto, token y límites</td></tr>
<tr>
<td rowspan="2"><strong>🗄️ Persistencia</strong></td>
<td>PostgreSQL</td><td>16-alpine</td><td>Historial de escaneos y reconciliación de hallazgos (<code>docker-compose.yml</code>)</td>
</tr>
<tr><td>pg</td><td>^8.13.1</td><td>Pool, locks consultivos, inserciones en lote multi-fila</td></tr>
<tr>
<td rowspan="2"><strong>🔎 Parsing</strong></td>
<td>fast-glob</td><td>^3.3.2</td><td>Recorrido único con <code>stats</code>, <code>dot</code>, symlinks no seguidos</td>
</tr>
<tr><td>yaml</td><td>^2.6.1</td><td>OpenAPI, AsyncAPI, compose, Kubernetes y manifiestos de CI/CD</td></tr>
<tr>
<td rowspan="3"><strong>🧪 Calidad</strong></td>
<td>Vitest</td><td>^5.0.1</td><td>32 suites bajo <code>test/**/*.test.ts</code></td>
</tr>
<tr><td>@vitest/coverage-v8</td><td>^5.0.1</td><td>Cobertura V8 con umbrales estrictos (88/88/76/86)</td></tr>
<tr><td>ESLint + typescript-eslint</td><td>^9.39.5 / ^8.65.0</td><td>Reglas conscientes de tipo: <code>no-floating-promises</code>, <code>no-misused-promises</code></td></tr>
<tr>
<td rowspan="3"><strong>🔧 Build &amp; Operaciones</strong></td>
<td>tsx</td><td>^4.19.2</td><td>Ejecuta TypeScript directamente en desarrollo</td>
</tr>
<tr><td>Docker</td><td>node:24-alpine</td><td>Build multi-etapa, usuario no root <code>node</code>, HEALTHCHECK en <code>/health</code></td></tr>
<tr><td>GitHub Actions</td><td><code>.github/workflows/ci.yml</code></td><td>Typecheck, lint, migraciones, cobertura, build, auditoría, job Docker</td></tr>
</tbody>
</table>

---

</details>

## 🎨 Patrones de Diseño Aplicados

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

| Patrón | Dónde | Justificación |
|---------|-------|-----------|
| 🧩 **Strategy como dato** | `DRIFT_RULES` en `driftEngine.ts` | Cada detección es un `DriftRule` con una función `detect(ctx, emit)`, así que un nuevo tipo de desviación es un elemento de array, no una edición en una función grande |
| 🗂️ **Parsing dirigido por tabla** | `LANGUAGES` en `multiLangRouteParser.ts` | La sintaxis de rutas de Java/Go/Ruby/PHP/C#/Rust se convierte en regex + índices de captura en vez de seis funciones casi idénticas |
| 🔌 **Inversión de Dependencias** | `TransactionalExecutor` en `queryExecutor.ts` | El repositorio nunca importa el pool; las pruebas inyectan `fakeDatabase.ts` y ejercitan la reconciliación sin PostgreSQL |
| 🏛️ **Facade** | `runScan()` en `scanner.ts` | Una sola llamada oculta 15 parsers, manejo de caché, conexión de timeout y comparación |
| 🎯 **Puerto único de sistema de archivos** | `ScanSource` en `scanSource.ts` | El único lugar que toca el disco durante un escaneo: un recorrido, una lectura por archivo, un `LineIndex` compartido |
| 📤 **Emitter / Callback** | `EmitFinding` en `driftEngine.ts` | Las reglas proponen hallazgos; el emisor aplica centralmente `disabledTypes` y la lista de ignorados |
| 🔁 **Productor-Consumidor con backpressure** | `ScanJobQueue` en `scanJobs.ts` | Cola acotada más concurrencia fija; el desbordamiento se rechaza con 503 y `Retry-After` |
| 🪣 **Token Bucket** | `RateLimiter` en `rateLimit.ts` | Absorbe ráfagas mientras limita la tasa sostenida, con un tope LRU sobre los clientes rastreados |
| 🧾 **Índice / Tabla de Búsqueda** | `IgnoreIndex` en `config.ts`, `LineIndex` en `lineIndex.ts` | Reemplaza recorridos lineales con búsquedas en `Set` y búsqueda binaria |
| 🧱 **Migración Versionada** | `migrate.ts` + `db/migrations/*.sql` | Tabla de control `schema_migrations`, lock consultivo, detección de línea base |

---

</details>

## 📁 Estructura del Proyecto

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

```
DiffDetector/
│
├── 📄 package.json                       # doc-drift-detector 1.0.0 · bin: drift · 12 scripts
├── 📄 tsconfig.json                      # ES2022 · NodeNext · strict · src → dist
├── 📄 vitest.config.ts                   # Includes de pruebas + umbrales de cobertura v8
├── 📄 eslint.config.js                   # Config flat consciente de tipos
├── 📄 Dockerfile                         # Build multi-etapa → node:24-alpine, USER node
├── 📄 docker-compose.yml                 # postgres:16-alpine con healthcheck + volumen
├── 📄 .env.example                       # DATABASE_URL · PORT · ALLOWED_ROOTS · API_TOKEN
├── 📄 drift.config.example.json          # severityOverrides · renameDistance · disabledTypes
├── 📄 drift-ignore.example.json          # Entradas de supresión { type, subject, reason }
├── 📄 drift.workspace.example.json       # Lista de monorepo de { name, codeDir, docsDir }
│
├── 📂 .github/workflows/
│   └── 📄 ci.yml                         # job verify (servicio Postgres) + job de imagen docker
│
├── 📂 scripts/
│   └── 📄 copy-sql.mjs                   # Copia migrations/*.sql a dist/ después de tsc
│
├── 📂 docs/adr/                          # Raíz de documentación usada por el escaneo de smoke test del CI
│
├── 📂 src/
│   ├── 📂 cli/
│   │   └── 📄 index.ts                   # ★ programa commander · 9 subcomandos
│   │
│   ├── 📂 api/
│   │   ├── 📄 server.ts                  # ★ app Express, guardias, rutas, apagado ordenado
│   │   ├── 📄 scanJobs.ts                # Cola asíncrona de escaneos acotada con load shedding
│   │   ├── 📄 rateLimit.ts               # Limitador token-bucket con tope LRU de clientes
│   │   ├── 📄 metrics.ts                 # Histograma RED en formato de exposición Prometheus
│   │   └── 📄 logger.ts                  # Logs JSON + id de solicitud vía AsyncLocalStorage
│   │
│   ├── 📂 core/
│   │   ├── 📄 types.ts                   # DriftType · DriftFinding · ScanReport · DriftConfig
│   │   ├── 📄 scanner.ts                 # Orquestación runScan, AbortSignal, ScanTimeoutError
│   │   ├── 📄 scanSource.ts              # Inventario de sistema de archivos, lectura única, collect() en caché
│   │   ├── 📄 driftEngine.ts             # ★ 8 reglas → 10 tipos de desviación · puntaje de cobertura
│   │   ├── 📄 levenshtein.ts             # Distancia completa + variante acotada para renombrados
│   │   ├── 📄 lineIndex.ts               # Offset → línea vía búsqueda binaria, extracción de contexto
│   │   ├── 📄 parseCache.ts              # .drift-cache.json, guardado atómico, poda de entradas intocadas
│   │   ├── 📄 config.ts                  # drift.config.json + drift-ignore.json + IgnoreIndex
│   │   ├── 📄 fileSystem.ts              # Globs de ignore compartidos, unión de rutas, lectura segura de texto
│   │   ├── 📄 scanRoots.ts               # ScanRootPolicy + ScanRootNotAllowedError
│   │   ├── 📄 exporters.ts               # text · json · markdown · html · csv · junit
│   │   ├── 📄 html.ts                    # escapeHtml / escapeXml para contenido no confiable
│   │   ├── 📄 dashboard.ts               # Dashboard HTML estático con gráfico de tendencia SVG embebido
│   │   ├── 📄 scanDiff.ts                # added / removed / unchanged entre dos escaneos
│   │   ├── 📄 stubGenerator.ts           # Stub Markdown para sujetos no documentados
│   │   ├── 📄 hookGenerator.ts           # Generador de script shell pre-commit
│   │   └── 📄 workspace.ts               # Cargador de drift.workspace.json (monorepos)
│   │
│   ├── 📂 parsers/                       # 15 módulos, todos convergiendo en CodeFacts/DocFacts
│   │   ├── 📄 tsAstParser.ts             # Recorrido de la API del compilador TypeScript (js/jsx/ts/tsx)
│   │   ├── 📄 codeParser.ts              # Rutas/env de Python + despacho AST + normalizePath
│   │   ├── 📄 multiLangRouteParser.ts    # Patrones de ruta Java · Go · Ruby · PHP · C# · Rust
│   │   ├── 📄 docParser.ts               # Menciones `METHOD /path` + referencias de env var UPPER_SNAKE con contexto
│   │   ├── 📄 openapiParser.ts           # OpenAPI / Swagger paths (yaml + json)
│   │   ├── 📄 postmanParser.ts           # *.postman_collection.json, carpetas anidadas
│   │   ├── 📄 asyncapiParser.ts          # Canales AsyncAPI → tópicos de cola documentados
│   │   ├── 📄 jsdocParser.ts             # Tags @route / @swagger en el código fuente
│   │   ├── 📄 htmlDocParser.ts           # Exportaciones HTML de Confluence/Notion, eliminación de tags
│   │   ├── 📄 envExampleParser.ts        # .env.example / .sample / .dist como documentación
│   │   ├── 📄 dockerInfraParser.ts       # ENV/ARG del Dockerfile + environment de servicios del compose
│   │   ├── 📄 iacParser.ts               # Variables Terraform · env de K8s · env de CI/CD
│   │   ├── 📄 extraResourceParser.ts     # GraphQL · gRPC · colas · CLI · WS · tablas · roles
│   │   ├── 📄 mentionParser.ts           # Encuentra esos sujetos mencionados en Markdown
│   │   └── 📄 dependencyParser.ts        # package.json / requirements.txt vs versiones en la doc
│   │
│   └── 📂 db/
│       ├── 📄 pool.ts                    # Pool pg perezoso, DATABASE_URL obligatorio, timeouts
│       ├── 📄 queryExecutor.ts           # Abstracción QueryExecutor / TransactionalExecutor
│       ├── 📄 repository.ts              # ★ saveScan + reconciliación bajo lock consultivo
│       ├── 📄 migrate.ts                 # Migraciones versionadas, línea base, idempotente
│       └── 📂 migrations/
│           ├── 📄 0001_schema_inicial.sql        # scans + findings + índices iniciales
│           └── 📄 0002_constraints_e_indices.sql # CHECK constraints + índices compuestos
│
├── 📂 test/                              # 32 suites *.test.ts · ~2 076 líneas
│   ├── 📂 helpers/                       # fakeDatabase · fakeMigrationDatabase · scanSource
│   └── 📂 fixtures/                      # 10 mini repositorios (multilang, iac, extras…)
│
├── 📄 README.md                          # 🇺🇸 Inglés (primario)
├── 📄 README_PT.md                       # 🇧🇷 Português
└── 📄 README_ES.md                       # 🇪🇸 Español
```

---

</details>

## 📦 Módulos del Sistema

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### ⌨️ CLI — Superficie de Comandos

`src/cli/index.ts` construye un programa `commander` llamado `drift`. Las opciones que llegan al SQL o al sistema de archivos se validan en la frontera: `parsePositiveInteger` rechaza cualquier valor fuera de 1..1000, y `parseReportFormat` restringe `--format` a los seis exportadores conocidos.

| Comando | Opciones requeridas | Qué hace |
|---------|------------------|--------------|
| `scan` | `--code`, `--docs` | Ejecuta un escaneo, emite el reporte, persiste salvo `--no-save`, sale con 1 usando `--fail-on-drift` |
| `watch` | `--code`, `--docs` | Reejecuta ante cualquier cambio bajo cualquiera de los directorios, con debounce de 300 ms |
| `scan-workspace` | `--workspace` | Itera cada `{ name, codeDir, docsDir }` en un archivo de workspace |
| `stub` | `--code`, `--docs` | Imprime un stub Markdown listando endpoints y variables de entorno no documentados |
| `init-hook` | `--code`, `--docs` | Escribe `.git/hooks/pre-commit` y le aplica chmod 0755 |
| `diff` | `<scanIdA> <scanIdB>` | Compara dos escaneos persistidos: added / removed / unchanged |
| `dashboard` | — | Renderiza un dashboard HTML independiente de los hallazgos abiertos por escaneo |
| `history` | — | Lista escaneos persistidos con totales de endpoint/env var (`--limit`, por defecto 20) |
| `latest` | — | Reimprime el escaneo persistido más reciente en cualquier formato |

Opciones compartidas: `--format` (por defecto `text`, uno de los seis formatos), `--out` (escribe a archivo, mantiene limpio el stdout), `--no-save` (omite la persistencia, sin necesidad de BD), `--fail-on-drift`, `--cache` (`.drift-cache.json`), `--no-extra-sources` (desactiva los parsers de env/OpenAPI/Docker/IaC), `--config`/`--ignore-file`.

> [!NOTE]
> Los reportes van a **stdout** y los diagnósticos a **stderr**, así que `drift scan --format json > report.json` produce un archivo limpio incluso mientras se imprimen mensajes de progreso.

---

### 🌐 API HTTP — Servidor Express

`src/api/server.ts` expone el motor como un servicio. La app desactiva `x-powered-by`, define cuatro encabezados de seguridad manualmente y limita los cuerpos JSON a 64 kb.

| Método | Ruta | Auth | Respuesta |
|--------|-------|------|----------|
| `GET` | `/health` | abierta | `{ status, fila: { pendentes, executando } }` |
| `GET` | `/metrics` | token cuando está configurado | Exposición en texto Prometheus |
| `POST` | `/scans` | token + limitador de escaneo | `202` con `Location: /scans/jobs/:id` |
| `GET` | `/scans/jobs/:id` | token | Estado del job, reporte completo cuando `concluido` |
| `GET` | `/scans` | token | Historial de escaneos, `?limit=` 1..200 (por defecto 20) |
| `GET` | `/scans/latest` | token | Escaneo más reciente más sus hallazgos |
| `GET` | `/scans/:id` | token | Un escaneo por id, `404` cuando está ausente |

Cadena de middlewares: `correlationId` (ecoa/genera `X-Request-Id`, propaga vía `AsyncLocalStorage`) → `securityHeaders` (CSP `default-src 'none'`, nosniff, `DENY`, `no-referrer`) → `express.json` (64 kb) → `requireApiToken` (tiempo constante, omitido para `/health`) → `rateLimit` general (10 de ráfaga / 0.5 rps) → `rateLimit` local de escaneo en `POST /scans` (3 de ráfaga / 0.1 rps).

Los errores son Problem Details RFC 7807 (`application/problem+json`). `handleUnexpected` registra el error real y devuelve un `erro-interno` genérico, así que los mensajes de Postgres y las rutas del host nunca llegan a un cliente.

---

### 📥 Cola de Jobs & Observabilidad

`src/api/scanJobs.ts` convierte un escaneo en un job para que la conexión HTTP no se mantenga abierta durante todo el recorrido del sistema de archivos.

| Aspecto | Por defecto | Comportamiento |
|---------|---------|-----------|
| Escaneos concurrentes | 2 | `DEFAULT_CONCURRENCY` |
| En cola antes de rechazo | 32 | `QueueFullError` → `503` + `Retry-After: 30` |
| Retención de job completado | 30 minutos | Luego eliminado de memoria |
| Estados de job | `pendente` → `executando` → `concluido` \| `falhou` | `drain()` espera la cola durante el apagado |
| Exposición de error | Lista blanca | Solo los mensajes de `ScanTimeoutError`/`ScanRootNotAllowedError` llegan a los clientes |

Observabilidad: `logger.ts` emite un objeto JSON por línea, campos restringidos por una interfaz cerrada `LogFields`, `requestId` adjunto vía `AsyncLocalStorage`, nivel filtrado por `LOG_LEVEL`. `metrics.ts` expone `drift_http_request_duration_seconds` (11 buckets, 0.05s–120s, etiquetas `method`/`route`/`status`), con rutas no coincidentes colapsando a `desconhecida` para acotar la cardinalidad. `rateLimit.ts` ejecuta un token bucket por cliente con encabezados `X-RateLimit-*` y un tope LRU de 10 000 clientes.

---

### 🧭 Scanner — Orquestador

`src/core/scanner.ts` es el único punto de entrada usado tanto por el CLI como por la API. Construye un `ScanSource` por directorio (reutilizado cuando `codeDir === docsDir`), ejecuta los parsers base en paralelo, opcionalmente ejecuta trece parsers de fuentes extra en paralelo, y entrega todo a `compareFacts`.

| Aspecto | Comportamiento |
|--------|-----------|
| Timeout por defecto | `DEFAULT_SCAN_TIMEOUT_MS = 120_000`; `<= 0` lo desactiva |
| Cancelación | `createScanSignal` combina el timeout interno con un `AbortSignal` externo opcional |
| Error de timeout | `ScanTimeoutError` lleva `timeoutMs`, seguro de exponer vía HTTP |
| Fuentes extra | Alternadas por `useExtraSources` (`--no-extra-sources`) |
| Caché | `ParseCache` creado solo cuando `useCache` está definido |

---

### 📚 ScanSource & Caché de Parse

`src/core/scanSource.ts` existe porque quince parsers, cada uno haciendo glob sobre el mismo árbol, significaban aproximadamente diecisiete recorridos por escaneo, con archivos leídos repetidamente y un índice de líneas reconstruido cada vez.

| Capacidad | API | Notas |
|------------|-----|-------|
| Inventario | `ScanSource.create(rootDir, opts)` | Un solo paso `fast-glob`, `dot: true`, symlinks no seguidos |
| Selección | `select` / `selectPaths` | Filtro por extensión, regex de basename/ruta, predicado, directorios excluidos |
| Lectura | `read(entry)` | Memoizada hasta un presupuesto de 64 MB; los archivos ilegibles retornan `null` |
| Extracción | `collect(parserId, criteria, extract)` | Consulta `ParseCache` por id de parser, respeta `AbortSignal` |
| Pruebas | `ScanSource.fromFiles([...])` | Fuente en memoria usada en toda la suite sin tocar el disco |

Módulos de soporte: `fileSystem.ts` mantiene la única lista compartida de globs de ignore (`node_modules`, `.git`, `dist`, `build`, `coverage`, `vendor`, `.terraform`); `lineIndex.ts` convierte un offset en línea vía búsqueda binaria y devuelve un contexto recortado de 200 caracteres; `parseCache.ts` almacena `{ mtimeMs, size, facts }` por parser+ruta, guarda atómicamente y poda entradas intocadas.

---

### 🧠 Motor de Desviación — Conjunto de Reglas

`src/core/driftEngine.ts` construye un `DriftContext` de mapas pre-agrupados, luego ejecuta ocho reglas en un orden significativo: `detectMethodMismatch` corre primero porque llena `methodMismatchKeys`, que `detectRemovedEndpoints` consume para evitar reportes duplicados.

| Regla | Emite | Severidad por defecto |
|------|-------|------------------|
| `detectMethodMismatch` | `METODO_DIVERGENTE` | 🔴 alta |
| `detectRemovedEndpoints` | `ENDPOINT_REMOVIDO`, `ENDPOINT_POSSIVELMENTE_RENOMEADO` | 🔴 alta / 🟡 media |
| `detectUndocumentedEndpoints` | `ENDPOINT_NAO_DOCUMENTADO` | 🟡 media |
| `detectEnvVarDrift` | `ENV_VAR_REMOVIDA`, `ENV_VAR_NAO_DOCUMENTADA` | 🔴 alta / 🟢 baixa |
| `detectOrphanDocs` | `DOCUMENTACAO_ORFA` | 🟡 media |
| `detectUndocumentedResources` | `RECURSO_NAO_DOCUMENTADO` | 🟢 baixa |
| `detectDependencyMismatch` | `DEPENDENCIA_DIVERGENTE` | 🟡 media |
| `detectConflictingDocs` | `DOCUMENTACAO_DUPLICADA` | 🟡 media |

**Detección de renombrado.** `findClosestPath` compara una ruta documentada huérfana contra endpoints de código del mismo método usando `levenshteinWithin`, que corta tan pronto el delta de longitud o el mínimo de fila excede el límite (por defecto 3).

**Puntaje de cobertura.** `calculateCoverageScore` devuelve el porcentaje de endpoints de código más variables de entorno que están documentados, contando solo `ENDPOINT_NAO_DOCUMENTADO` y `ENV_VAR_NAO_DOCUMENTADA` como brechas. Se exporta para que `drift latest` pueda recalcularlo a partir de filas persistidas.

---

### ⚙️ Configuración & Lista de Ignorados

| Archivo | Cargador | Forma |
|------|--------|-------|
| `drift.config.json` | `loadConfig(path)` | `{ severityOverrides?, renameDetectionMaxDistance?, disabledTypes? }` |
| `drift-ignore.json` | `loadIgnoreList(path)` | `[{ type, subject, reason? }]` |
| `drift.workspace.json` | `loadWorkspace(path)` | `{ projects: [{ name, codeDir, docsDir }] }` |

Un archivo ausente es normal y produce el valor por defecto; cualquier otra falla, incluido un JSON malformado, se levanta de forma explícita, así que una coma perdida no puede descartar silenciosamente reglas de supresión. `IgnoreIndex` une tipo y sujeto con un byte `NUL` para mantener inequívoca la clave compuesta.

---

### 💻 Parsers de Código & Documentación

| Módulo | Entradas | Extrae |
|--------|--------|----------|
| `tsAstParser.ts` | `.js/.jsx/.ts/.tsx/.mjs/.cjs` | Registros de ruta en receptores `app`/`router`/`api`/`server`/`fastify` y lecturas de `process.env` vía el AST real de TypeScript |
| `codeParser.ts` | Lo anterior más `.py` | Despacha al parser AST para JS/TS; coincide con decoradores Python `@app.get(...)` y `os.environ`/`os.getenv` |
| `multiLangRouteParser.ts` | `.java/.go/.rb/.php/.cs/.rs` | Patrones de ruta de Spring, gin/mux, Rails, Laravel/Symfony, ASP.NET, actix/axum |
| `docParser.ts` | `.md/.mdx` | Menciones `METHOD /path` y referencias de env var `UPPER_SNAKE` con contexto de línea; lista archivos de doc para detección de huérfanos |
| `openapiParser.ts` | yaml/json `*openapi*`/`*swagger*` | Cada `paths.<path>.<method>` como un endpoint documentado |
| `postmanParser.ts` | `*.postman_collection.json` | Solicitudes de árboles de carpetas anidadas |
| `asyncapiParser.ts` | `asyncapi*.yaml/json` | Nombres de canal como tópicos de cola documentados |
| `jsdocParser.ts` | `.js/.ts/.jsx/.tsx` | Tags `@route` / `@swagger` en el código fuente |
| `htmlDocParser.ts` | `.html/.htm` | Elimina scripts/estilos/tags, decodifica entidades, reutiliza el extractor de Markdown |
| `envExampleParser.ts` | `.env.example/.sample/.dist` | Nombres de variables declaradas como documentación |

`normalizePath` es compartido por todos los parsers: fuerza una barra inicial, elimina una final, y reescribe `{id}`/`<id>` a `:id`, así `/users/{id}` y `/users/:id` se comparan como iguales. El comparador de env var en Markdown lleva un conjunto de stopwords (`HTTP_GET`, `README_MD`, `TODO_LIST`...) para saltar nombres de métodos HTTP puros.

---

### 🐳 Parsers de Infra & Recursos Extra

`dockerInfraParser.ts` lee `ENV`/`ARG` de Dockerfiles y `services.<svc>.environment` de archivos compose. `iacParser.ts` lee nombres `variable "x" {}` de Terraform, bloques `env:` de Kubernetes más claves de ConfigMap/Secret, y bloques `env:` de CI/CD. Todo lo anterior se fusiona en el lado del **código**, así que una variable declarada solo en un Dockerfile aún cuenta como no documentada si ninguna doc la menciona.

`extraResourceParser.ts` luego modela siete tipos de recurso genéricamente, evitando un `DriftType` dedicado por tipo:

| `ExtraResourceKind` | Detectado a partir de |
|---------------------|---------------|
| `GRAPHQL_OPERATION` | `.graphql`/`.gql` `type Query {}` / `type Mutation {}` |
| `GRPC_METHOD` | `.proto` `service X { rpc Y(...) }` |
| `QUEUE_TOPICO` | `.send`/`.publish`/`.produce`/`.subscribe("topic")`, literales `topic:`/`queue:` |
| `CLI_COMANDO` | `.command()` de commander, click, argparse, `Use:` de cobra |
| `WEBSOCKET_EVENTO` | `socket.on`/`io.on`/`ws.on`/`channel.on` (built-ins excluidos) |
| `TABELA_BANCO` | `CREATE TABLE` de SQL, `model X {` de Prisma, `@Entity('x')` de TypeORM |
| `ROLE_PERMISSAO` | `@RequireRole`, `requireRole`, `@PreAuthorize`, `@role_required` |

`mentionParser.ts` precompila una regex por sujeto y la busca en las docs. `dependencyParser.ts` lee versiones reales de `package.json`/`requirements*.txt` y solo acepta versiones de doc con un marcador de paquete explícito (`nombre@1.2.3`), respaldado por una lista de stopwords porque un patrón más laxo alguna vez convirtió "puerto 8080.1" en desviación fantasma.

---

### 🗄️ Capa de Persistencia

`pool.ts` crea perezosamente un `pg.Pool`; `DATABASE_URL` es obligatorio sin valor por defecto embebido, timeout de 10s de conexión / 30s de inactividad / 60s de statement, máximo 10 clientes. `queryExecutor.ts` define `QueryExecutor`/`TransactionalExecutor` más un `PoolExecutor` real con BEGIN/COMMIT/ROLLBACK. `repository.ts` inserta el escaneo, reconcilia contra los hallazgos abiertos del escaneo anterior, e inserta hallazgos en lotes de 500 filas a la vez. `migrate.ts` carga archivos `NNNN_snake_case.sql`, rechaza nombres malformados y versiones duplicadas, y registra las versiones aplicadas en `schema_migrations`.

**Reconciliación**: se toma un `pg_advisory_xact_lock` antes de leer el escaneo anterior, así dos escaneos concurrentes no pueden ambos reconciliar contra un estado obsoleto. Los hallazgos persistentes mantienen su `first_seen_scan_id` original; los hallazgos desaparecidos cambian a `resolvido` con `resolved_at = now()`.

**Migraciones**: un lock consultivo protege la ejecución; una base de datos con `scans` pero sin `schema_migrations` recibe línea base en `0001` sin reejecución; cada migración pendiente corre dentro de una transacción y se registra inmediatamente, haciendo que un segundo `npm run db:migrate` sea una operación nula.

---

### 🖨️ Reportes & Exportadores

| Formato | Función | Detalle notable |
|--------|----------|----------------|
| `text` | `exportText` | Resumen legible por humanos con líneas de referencia `doc:`/`code:` |
| `json` | `exportJson` | El `ScanReport` completo, impreso con formato |
| `markdown` | `exportMarkdown` | Viñetas de resumen más una tabla de hallazgos, `\|` escapado |
| `html` | `exportHtml` | Página autocontenida, `color-scheme: light dark`, filas teñidas por severidad |
| `csv` | `exportCsv` | Los campos que comienzan con `=+-@` reciben un prefijo `'` para neutralizar la inyección de fórmulas |
| `junit` | `exportJunit` | Un `<testcase>`+`<failure>` por hallazgo, caracteres de control XML eliminados |

Generadores adyacentes: `dashboard.ts` renderiza una página independiente con una tendencia SVG embebida de hallazgos abiertos; `stubGenerator.ts` produce entradas TODO en Markdown; `hookGenerator.ts` emite un script `pre-commit` que ejecuta `npx drift scan ... --fail-on-drift`; `html.ts` centraliza `escapeHtml`/`escapeXml` ya que el contenido del reporte proviene de repositorios de terceros.

---

### 🛡️ Política de Raíz de Escaneo

`src/core/scanRoots.ts` es lo que hace que `POST /scans` sea seguro de exponer, ya que el reporte devuelve el archivo, la línea y el texto de esa línea.

| Comportamiento | Detalle |
|-----------|--------|
| Configuración | `DRIFT_ALLOWED_ROOTS`, separadas por comas y el separador de rutas de la plataforma (`;` en Windows, `:` en POSIX) |
| Por defecto | El directorio de trabajo del proceso |
| Verificación textual | `assertAllowed` resuelve una ruta absoluta y exige que esté dentro de una raíz |
| Verificación de symlink | `assertAllowedResolvingLinks` ejecuta `realpath` en ambos lados |
| Falla | `ScanRootNotAllowedError` → HTTP `403` `diretorio-nao-permitido` |

---

</details>

## 💼 Reglas de Negocio

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### 🔍 Reglas de Detección

| # | Regla | Cumplimiento |
|---|------|-------------|
| RN-01 | Un endpoint documentado ausente en el código es desviación | `detectRemovedEndpoints` emite `ENDPOINT_REMOVIDO` |
| RN-02 | Una ruta similar dentro del límite de distancia de edición es un probable renombrado | `findClosestPath` + `levenshteinWithin`, límite por defecto 3 |
| RN-03 | Una ruta documentada presente bajo un verbo diferente es un error de método, no una eliminación | `detectMethodMismatch` corre primero |
| RN-04 | Un endpoint en el código, ausente de toda fuente de doc, no está documentado | `detectUndocumentedEndpoints` |
| RN-05 | Una env var documentada pero nunca referenciada en código/Docker/IaC está obsoleta | `ENV_VAR_REMOVIDA` |
| RN-06 | Una env var usada en cualquier lugar y nunca documentada es una brecha | `ENV_VAR_NAO_DOCUMENTADA` |
| RN-07 | Un archivo Markdown que no menciona ningún sujeto reconocible está huérfano | `detectOrphanDocs`, solo cuando se provee `docFiles` |
| RN-08 | Un recurso extra sin ninguna mención textual de doc no está documentado | `detectUndocumentedResources`, agrupado por `(kind, subject)` |
| RN-09 | Una versión de dependencia citada en las docs que difiere del manifiesto es desviación | `detectDependencyMismatch` tras la normalización de versión |
| RN-10 | El mismo endpoint documentado en 2+ archivos con 2+ contextos distintos está en conflicto | `detectConflictingDocs` |

### ⚖️ Severidad & Supresión

| # | Regla | Cumplimiento |
|---|------|-------------|
| RN-11 | Las eliminaciones/errores de método asumen `alta` por defecto, los ítems no documentados asumen `baixa` | Mapa `DEFAULT_SEVERITY` |
| RN-12 | Los hallazgos se ordenan por rango de severidad antes de ser devueltos | Ordenamiento `SEVERITY_RANK` |
| RN-13 | Un tipo listado en `disabledTypes` nunca se emite | Verificado dentro del closure `emit` |
| RN-14 | Un par exacto `(type, subject)` en la lista de ignorados se suprime | `IgnoreIndex.has` |
| RN-15 | Los overrides de severidad de la configuración prevalecen sobre los valores por defecto | `severityOverrides?.[type] ?? DEFAULT_SEVERITY[type]` |
| RN-16 | La configuración inválida falla de forma explícita, nunca silenciosamente | `readOptionalJsonFile` distingue ENOENT de errores de parseo |

### 🗄️ Persistencia & Servicio

| # | Regla | Cumplimiento |
|---|------|-------------|
| RN-17 | Un hallazgo presente en el escaneo anterior conserva su `first_seen_scan_id` | Búsqueda por `type` + `subject` |
| RN-18 | Un hallazgo previamente abierto que desaparece se marca como `resolvido` | `resolveFindings` con `now()` |
| RN-19 | La reconciliación se serializa entre escaneos concurrentes | `pg_advisory_xact_lock(8142037)` |
| RN-20 | Las migraciones se aplican como máximo una vez por versión | `pg_advisory_xact_lock(8142038)` + `schema_migrations` |
| RN-21 | La persistencia es opcional; `--no-save` nunca debe requerir una base de datos | Protegido por `opts.save !== false` |
| RN-22 | Un escaneo solicitado vía HTTP debe resolver dentro de una raíz permitida | `assertAllowedResolvingLinks` → `403` |
| RN-23 | Los escaneos se aceptan asíncronamente y se descartan bajo sobrecarga | `202` + `Location`; `QueueFullError` → `503` |
| RN-24 | Un escaneo no puede correr indefinidamente | `ScanTimeoutError` a los 120 000 ms por defecto |

---

</details>

## ✅ Requisitos Funcionales

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

| ID | Requisito | Prioridad | Estado |
|----|-------------|----------|--------|
| **RF-01** | Extraer endpoints HTTP de JS/TS vía un recorrido AST real | 🔴 Alta | ✅ Implementado |
| **RF-02** | Extraer endpoints de Java, Go, Ruby, PHP, C# y Rust | 🔴 Alta | ✅ Implementado |
| **RF-03** | Extraer variables de entorno del código de la aplicación (JS/TS, Python) | 🔴 Alta | ✅ Implementado |
| **RF-04** | Extraer variables de Docker, Terraform, Kubernetes y CI/CD | 🟡 Media | ✅ Implementado |
| **RF-05** | Analizar documentación Markdown en busca de referencias de endpoint/env var | 🔴 Alta | ✅ Implementado |
| **RF-06** | Analizar especificaciones OpenAPI/Swagger como fuente de documentación | 🔴 Alta | ✅ Implementado |
| **RF-07** | Analizar colecciones Postman, canales AsyncAPI y tags de ruta JSDoc | 🟡 Media | ✅ Implementado |
| **RF-08** | Analizar páginas de documentación HTML exportadas | 🟢 Baja | ✅ Implementado |
| **RF-09** | Tratar archivos `.env.example` como documentación | 🟡 Media | ✅ Implementado |
| **RF-10** | Detectar recursos GraphQL, gRPC, cola, CLI, WS, tabla y role | 🟡 Media | ✅ Implementado |
| **RF-11** | Reportar diez tipos de desviación con severidad, sujeto y mensaje | 🔴 Alta | ✅ Implementado |
| **RF-12** | Sugerir renombrados probables usando distancia de edición acotada | 🟡 Media | ✅ Implementado |
| **RF-13** | Calcular un porcentaje de cobertura de documentación | 🟡 Media | ✅ Implementado |
| **RF-14** | Exportar reportes como text, JSON, Markdown, HTML, CSV y JUnit | 🔴 Alta | ✅ Implementado |
| **RF-15** | Persistir escaneos y hallazgos en PostgreSQL | 🔴 Alta | ✅ Implementado |
| **RF-16** | Reconciliar hallazgos entre escaneos (primera observación, resolución) | 🔴 Alta | ✅ Implementado |
| **RF-17** | Aplicar migraciones de base de datos versionadas e idempotentes | 🔴 Alta | ✅ Implementado |
| **RF-18** | Exponer una API HTTP que acepta escaneos asíncronamente | 🔴 Alta | ✅ Implementado |
| **RF-19** | Restringir escaneos iniciados por API a directorios raíz configurados | 🔴 Alta | ✅ Implementado |
| **RF-20** | Limitar la tasa de clientes con presupuestos generales y de escaneo separados | 🟡 Media | ✅ Implementado |
| **RF-21** | Exponer métricas de latencia en formato Prometheus por ruta | 🟡 Media | ✅ Implementado |
| **RF-22** | Reejecutar escaneos automáticamente ante cambios en el sistema de archivos | 🟢 Baja | ✅ Implementado |
| **RF-23** | Escanear múltiples proyectos desde un archivo de workspace | 🟢 Baja | ✅ Implementado |
| **RF-24** | Generar un stub Markdown y un hook pre-commit de git | 🟢 Baja | ✅ Implementado |
| **RF-25** | Renderizar un dashboard HTML y comparar dos escaneos persistidos | 🟢 Baja | ✅ Implementado |
| **RF-26** | Salir con código distinto de cero ante desviación cuando `--fail-on-drift` está definido | 🔴 Alta | ✅ Implementado |
| **RF-27** | Cachear resultados de parseo por archivo, con clave por mtime y tamaño | 🟢 Baja | ✅ Implementado |

---

</details>

## ⚡ Requisitos No Funcionales

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

| ID | Categoría | Requisito | Objetivo |
|----|----------|-------------|--------|
| **RNF-01** | ⚡ Rendimiento | Recorridos del sistema de archivos por directorio escaneado | Exactamente 1 (`ScanSource.create`) |
| **RNF-02** | ⚡ Rendimiento | Lecturas de archivo por archivo por escaneo | A lo sumo 1, memoizado dentro de 64 MB |
| **RNF-03** | ⚡ Rendimiento | Costo de conversión de offset a línea | O(log n) vía búsqueda binaria |
| **RNF-04** | ⚡ Rendimiento | Costo de detección de renombrado | Acotado por `maxDistance`, salida temprana |
| **RNF-05** | ⚡ Rendimiento | Inserciones de hallazgos por statement | Hasta 500 filas |
| **RNF-06** | 🛡️ Resiliencia | Duración máxima de escaneo | 120 000 ms, luego `ScanTimeoutError` |
| **RNF-07** | 🛡️ Resiliencia | Archivos ilegibles o desaparecidos | Omitidos, nunca abortan el escaneo |
| **RNF-08** | 🛡️ Resiliencia | Escaneos concurrentes en la API | 2 en ejecución, 32 en cola, luego `503` |
| **RNF-09** | 🛡️ Resiliencia | Comportamiento de apagado | SIGTERM/SIGINT drena y cierra, 15s de gracia luego fuerza la salida |
| **RNF-10** | 🔐 Seguridad | Fuente de credenciales de base de datos | Solo `DATABASE_URL`, sin valor por defecto embebido |
| **RNF-11** | 🔐 Seguridad | Exposición de sistema de archivos vía HTTP | Confinada a `DRIFT_ALLOWED_ROOTS`, symlinks resueltos |
| **RNF-12** | Seguridad | Autenticación de la API | Token bearer comparado en tiempo constante; obligatorio fuera de loopback |
| **RNF-13** | 🔐 Seguridad | Privilegios del contenedor | Se ejecuta como el usuario no root `node` |
| **RNF-14** | 📊 Observabilidad | Formato de log | Una línea JSON por evento, conjunto de campos cerrado |
| **RNF-15** | 📊 Observabilidad | Cardinalidad de métricas | La etiqueta de ruta siempre es un patrón registrado |
| **RNF-16** | 🧪 Testabilidad | Piso de cobertura | líneas 88%, funciones 88%, branches 76%, statements 86% |
| **RNF-17** | 🧱 Mantenibilidad | Agregar un tipo de desviación | Una entrada en `DRIFT_RULES` |
| **RNF-18** | 📦 Portabilidad | Requisito de runtime | Node.js >= 20, solo ESM, imagen Docker para despliegue |

---

</details>

## 🗄️ Modelo de Datos

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### Diagrama Entidad-Relación

```mermaid
erDiagram
    SCANS ||--o{ FINDINGS : "produce"
    SCANS ||--o{ FINDINGS : "observado por primera vez en"
    SCAN_REPORT ||--o{ DRIFT_FINDING : "contiene"
    SCAN_JOB ||--o| SCAN_REPORT : "produce"
    DRIFT_CONFIG ||--o{ DRIFT_FINDING : "remodela"
    DRIFT_IGNORE ||--o{ DRIFT_FINDING : "suprime"
    SCHEMA_MIGRATIONS ||--o{ SCANS : "versiona el esquema de"

    SCANS {
        bigserial id PK "auto-incremento"
        timestamptz created_at "por defecto now()"
        text code_dir "raíz del código escaneado"
        text docs_dir "raíz de la documentación escaneada"
        int total_code_endpoints "endpoints encontrados en el código"
        int total_doc_endpoints "menciones de endpoint en las docs"
        int total_code_env_vars "env vars encontradas en el código"
        int total_doc_env_vars "env vars mencionadas en las docs"
    }

    FINDINGS {
        bigserial id PK "auto-incremento"
        bigint scan_id FK "ON DELETE CASCADE"
        text type "uno de 10 valores de DriftType"
        text severity "alta media baixa, restringido por CHECK"
        text subject "clave de endpoint, nombre de variable o kind-subject"
        text message "explicación legible por humanos"
        jsonb doc_refs "array de contexto archivo línea"
        jsonb code_refs "array de archivo línea"
        text status "aberto o resolvido, restringido por CHECK"
        bigint first_seen_scan_id FK "escaneo donde apareció por primera vez"
        timestamptz resolved_at "nulo mientras está abierto"
    }

    SCHEMA_MIGRATIONS {
        text version PK "prefijo NNNN del nombre del archivo"
        text name "nombre completo del archivo de migración"
        timestamptz applied_at "por defecto now()"
    }

    SCAN_REPORT {
        string createdAt "ISO 8601, forma en memoria"
        string codeDir "raíz del código escaneado"
        string docsDir "raíz de la documentación escaneada"
        number coverageScore "0 a 100 por ciento"
        array findings "lista de DriftFinding"
    }

    DRIFT_FINDING {
        string type "unión DriftType"
        string severity "unión DriftSeverity"
        string subject "clave de identidad estable"
        string message "explicación"
        array docRefs "contexto archivo línea"
        array codeRefs "archivo línea"
    }

    SCAN_JOB {
        string id "randomUUID"
        string status "pendente executando concluido falhou"
        string createdAt "ISO 8601"
        string finishedAt "definido al completar o fallar"
        string error "solo mensaje seguro"
    }

    DRIFT_CONFIG {
        object severityOverrides "DriftType a DriftSeverity"
        number renameDetectionMaxDistance "por defecto 3"
        array disabledTypes "lista de DriftType"
    }

    DRIFT_IGNORE {
        string type "DriftType"
        string subject "coincidencia exacta requerida"
        string reason "documentación opcional"
    }
```

### Esquema Relacional (PostgreSQL)

| Objeto | Definición | Migración |
|--------|-----------|-----------|
| `scans` | 8 columnas, `id BIGSERIAL PK`, `created_at TIMESTAMPTZ DEFAULT now()` | `0001` |
| `findings` | 11 columnas, dos FKs a `scans` `ON DELETE CASCADE`, arrays de referencia JSONB | `0001` |
| `idx_findings_subject` | `(subject, type)` | `0001` |
| `findings_status_valido` | `CHECK (status IN ('aberto','resolvido'))` | `0002` |
| `findings_severidade_valida` | `CHECK (severity IN ('alta','media','baixa'))` | `0002` |
| `idx_findings_scan_status` | `(scan_id, status)`, usado por la reconciliación | `0002` |
| `idx_findings_first_seen_scan` | `(first_seen_scan_id)` | `0002` |
| `schema_migrations` | `version TEXT PK`, `name`, `applied_at` | Creado por `migrate.ts` |

### Claves de Configuración

| Variable | Requerida | Por defecto | Propósito |
|----------|----------|---------|---------|
| `DATABASE_URL` | para comandos que persisten | ninguno, error fatal | Cadena de conexión de PostgreSQL |
| `POSTGRES_PASSWORD` | requerida por Compose | ninguno | Password local fuerte de Postgres; use el mismo valor en `DATABASE_URL` |
| `PORT` | no | `3000` | Puerto de escucha de la API |
| `HOST` | no | `127.0.0.1` | Dirección de escucha; una dirección no local requiere `DRIFT_API_TOKEN` |
| `DRIFT_ALLOWED_ROOTS` | no | directorio de trabajo | Separadas por comas y el separador de rutas de la plataforma (`;` en Windows, `:` en POSIX) |
| `DRIFT_API_TOKEN` | no | no definido; solo loopback | Token bearer requerido para enlaces no locales; al definirlo, se exige en todas las rutas excepto `/health` |
| `DRIFT_RATE_LIMIT_CAPACITY` | no | `10` | Tamaño de ráfaga del limitador general |
| `DRIFT_RATE_LIMIT_REFILL_PER_SECOND` | no | `0.5` | Tasa sostenida del limitador general |
| `DRIFT_SCAN_RATE_LIMIT_CAPACITY` | no | `3` | Tamaño de ráfaga de `POST /scans` |
| `DRIFT_SCAN_RATE_LIMIT_REFILL_PER_SECOND` | no | `0.1` | Tasa sostenida de `POST /scans` |
| `LOG_LEVEL` | no | `info` | `debug`, `info`, `warn` o `error` |

---

</details>

## 🔄 Flujos del Sistema

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### Flujo de Escaneo vía CLI

```mermaid
sequenceDiagram
    autonumber
    participant U as 👤 Desarrollador
    participant C as ⌨️ CLI drift
    participant S as 🧭 runScan
    participant F as 📚 ScanSource
    participant P as 🔎 15 Parsers
    participant E as 🧠 driftEngine
    participant D as 🐘 PostgreSQL

    U->>C: drift scan --code src --docs docs --format markdown
    C->>C: valida --format y --limit en la frontera
    C->>S: runScan({ codeDir, docsDir, useExtraSources, useCache })
    S->>S: createScanSignal(120000 ms + señal externa)
    S->>F: ScanSource.create para código y docs
    F-->>S: inventario de archivos con mtime y tamaño
    par parsers base
        S->>P: parseCodeDirectory + parseMultiLangRoutes
    and parsers de doc
        S->>P: parseDocsDirectory + listDocFiles
    end
    opt useExtraSources
        S->>P: 13 parsers extra en paralelo
    end
    S->>E: compareFacts(codeFacts, docFacts, options)
    E->>E: ejecuta 8 reglas, aplica lista de ignorados y tipos desactivados
    E->>E: ordena por severidad, calcula coverageScore
    E-->>C: ScanReport
    C-->>U: exportReport en stdout (o archivo --out)
    alt persistencia activada
        C->>D: migrate() luego saveScan(report)
        D-->>C: scanId, newFindings, resolvedFindings
    end
    opt --fail-on-drift con hallazgos
        C-->>U: process.exitCode = 1
    end
```

### Flujo de Escaneo vía API Asíncrona

```mermaid
sequenceDiagram
    autonumber
    participant CL as 🖥️ Cliente
    participant A as 🌐 App Express
    participant G as 🛡️ Guardias
    participant Q as 📥 ScanJobQueue
    participant S as 🧭 runScan
    participant D as 🐘 PostgreSQL

    CL->>A: POST /scans { codeDir, docsDir }
    A->>A: correlationId define y propaga X-Request-Id
    A->>G: requireApiToken (timingSafeEqual)
    G->>G: rateLimit general, luego el bucket de escaneo
    G->>G: assertAllowedResolvingLinks en ambos directorios
    alt fuera de las raíces permitidas
        G-->>CL: 403 diretorio-nao-permitido
    else cola llena
        Q-->>CL: 503 fila-cheia + Retry-After 30
    else aceptado
        Q-->>A: job { id, status: pendente }
        A-->>CL: 202 + Location /scans/jobs/:id
    end
    Q->>S: runScan cuando se libera un espacio
    S-->>Q: ScanReport
    Q->>D: saveScan(report)
    D-->>Q: scanId + deltas de reconciliación
    CL->>A: GET /scans/jobs/:id
    alt aún en ejecución
        A-->>CL: 200 { status: executando } + Retry-After 2
    else finalizado
        A-->>CL: 200 { report, scanId, newFindings, resolvedFindings }
    else falló
        A-->>CL: 500 scan-falhou (solo mensaje seguro)
    end
```

### Pipeline de Reglas de Desviación

```mermaid
flowchart TD
    START([compareFacts llamado]) --> CTX[Construye DriftContext<br/>agrupado por clave, ruta, nombre]
    CTX --> R1[detectMethodMismatch<br/>llena methodMismatchKeys]
    R1 --> R2[detectRemovedEndpoints]
    R2 --> DEC{Ruta similar<br/>dentro de la distancia 3?}
    DEC -- Sí --> REN[ENDPOINT_POSSIVELMENTE_RENOMEADO]
    DEC -- No --> REM[ENDPOINT_REMOVIDO]
    REN --> R3
    REM --> R3[detectUndocumentedEndpoints]
    R3 --> R4[detectEnvVarDrift] --> R5[detectOrphanDocs] --> R6[detectUndocumentedResources] --> R7[detectDependencyMismatch] --> R8[detectConflictingDocs]
    R8 --> EMIT{filtro emit}
    EMIT -- en disabledTypes --> DROP[Descartado]
    EMIT -- coincide en IgnoreIndex --> DROP
    EMIT -- permitido --> PUSH[Aplica override de severidad<br/>apila DriftFinding]
    PUSH --> SORT[Ordena por SEVERITY_RANK desc] --> COV[calculateCoverageScore] --> OUT([ScanReport])

    style START fill:#1565C0,color:#fff
    style OUT fill:#2E7D32,color:#fff
    style DROP fill:#BF360C,color:#fff
    style REM fill:#B71C1C,color:#fff
```

### Ciclo de Vida de un Hallazgo

```mermaid
stateDiagram-v2
    [*] --> Detected: una regla emite un candidato
    Detected --> Suppressed: tipo en disabledTypes
    Detected --> Suppressed: (type, subject) en la lista de ignorados
    Detected --> Reported: pasa el filtro emit
    Suppressed --> [*]
    Reported --> [*]: --no-save, solo reporte
    Reported --> Aberto: saveScan define status y first_seen_scan_id
    Aberto --> Aberto: aún presente en el siguiente escaneo, first_seen preservado
    Aberto --> Resolvido: ausente en el siguiente escaneo, resolved_at = now()
    Resolvido --> Aberto: reaparece después como una nueva fila
```

---

</details>

## 🔐 Seguridad

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### Controles Implementados

| Control | Implementación | Efecto |
|---------|---------------|--------|
| 📁 **Contención de ruta** | `ScanRootPolicy` con `DRIFT_ALLOWED_ROOTS`, por defecto el directorio de trabajo | Un cliente no puede apuntar el escáner a `/etc` o `~/.ssh` |
| 🔗 **Resolución de symlink** | `assertAllowedResolvingLinks` ejecuta `realpath` en la solicitud y en las raíces | Un symlink plantado dentro de una raíz permitida no puede escapar de ella |
| 🔑 **Autenticación en tiempo constante** | `timingSafeEqual` con verificación de longitud | La comparación de token no filtra longitud ni prefijo vía timing |
| 🚦 **Limitación de tasa dual** | Un bucket general más uno más estricto en `POST /scans` | El trabajo costoso de sistema de archivos no puede dispararse a la velocidad de la solicitud |
| 📥 **Load shedding** | `ScanJobQueue` con `maxQueued = 32` | La sobrecarga se rechaza explícitamente en lugar de degradar cada ruta |
| 🧱 **Encabezados de seguridad** | CSP `default-src 'none'`, nosniff, `DENY`, `no-referrer`, `x-powered-by` desactivado | Superficie mínima de ataque de navegador para una API JSON/text |
| 🙈 **Redacción de errores** | Problem Details con un `detail` genérico; stack traces solo en logs | Los mensajes de Postgres y las rutas del host nunca llegan al cliente |
| 🔒 **Exposición en lista blanca** | `EXPOSABLE_ERROR_NAMES` en la cola de jobs | Solo los mensajes de timeout y política de raíz pueden ser reflejados de vuelta |
| 🧾 **Esquema de log cerrado** | La interfaz `LogFields` | Previene la interpolación de PII/contenido de archivo en logs agregados |
| 🗝️ **Sin credenciales por defecto** | `requireConnectionString()` lanza error cuando `DATABASE_URL` está ausente | El antiguo valor por defecto fijo `postgres:postgres` fue eliminado |
| 🧼 **Escape de salida** | `escapeHtml`/`escapeXml`, neutralización de fórmulas CSV, eliminación de control XML | El contenido no confiable del repositorio no puede inyectarse en los reportes |
| 👤 **Contenedor no root** | `USER node` en la etapa de runtime | Limita el radio de impacto de una herramienta que lee directorios arbitrarios |

### Limitaciones de Seguridad Conocidas

> [!WARNING]
> Esta herramienta lee árboles de código fuente arbitrarios por diseño. Las brechas siguientes importan antes de exponerla más allá de una red confiable.

| Limitación | Riesgo | Camino de mitigación |
|------------|------|-----------------|
| **Solo loopback sin token** | Los usuarios locales pueden acceder a los escaneos y reportes guardados | Configure un token aleatorio fuerte para enlaces no locales y termine TLS en un proxy confiable |
| 👥 **Token único compartido** | Sin identidad por cliente, sin rotación, sin scopes | Migrar a claves por cliente o un proxy validador OIDC |
| 🌐 **Limitación de tasa con clave en `req.ip`** | Detrás de un proxy sin `trust proxy`, los clientes comparten un solo bucket | Configurar `trust proxy` y usar clave por dirección reenviada validada |
| 💾 **Limitador y cola en memoria** | El estado es por proceso; N réplicas multiplican los límites efectivos | Respaldar ambos con Redis o una cola externa |
| 📄 **El contenido del reporte no está filtrado** | Una línea de código en bruto puede llevar un secreto junto a una env var | Redactar patrones de secretos conocidos antes de persistir contextos |
| 🗄️ **Sin autorización a nivel de fila** | Cualquier llamador autenticado lee cada escaneo de cada proyecto | Agregar propiedad por proyecto y filtrar el historial por ella |
| 🔐 **Sin TLS en la aplicación** | Los tokens viajan en claro sin un proxy inverso | Terminar TLS en un ingress o poner HTTPS al frente |
| 🧪 **`.drift-cache.json` no está autenticado** | Un directorio de trabajo escribible permite que un atacante plante hechos fabricados | Tratar la caché como no confiable, evitar `--cache` en entornos compartidos |

---

</details>

## 🚀 Instalación & Ejecución

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### Prerrequisitos

```bash
# Node.js 24 o más reciente (declarado en package.json engines)
node --version

# PostgreSQL 16 — solo necesario para comandos que persisten
# Environment file
cp .env.example .env
# Configure una POSTGRES_PASSWORD aleatoria y use la misma password en DATABASE_URL.
docker compose up -d postgres
docker compose ps
```

### Compilación

```bash
npm ci                  # grafo de dependencias exacto bloqueado
npm run build            # compila a dist/ y copia migraciones .sql
npm run typecheck        # verifica tipos del código fuente y pruebas
npm run lint              # lint con información de tipo
npm run lint:fix
npm run verify            # typecheck + lint + coverage + audit
```

### Ejecución

```bash
npm run db:migrate       # aplica migraciones (idempotente)

# Escaneo sin ninguna base de datos
npm run scan -- --code ./src --docs ./docs --no-save --format markdown

# Escaneo persistido, salida JUnit, salida distinta de cero ante desviación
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

npm run dev               # inicia la API en desarrollo (tsx)
node dist/api/server.js   # inicia la API compilada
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

### Scripts npm

| Script | Comando | Propósito |
|--------|---------|---------|
| `build` | `tsc -p tsconfig.json && node scripts/copy-sql.mjs` | Emite `dist/` y copia migraciones |
| `dev` | `tsx src/api/server.ts` | Ejecuta la API desde el código fuente |
| `scan` / `cli` | `tsx src/cli/index.ts [scan]` | Ejecuta la CLI desde el código fuente |
| `db:migrate` | `tsx src/db/migrate.ts` | Aplica migraciones pendientes |
| `test` / `test:watch` | `vitest run` / `vitest` | Ejecuta la suite una vez, o en modo watch |
| `test:coverage` | `vitest run --coverage` | Ejecuta con el piso de cobertura aplicado |
| `typecheck` | `tsc -p tsconfig.test.json` | Verifica tipos del código fuente y pruebas |
| `lint` / `lint:fix` | `eslint .` / `eslint . --fix` | Linting consciente de tipos |
| `audit:ci` | `npm audit --audit-level=high` | Falla ante avisos de alta severidad |
| `verify` | typecheck + lint + coverage + audit | El gate local completo |

### Configuración de Compilación

| Ajuste | Valor | Declarado en |
|---------|-------|-------------|
| `target` / `module` | `ES2022` / `NodeNext` | `tsconfig.json` |
| `strict` | `true` | `tsconfig.json` |
| `rootDir` / `outDir` | `src` / `dist` | `tsconfig.json` |
| `type` | `module` (ESM) | `package.json` |
| `bin.drift` | `./dist/cli/index.js` | `package.json` |
| Umbrales de cobertura | líneas 88, funciones 88, branches 76, statements 86 | `vitest.config.ts` |
| Imagen base | `node:24-alpine`, dos etapas, `USER node` | `Dockerfile` |

---

</details>

## 🧪 Pruebas Automatizadas

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### Arquitectura de Pruebas

```mermaid
flowchart TB
    subgraph UNIT["🔬 Unitario Puro — sin I/O"]
        U1["levenshtein · lineIndex\nconfig · exporters\nstubGenerator · dashboard"]
    end
    subgraph PARSER["🔎 Suites de Parser — ScanSource.fromFiles"]
        P1["codeParser · tsAstParser\ndocParser · multiLangRouteParser\niacParser · extraResourceParser\ndependencyParser"]
    end
    subgraph ENGINE["🧠 Suites de Motor"]
        E1["driftEngine\ndriftEngineAdvanced\ndriftEngineRegression\nduplicateDoc"]
    end
    subgraph INFRA["🗄️ Dobles de Infraestructura"]
        I1["fakeDatabase · fakeMigrationDatabase\nreconciliation · repository · migrate"]
    end
    subgraph SERVICE["🌐 Suites de Servicio"]
        S1["api · apiRateLimit · rateLimit\nscanJobs · scanRoots\nscanTimeout · observability"]
    end
    subgraph FIX["📁 Fixtures — 10 mini repositorios"]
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

### Suites de Prueba

| Suite | Foco |
|-------|-------|
| `driftEngine` · `driftEngineAdvanced` · `driftEngineRegression` | Comparación central, recursos extra/dependencias, 8 regresiones fijadas |
| `duplicateDoc` | `DOCUMENTACAO_DUPLICADA` requiere 2+ archivos y 2+ contextos distintos |
| `codeParser` · `tsAstParser` · `multiLangRouteParser` | Extracción por regex y AST en nueve lenguajes |
| `docParser` · `docSources` · `extraSources` | Markdown, OpenAPI, Postman, AsyncAPI, HTML, `.env.example`, Docker |
| `iacParser` · `extraResourceParser` | Terraform, Kubernetes, CI/CD y los siete tipos de recurso extra |
| `dependencyParser` | Manifiesto vs versiones documentadas, stopwords de falso positivo |
| `config` · `configLoading` | Índice de ignorados, overrides de severidad, falla explícita con JSON inválido |
| `levenshtein` · `lineIndex` | Límites de distancia y corrección de offset a línea |
| `parseCache` · `sourceHygiene` | Contabilidad de acierto/fallo, poda, guardado atómico, garantía de lectura única |
| `scanTimeout` | `ScanTimeoutError`, abort externo, disposición de timer |
| `exporters` · `dashboard` · `stubGenerator` | Los seis formatos, inyección CSV, caracteres de control XML, escape |
| `repository` · `reconciliation` | Preservación de primera observación, resolución, lotes |
| `migrate` | Ordenamiento, idempotencia, línea base, nombres malformados, versiones duplicadas |
| `api` | Rutas, auth, Problem Details, validación, 404 |
| `apiRateLimit` · `rateLimit` · `scanJobs` | Reabastecimiento de bucket, `Retry-After`, tope LRU, concurrencia de cola |
| `scanRoots` · `observability` | Contención/escape de symlink; disciplina de log, id de solicitud, histograma RED |

### Ejecutando las Pruebas

```bash
npm test                                     # suite completa
npm run test:watch                           # modo watch
npm run test:coverage                        # con el piso de cobertura aplicado
npx vitest run test/driftEngine.test.ts      # una sola suite

# Reportes: resumen en terminal, coverage/lcov.info,
# y HTML navegable en coverage/lcov-report/index.html
```

### Checklist de Aceptación Manual

| # | Escenario | Resultado esperado |
|---|----------|-----------------|
| 1 | `scan --no-save` sin `DATABASE_URL` definido | El reporte se imprime normalmente, no se intenta ninguna conexión |
| 2 | Eliminar un endpoint documentado del código | `ENDPOINT_REMOVIDO` con severidad `alta` |
| 3 | Renombrar `/users/:id` a `/user/:id` solo en el código | `ENDPOINT_POSSIVELMENTE_RENOMEADO` con la distancia en el mensaje |
| 4 | Documentar `POST /orders` mientras el código expone `GET /orders` | `METODO_DIVERGENTE`, sin `ENDPOINT_REMOVIDO` duplicado |
| 5 | Agregar `process.env.NEW_FLAG` sin mención en la doc | `ENV_VAR_NAO_DOCUMENTADA` con severidad `baixa` |
| 6 | Agregar esa misma variable a `.env.example` | El hallazgo desaparece en el siguiente escaneo |
| 7 | Poner el `(type, subject)` del hallazgo en `drift-ignore.json` | Se suprime sin cambiar ningún código |
| 8 | Introducir un error de sintaxis en `drift.config.json` | El escaneo falla explícitamente, nombrando el archivo |
| 9 | Ejecutar `scan --fail-on-drift` con desviación presente | El proceso sale con 1 |
| 10 | `POST /scans` apuntando fuera de `DRIFT_ALLOWED_ROOTS` | `403 diretorio-nao-permitido` |
| 11 | `POST /scans` sin token bearer cuando uno está configurado | `401 nao-autenticado` |
| 12 | Exceder la permisión de ráfaga de escaneo | `429 limite-excedido` con `Retry-After` |
| 13 | Ejecutar `db:migrate` dos veces seguidas | La segunda ejecución no aplica nada |
| 14 | Enviar SIGTERM mientras un job de escaneo está en ejecución | La cola drena, el pool cierra, el proceso sale limpiamente |

---

</details>

## 📊 Métricas & Monitorización

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

### Métricas del Código Base

| Métrica | Valor |
|--------|-------|
| Archivos fuente TypeScript (`src/`) | 42 |
| Total de líneas bajo `src/` | ~4 860 (incluyendo 2 migraciones SQL) |
| Módulos más grandes | `driftEngine.ts` 448 · `server.ts` 417 · `cli/index.ts` 369 · `repository.ts` 280 |
| División de módulos | 17 core · 15 parsers · 5 api · 4 db + 2 migraciones · 1 cli |
| Tipos de desviación / reglas de detección | 10 / 8 |
| Subcomandos CLI / formatos de reporte | 9 / 6 |
| Rutas HTTP | 7 más un catch-all 404 |
| Tipos de recurso extra | 7 |
| Lenguajes con extracción de rutas | 9 (JS, TS, Python, Java, Go, Ruby, PHP, C#, Rust) |
| Archivos / líneas / fixtures de prueba | 32 suites + 3 helpers / ~2 076 líneas / 10 árboles de fixture |
| Dependencias | 7 de runtime · 9 de desarrollo |

### Señales en Tiempo de Ejecución

| Señal | Fuente | Dónde observar |
|--------|--------|------------------|
| Solicitud atendida | `requisição atendida` | JSON en stdout con `requestId`, `route`, `status`, `durationMs` |
| Escaneo encolado / completado / fallido | `job.enfileirado` / `job.concluido` / `job.falhou` | JSON en stdout/stderr |
| Autenticación rechazada | `auth.recusada` | JSON en stderr, sin material de credenciales registrado |
| Límite de tasa alcanzado | `ratelimit.excedido` | JSON en stderr más una respuesta `429` |
| Directorio denegado | `scan.diretorio_negado` | JSON en stderr más una respuesta `403` |
| Profundidad de la cola | `GET /health` | `{ fila: { pendentes, executando } }` |
| Distribución de latencia | `GET /metrics` | Histograma `drift_http_request_duration_seconds` |
| Migraciones aplicadas | `db.migrado` | Log de inicio con el conteo aplicado |
| Inicio sin autenticación | `api.sem_autenticacao` | Advertencia cuando `DRIFT_API_TOKEN` no está definido |
| Progreso de apagado | `api.encerrando` / `api.encerrada` | O `api.encerramento_forcado` tras la gracia de 15s |

### Comandos de Diagnóstico

```bash
LOG_LEVEL=debug npm run dev
curl -s -H 'Authorization: Bearer <token>' localhost:3000/metrics | grep drift_http
watch -n 2 'curl -s localhost:3000/health'

psql "$DATABASE_URL" -c "SELECT id, created_at, total_code_endpoints, total_doc_endpoints FROM scans ORDER BY id DESC LIMIT 10;"
psql "$DATABASE_URL" -c "SELECT severity, count(*) FROM findings WHERE scan_id = (SELECT max(id) FROM scans) AND status = 'aberto' GROUP BY severity;"
psql "$DATABASE_URL" -c "SELECT * FROM schema_migrations ORDER BY version;"

npm run cli -- dashboard --out drift-dashboard.html --limit 100
```

### Estado & Códigos de Salida

| Código | Dónde | Significado |
|------|-------|---------|
| `0` | CLI | Comando completado; sin desviación, o desviación sin `--fail-on-drift` |
| `1` | CLI | Desviación con `--fail-on-drift`, id de escaneo desconocido en `diff`, o un error no manejado |
| `200` / `202` | API | Lectura exitosa / escaneo aceptado, sondear el encabezado `Location` |
| `400` | API | `requisicao-invalida` o `parametro-invalido` |
| `401` | API | `nao-autenticado`, token bearer ausente o inválido |
| `403` | API | `diretorio-nao-permitido`, fuera de `DRIFT_ALLOWED_ROOTS` |
| `404` | API | `scan-nao-encontrado`, `job-nao-encontrado` o `rota-nao-encontrada` |
| `429` | API | `limite-excedido`, token bucket agotado, ver `Retry-After` |
| `500` / `503` | API | `erro-interno`/`scan-falhou` · `fila-cheia`, reintentar después de 30s |

---

</details>

## ⚠️ Limitaciones Conocidas

<details>
<summary>▶️ <strong>Haga clic para expandir / contraer esta sección</strong></summary>

> [!IMPORTANT]
> La detección es **estática y heurística**. La herramienta ve rutas literales, nombres literales de variables y menciones literales; cualquier cosa ensamblada en tiempo de ejecución le es invisible, y un hallazgo es una invitación a revisión humana, no un veredicto.

| Categoría | Problema | Estado |
|----------|-------|--------|
| 🧩 **Rutas dinámicas** | Las rutas construidas a partir de variables (`app.get(BASE + '/users')`) no se extraen, solo los literales | ➕ Intencional |
| 🔤 **Lenguajes basados en regex** | Solo JS/TS obtienen un AST real; los otros seis dependen de regex y pueden perder formato no convencional | ⚠️ Abierto |
| 🌍 **Vocabulario de dominio en portugués** | `DriftType`, severidades y estados de job son identificadores en portugués, así como los mensajes de CLI/API | ➕ Intencional |
| 📚 **Heurísticas de env var en Markdown** | Cualquier token `UPPER_SNAKE_CASE` se lee como mención de env var, menos una pequeña lista de stopwords | ⚠️ Abierto |
| 🔗 **La coincidencia de mención es textual** | Un recurso extra cuenta como documentado si su sujeto aparece en cualquier lugar de cualquier archivo Markdown | ⚠️ Abierto |
| 🧾 **Alcance de detección de huérfanos** | Solo se consideran `.md`/`.mdx`; los archivos HTML y OpenAPI nunca se marcan como huérfanos | ⚠️ Abierto |
| 🗄️ **Árbol `docs/` vacío** | `docs/adr/` se distribuye sin registros, así que el escaneo de smoke test del CI corre contra una raíz de doc vacía | ⚠️ Abierto |
| 🧵 **Estado de proceso único** | El limitador de tasa, la cola de jobs y los resultados de jobs viven todos en la memoria del proceso | ⚠️ Abierto |
| 🧪 **CLI excluida de la cobertura** | `src/cli/**` está excluido en `vitest.config.ts` | ⚠️ Abierto |
| 🐘 **SQL específico de Postgres** | Los locks consultivos, `JSONB`, `FILTER (WHERE ...)` atan el repositorio a PostgreSQL | ➕ Intencional |
| 📉 **Puntaje de cobertura restringido** | Solo los endpoints/env vars no documentados reducen el puntaje; los otros ocho tipos de desviación no | ➕ Intencional |

> [!TIP]
> La mejora de mayor valor único es extender el enfoque de AST real más allá de JavaScript y TypeScript. Cada lenguaje restante corre sobre regex, concentrando ahí tanto falsos negativos como falsos positivos. Una gramática tree-sitter por lenguaje reutilizaría `ScanSource` y `DriftContext` sin cambios, ya que cada parser ya converge en el mismo `CodeFacts`.

</details>

---

<div align="center">

---

### 🔍 DiffDetector

*La documentación que miente es peor que ninguna documentación*

[![TypeScript](https://img.shields.io/badge/Escrito%20en-TypeScript%205.6-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node](https://img.shields.io/badge/Corre%20en-Node%2020%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Postgres](https://img.shields.io/badge/Historial-PostgreSQL%2016-4169E1?style=flat-square&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Rules](https://img.shields.io/badge/Detección-8%20reglas%20·%2010%20tipos-E11D48?style=flat-square)]()
[![License](https://img.shields.io/badge/Licencia-MIT-8B5CF6?style=flat-square)](https://opensource.org/licenses/MIT)

<br/>

```
"El código y la documentación se distancian en el momento en que nadie mide la distancia.
 Esto la mide, en cada commit, con un archivo y un número de línea."
```

</div>
