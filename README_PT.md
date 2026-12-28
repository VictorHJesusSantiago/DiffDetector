<div align="center">

**🌐 Choose Language / Selecione o Idioma / Elija el Idioma**

[![🇺🇸 English](https://img.shields.io/badge/🇺🇸%20English-README.md-005CA5?style=for-the-badge)](README.md)&nbsp;&nbsp;&nbsp;[![🇧🇷 Português](https://img.shields.io/badge/🇧🇷%20Português-Atual-009C3B?style=for-the-badge)](README_PT.md)&nbsp;&nbsp;&nbsp;[![🇪🇸 Español](https://img.shields.io/badge/🇪🇸%20Español-README__ES.md-C60B1E?style=for-the-badge)](README_ES.md)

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
        Detector de Desvio de Documentação — CLI + API HTTP + PostgreSQL
```

---

[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A5%2020-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.21-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Vitest](https://img.shields.io/badge/Vitest-5.0.1-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)
[![Docker](https://img.shields.io/badge/Docker-multi--stage-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![License](https://img.shields.io/badge/Licença-MIT-8B5CF6?style=for-the-badge)](https://opensource.org/licenses/MIT)

<br/>

> **Um detector de desvio entre o que a sua documentação afirma e o que o sistema realmente é.**
> Ele analisa código, especificações e infraestrutura, compara tudo contra READMEs, runbooks e wikis, e reporta cada divergência com arquivo, linha e contexto.

<br/>

![Drift Types](https://img.shields.io/badge/Tipos%20de%20Desvio-10-E11D48?style=flat-square)
![Parsers](https://img.shields.io/badge/Parsers-15-0EA5E9?style=flat-square)
![CLI Commands](https://img.shields.io/badge/Comandos%20CLI-9-F59E0B?style=flat-square)
![Report Formats](https://img.shields.io/badge/Formatos%20de%20Relatório-6-10B981?style=flat-square)
![Test Files](https://img.shields.io/badge/Arquivos%20de%20Teste-32-8B5CF6?style=flat-square)
![Coverage Gate](https://img.shields.io/badge/Piso%20de%20Cobertura-88%25%20linhas-22C55E?style=flat-square)

</div>

---

## 📑 Índice

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

<table>
<tr>
<td valign="top" width="50%">

**🏗️ Sistema**
- [Visão Geral](#-visão-geral)
- [Arquitetura do Sistema](#-arquitetura-do-sistema)
- [Stack Tecnológica](#-stack-tecnológica)
- [Padrões de Projeto](#-padrões-de-projeto-aplicados)
- [Estrutura do Projeto](#-estrutura-do-projeto)

**📦 Módulos**
- [CLI — Superfície de Comandos](#-cli--superfície-de-comandos)
- [API HTTP — Servidor Express](#-api-http--servidor-express)
- [Fila de Jobs & Observabilidade](#-fila-de-jobs--observabilidade)
- [Scanner — Orquestrador](#-scanner--orquestrador)
- [ScanSource & Cache de Parse](#-scansource--cache-de-parse)
- [Motor de Desvio — Conjunto de Regras](#-motor-de-desvio--conjunto-de-regras)
- [Configuração & Lista de Ignorados](#-configuração--lista-de-ignorados)
- [Parsers de Código & Documentação](#-parsers-de-código--documentação)
- [Parsers de Infra & Recursos Extras](#-parsers-de-infra--recursos-extras)
- [Camada de Persistência](#-camada-de-persistência)
- [Relatórios & Exportadores](#-relatórios--exportadores)
- [Política de Raiz de Scan](#-política-de-raiz-de-scan)

</td>
<td valign="top" width="50%">

**💼 Negócio**
- [Regras de Negócio](#-regras-de-negócio)
- [Requisitos Funcionais](#-requisitos-funcionais)
- [Requisitos Não Funcionais](#-requisitos-não-funcionais)

**📐 Design**
- [Modelo de Dados](#-modelo-de-dados)
- [Fluxos do Sistema](#-fluxos-do-sistema)

**🔐 Segurança & Operações**
- [Segurança](#-segurança)
- [Instalação & Execução](#-instalação--execução)
- [Testes Automatizados](#-testes-automatizados)
- [Métricas & Monitoramento](#-métricas--monitoramento)
- [Limitações Conhecidas](#-limitações-conhecidas)

</td>
</tr>
</table>

---

</details>

## 🌟 Visão Geral

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

**DiffDetector** (nome do pacote `doc-drift-detector`) é uma ferramenta em TypeScript que responde mecanicamente a uma pergunta: a documentação ainda descreve o sistema que realmente existe? Ela percorre um diretório de código e um diretório de documentação, extrai fatos verificáveis de ambos os lados e reporta todo lugar onde os dois discordam, com um arquivo, um número de linha e o texto daquela linha.

Os fatos do lado do código vêm de uma varredura AST real de TypeScript (`tsAstParser.ts`), extração de rotas via regex para seis linguagens adicionais (`multiLangRouteParser.ts`), manifestos Docker/Terraform/Kubernetes/CI, schemas GraphQL, definições `.proto`, migrações SQL, modelos Prisma e manifestos de dependências. Os fatos do lado da documentação vêm de Markdown, OpenAPI/Swagger, coleções Postman, canais AsyncAPI, tags `@route` do JSDoc, páginas HTML exportadas e arquivos `.env.example`, tratados como documentação porque todo o propósito deles é declarar o que um serviço espera.

A comparação vive em um pipeline de regras (`driftEngine.ts`) que emite dez tipos distintos de desvio, cada um carregando uma severidade, um assunto e referências duplas `arquivo:linha`. Os resultados são impressos em seis formatos, persistidos em PostgreSQL com uma etapa de reconciliação que rastreia timestamps de primeira observação e resolução, e também acessíveis por uma API HTTP assíncrona com uma fila de jobs limitada, logs estruturados, métricas Prometheus e um limitador de taxa de token bucket.

### 🎯 Objetivos do Sistema

| Objetivo | Descrição |
|-----------|-------------|
| 🔍 **Extração de fatos** | Analisar endpoints, variáveis de ambiente, operações GraphQL, métodos gRPC, tópicos de fila, comandos CLI, eventos WS, tabelas de BD e roles a partir de arquivos-fonte reais |
| 📄 **Análise de documentação** | Ler Markdown, OpenAPI, Postman, AsyncAPI, tags JSDoc, exportações HTML e `.env.example` como fontes de documentação |
| ⚖️ **Comparação determinística** | Executar 8 regras independentes que produzem 10 tipos de desvio, cada um com severidade e referências duplas `arquivo:linha` |
| 🧭 **Detecção de renomeação** | Distância de Levenshtein limitada sugere que um endpoint "removido" provavelmente só foi renomeado |
| 🗄️ **Rastreamento histórico** | Persistir cada scan no PostgreSQL e reconciliar achados para que `first_seen_scan_id` / `resolved_at` façam sentido |
| 🚦 **Aplicação em CI** | `--fail-on-drift` transforma uma lacuna de documentação em um código de saída não-zero; o exportador JUnit alimenta qualquer relatório de CI |
| 🌐 **Modo serviço** | API Express com fila de jobs assíncrona, semântica 202 + `Location`, health, métricas e desligamento gracioso |
| 🔐 **Contenção por padrão** | Um scan iniciado via HTTP só pode ler diretórios dentro de `DRIFT_ALLOWED_ROOTS`, com symlinks resolvidos |
| ⚡ **Velocidade repetível** | Uma travessia de sistema de arquivos por scan, uma leitura por arquivo, um índice de linhas compartilhado, cache de parse opcional em disco |
| 🧪 **Comportamento verificado** | 32 suítes Vitest sob um piso de cobertura obrigatório, executadas contra um serviço PostgreSQL real em CI |

---

</details>

## 🏗️ Arquitetura do Sistema

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### Diagrama de Módulos

```mermaid
flowchart TB
    subgraph ENTRY["🚪  PONTOS DE ENTRADA"]
        direction LR
        CLI["⌨️ src/cli/index.ts\nprograma commander\nscan · watch · stub · diff\nhistory · latest · dashboard\ninit-hook · scan-workspace"]
        API["🌐 src/api/server.ts\napp Express 4\nPOST /scans → 202\nGET /scans/jobs/:id\nGET /health · /metrics"]
    end

    subgraph GUARD["🛡️  GUARDAS DE REQUISIÇÃO"]
        direction LR
        AUTH["🔑 requireApiToken\ntimingSafeEqual"]
        RL["🚦 RateLimiter\ntoken bucket"]
        ROOTS["📁 ScanRootPolicy\ncontenção via realpath"]
        QUEUE["📥 ScanJobQueue\nconcorrência 2\nmaxQueued 32"]
    end

    subgraph CORE["⚙️  NÚCLEO DE SCAN"]
        direction TB
        SCANNER["🧭 scanner.ts\nrunScan()\nAbortSignal + timeout"]
        SOURCE["📚 ScanSource\ninventário fast-glob\nleitura única + memoização"]
        CACHE["💾 ParseCache\n.drift-cache.json"]
        ENGINE["🧠 driftEngine.ts\n8 regras → 10 tipos de desvio"]
    end

    subgraph PARSE["🔎  CAMADA DE PARSERS  (15 módulos)"]
        direction LR
        PCODE["💻 Código\ntsAstParser · codeParser\nmultiLangRouteParser"]
        PDOC["📄 Docs\ndocParser · openapiParser\npostmanParser · asyncapiParser\njsdocParser · htmlDocParser"]
        PINFRA["🐳 Infra\ndockerInfraParser\niacParser"]
        PEXTRA["🧩 Extra\nextraResourceParser\nmentionParser · dependencyParser"]
    end

    subgraph OUT["📤  SAÍDA"]
        direction LR
        EXP["🖨️ exporters.ts\ntext · json · markdown\nhtml · csv · junit"]
        DASH["📊 dashboard.ts\ntendência SVG estática"]
        STUB["✍️ stubGenerator.ts"]
    end

    subgraph DB["🗄️  PERSISTÊNCIA"]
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

### Camadas de Arquitetura

```mermaid
flowchart LR
    subgraph L1["🚪 Interface"]
        A1["CLI (commander)"]
        A2["API HTTP (Express)"]
    end
    subgraph L2["🧠 Domínio"]
        B1["driftEngine\n8 regras · 10 tipos"]
        B2["scanner\norquestração"]
    end
    subgraph L3["🔎 Extração"]
        C1["15 parsers"]
        C2["ScanSource\nParseCache"]
    end
    subgraph L4["🗄️ Infraestrutura"]
        D1["PostgreSQL\nrepository + migrate"]
        D2["Sistema de arquivos\nfast-glob"]
    end

    L1 --> L2 --> L3 --> L4

    style L1 fill:#1565C0,color:#fff
    style L2 fill:#2E7D32,color:#fff
    style L3 fill:#6A1B9A,color:#fff
    style L4 fill:#BF360C,color:#fff
```

---

</details>

## 🛠️ Stack Tecnológica

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

<table>
<thead>
<tr><th>Camada</th><th>Tecnologia</th><th>Versão</th><th>Propósito</th></tr>
</thead>
<tbody>
<tr>
<td rowspan="2"><strong>🧠 Linguagem &amp; Runtime</strong></td>
<td>TypeScript</td><td>^5.6.3</td>
<td>Todo o código-fonte em modo <code>strict</code></td>
</tr>
<tr><td>Node.js</td><td>&gt;= 20</td><td>ESM nativo (<code>"type": "module"</code>, <code>NodeNext</code>), target ES2022</td></tr>
<tr>
<td rowspan="2"><strong>⌨️ CLI</strong></td>
<td>commander</td><td>^12.1.0</td><td>9 subcomandos, parsing de opções, validação de fronteira</td>
</tr>
<tr><td>node:fs <code>watch</code></td><td>nativo</td><td>Watch recursivo com debounce de 300 ms para <code>drift watch</code></td></tr>
<tr>
<td rowspan="2"><strong>🌐 HTTP</strong></td>
<td>Express</td><td>^4.21.1</td><td>Servidor da API, corpo JSON limitado a 64 kb</td>
</tr>
<tr><td>dotenv</td><td>^16.4.5</td><td>Carrega o <code>.env</code> para string de conexão, porta, token e limites</td></tr>
<tr>
<td rowspan="2"><strong>🗄️ Persistência</strong></td>
<td>PostgreSQL</td><td>16-alpine</td><td>Histórico de scans e reconciliação de achados (<code>docker-compose.yml</code>)</td>
</tr>
<tr><td>pg</td><td>^8.13.1</td><td>Pool, locks consultivos, inserções em lote multi-linha</td></tr>
<tr>
<td rowspan="2"><strong>🔎 Parsing</strong></td>
<td>fast-glob</td><td>^3.3.2</td><td>Travessia única com <code>stats</code>, <code>dot</code>, symlinks não seguidos</td>
</tr>
<tr><td>yaml</td><td>^2.6.1</td><td>OpenAPI, AsyncAPI, compose, Kubernetes e manifestos de CI/CD</td></tr>
<tr>
<td rowspan="3"><strong>🧪 Qualidade</strong></td>
<td>Vitest</td><td>^5.0.1</td><td>32 suítes sob <code>test/**/*.test.ts</code></td>
</tr>
<tr><td>@vitest/coverage-v8</td><td>^5.0.1</td><td>Cobertura V8 com limiares rígidos (88/88/76/86)</td></tr>
<tr><td>ESLint + typescript-eslint</td><td>^9.39.5 / ^8.65.0</td><td>Regras cientes de tipo: <code>no-floating-promises</code>, <code>no-misused-promises</code></td></tr>
<tr>
<td rowspan="3"><strong>🔧 Build &amp; Operações</strong></td>
<td>tsx</td><td>^4.19.2</td><td>Executa TypeScript diretamente em desenvolvimento</td>
</tr>
<tr><td>Docker</td><td>node:24-alpine</td><td>Build multi-estágio, usuário não-root <code>node</code>, HEALTHCHECK em <code>/health</code></td></tr>
<tr><td>GitHub Actions</td><td><code>.github/workflows/ci.yml</code></td><td>Typecheck, lint, migrações, cobertura, build, auditoria, job Docker</td></tr>
</tbody>
</table>

---

</details>

## 🎨 Padrões de Projeto Aplicados

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

| Padrão | Onde | Justificativa |
|---------|-------|-----------|
| 🧩 **Strategy como dado** | `DRIFT_RULES` em `driftEngine.ts` | Cada detecção é um `DriftRule` com uma função `detect(ctx, emit)`, então um novo tipo de desvio é um elemento de array, não uma edição em uma função grande |
| 🗂️ **Parsing dirigido por tabela** | `LANGUAGES` em `multiLangRouteParser.ts` | A sintaxe de rotas de Java/Go/Ruby/PHP/C#/Rust vira regex + índices de captura em vez de seis funções quase idênticas |
| 🔌 **Inversão de Dependência** | `TransactionalExecutor` em `queryExecutor.ts` | O repositório nunca importa o pool; os testes injetam `fakeDatabase.ts` e exercitam a reconciliação sem PostgreSQL |
| 🏛️ **Facade** | `runScan()` em `scanner.ts` | Uma chamada esconde 15 parsers, tratamento de cache, ligação de timeout e comparação |
| 🎯 **Porta única de sistema de arquivos** | `ScanSource` em `scanSource.ts` | O único lugar que toca o disco durante um scan: uma travessia, uma leitura por arquivo, um `LineIndex` compartilhado |
| 📤 **Emitter / Callback** | `EmitFinding` em `driftEngine.ts` | As regras propõem achados; o emissor aplica centralmente `disabledTypes` e a lista de ignorados |
| 🔁 **Produtor-Consumidor com backpressure** | `ScanJobQueue` em `scanJobs.ts` | Fila limitada mais concorrência fixa; overflow recusado com 503 e `Retry-After` |
| 🪣 **Token Bucket** | `RateLimiter` em `rateLimit.ts` | Absorve picos enquanto limita a taxa sustentada, com limite LRU sobre os clientes rastreados |
| 🧾 **Índice / Tabela de Lookup** | `IgnoreIndex` em `config.ts`, `LineIndex` em `lineIndex.ts` | Substitui varreduras lineares por lookups em `Set` e busca binária |
| 🧱 **Migração Versionada** | `migrate.ts` + `db/migrations/*.sql` | Tabela de controle `schema_migrations`, lock consultivo, detecção de baseline |

---

</details>

## 📁 Estrutura do Projeto

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

```
DiffDetector/
│
├── 📄 package.json                       # doc-drift-detector 1.0.0 · bin: drift · 12 scripts
├── 📄 tsconfig.json                      # ES2022 · NodeNext · strict · src → dist
├── 📄 vitest.config.ts                   # Includes de teste + limiares de cobertura v8
├── 📄 eslint.config.js                   # Config flat ciente de tipos
├── 📄 Dockerfile                         # Build multi-estágio → node:24-alpine, USER node
├── 📄 docker-compose.yml                 # postgres:16-alpine com healthcheck + volume
├── 📄 .env.example                       # DATABASE_URL · PORT · ALLOWED_ROOTS · API_TOKEN
├── 📄 drift.config.example.json          # severityOverrides · renameDistance · disabledTypes
├── 📄 drift-ignore.example.json          # Entradas de supressão { type, subject, reason }
├── 📄 drift.workspace.example.json       # Lista de monorepo de { name, codeDir, docsDir }
│
├── 📂 .github/workflows/
│   └── 📄 ci.yml                         # job verify (serviço Postgres) + job de imagem docker
│
├── 📂 scripts/
│   └── 📄 copy-sql.mjs                   # Copia migrations/*.sql para dist/ após o tsc
│
├── 📂 docs/adr/                          # Raiz de documentação usada pelo scan de smoke test do CI
│
├── 📂 src/
│   ├── 📂 cli/
│   │   └── 📄 index.ts                   # ★ programa commander · 9 subcomandos
│   │
│   ├── 📂 api/
│   │   ├── 📄 server.ts                  # ★ app Express, guardas, rotas, desligamento gracioso
│   │   ├── 📄 scanJobs.ts                # Fila assíncrona de scans limitada com load shedding
│   │   ├── 📄 rateLimit.ts               # Limitador token-bucket com limite LRU de clientes
│   │   ├── 📄 metrics.ts                 # Histograma RED em formato de exposição Prometheus
│   │   └── 📄 logger.ts                  # Logs JSON + id de requisição via AsyncLocalStorage
│   │
│   ├── 📂 core/
│   │   ├── 📄 types.ts                   # DriftType · DriftFinding · ScanReport · DriftConfig
│   │   ├── 📄 scanner.ts                 # Orquestração runScan, AbortSignal, ScanTimeoutError
│   │   ├── 📄 scanSource.ts              # Inventário de sistema de arquivos, leitura única, collect() em cache
│   │   ├── 📄 driftEngine.ts             # ★ 8 regras → 10 tipos de desvio · pontuação de cobertura
│   │   ├── 📄 levenshtein.ts             # Distância completa + variante limitada para renomeações
│   │   ├── 📄 lineIndex.ts               # Offset → linha via busca binária, extração de contexto
│   │   ├── 📄 parseCache.ts              # .drift-cache.json, salvamento atômico, poda de itens intocados
│   │   ├── 📄 config.ts                  # drift.config.json + drift-ignore.json + IgnoreIndex
│   │   ├── 📄 fileSystem.ts              # Globs de ignore compartilhados, junção de caminhos, leitura segura de texto
│   │   ├── 📄 scanRoots.ts               # ScanRootPolicy + ScanRootNotAllowedError
│   │   ├── 📄 exporters.ts               # text · json · markdown · html · csv · junit
│   │   ├── 📄 html.ts                    # escapeHtml / escapeXml para conteúdo não confiável
│   │   ├── 📄 dashboard.ts               # Dashboard HTML estático com gráfico de tendência SVG embutido
│   │   ├── 📄 scanDiff.ts                # added / removed / unchanged entre dois scans
│   │   ├── 📄 stubGenerator.ts           # Stub Markdown para assuntos não documentados
│   │   ├── 📄 hookGenerator.ts           # Gerador de script shell pre-commit
│   │   └── 📄 workspace.ts               # Carregador de drift.workspace.json (monorepos)
│   │
│   ├── 📂 parsers/                       # 15 módulos, todos convergindo para CodeFacts/DocFacts
│   │   ├── 📄 tsAstParser.ts             # Varredura da API do compilador TypeScript (js/jsx/ts/tsx)
│   │   ├── 📄 codeParser.ts              # Rotas/env do Python + despacho AST + normalizePath
│   │   ├── 📄 multiLangRouteParser.ts    # Padrões de rota Java · Go · Ruby · PHP · C# · Rust
│   │   ├── 📄 docParser.ts               # Menções `METHOD /path` + referências de env var UPPER_SNAKE com contexto
│   │   ├── 📄 openapiParser.ts           # OpenAPI / Swagger paths (yaml + json)
│   │   ├── 📄 postmanParser.ts           # *.postman_collection.json, pastas aninhadas
│   │   ├── 📄 asyncapiParser.ts          # Canais AsyncAPI → tópicos de fila documentados
│   │   ├── 📄 jsdocParser.ts             # Tags @route / @swagger no código-fonte
│   │   ├── 📄 htmlDocParser.ts           # Exportações HTML do Confluence/Notion, remoção de tags
│   │   ├── 📄 envExampleParser.ts        # .env.example / .sample / .dist como documentação
│   │   ├── 📄 dockerInfraParser.ts       # ENV/ARG do Dockerfile + environment de serviços do compose
│   │   ├── 📄 iacParser.ts               # Variáveis Terraform · env do K8s · env do CI/CD
│   │   ├── 📄 extraResourceParser.ts     # GraphQL · gRPC · filas · CLI · WS · tabelas · roles
│   │   ├── 📄 mentionParser.ts           # Encontra esses assuntos mencionados em Markdown
│   │   └── 📄 dependencyParser.ts        # package.json / requirements.txt vs versões na doc
│   │
│   └── 📂 db/
│       ├── 📄 pool.ts                    # Pool pg preguiçoso, DATABASE_URL obrigatório, timeouts
│       ├── 📄 queryExecutor.ts           # Abstração QueryExecutor / TransactionalExecutor
│       ├── 📄 repository.ts              # ★ saveScan + reconciliação sob lock consultivo
│       ├── 📄 migrate.ts                 # Migrações versionadas, baseline, idempotente
│       └── 📂 migrations/
│           ├── 📄 0001_schema_inicial.sql        # scans + findings + índices iniciais
│           └── 📄 0002_constraints_e_indices.sql # CHECK constraints + índices compostos
│
├── 📂 test/                              # 32 suítes *.test.ts · ~2 076 linhas
│   ├── 📂 helpers/                       # fakeDatabase · fakeMigrationDatabase · scanSource
│   └── 📂 fixtures/                      # 10 mini repositórios (multilang, iac, extras…)
│
├── 📄 README.md                          # 🇺🇸 Inglês (primário)
├── 📄 README_PT.md                       # 🇧🇷 Português
└── 📄 README_ES.md                       # 🇪🇸 Español
```

---

</details>

## 📦 Módulos do Sistema

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### ⌨️ CLI — Superfície de Comandos

`src/cli/index.ts` constrói um programa `commander` chamado `drift`. Opções que chegam ao SQL ou ao sistema de arquivos são validadas na fronteira: `parsePositiveInteger` rejeita qualquer coisa fora de 1..1000, e `parseReportFormat` restringe `--format` aos seis exportadores conhecidos.

| Comando | Opções obrigatórias | O que faz |
|---------|------------------|--------------|
| `scan` | `--code`, `--docs` | Executa um scan, emite o relatório, persiste salvo `--no-save`, sai com 1 usando `--fail-on-drift` |
| `watch` | `--code`, `--docs` | Reexecuta em qualquer mudança sob qualquer um dos diretórios, com debounce de 300 ms |
| `scan-workspace` | `--workspace` | Itera cada `{ name, codeDir, docsDir }` em um arquivo de workspace |
| `stub` | `--code`, `--docs` | Imprime um stub Markdown listando endpoints e variáveis de ambiente não documentados |
| `init-hook` | `--code`, `--docs` | Escreve `.git/hooks/pre-commit` e aplica chmod 0755 |
| `diff` | `<scanIdA> <scanIdB>` | Compara dois scans persistidos: added / removed / unchanged |
| `dashboard` | — | Renderiza um dashboard HTML independente dos achados abertos por scan |
| `history` | — | Lista scans persistidos com totais de endpoint/env var (`--limit`, padrão 20) |
| `latest` | — | Reimprime o scan persistido mais recente em qualquer formato |

Opções compartilhadas: `--format` (padrão `text`, um dos seis formatos), `--out` (grava em arquivo, mantém o stdout limpo), `--no-save` (pula a persistência, sem necessidade de BD), `--fail-on-drift`, `--cache` (`.drift-cache.json`), `--no-extra-sources` (desativa os parsers de env/OpenAPI/Docker/IaC), `--config`/`--ignore-file`.

> [!NOTE]
> Relatórios vão para **stdout** e diagnósticos para **stderr**, então `drift scan --format json > report.json` produz um arquivo limpo mesmo enquanto mensagens de progresso são impressas.

---

### 🌐 API HTTP — Servidor Express

`src/api/server.ts` expõe o motor como um serviço. O app desativa `x-powered-by`, define quatro cabeçalhos de segurança manualmente e limita corpos JSON a 64 kb.

| Método | Rota | Auth | Resposta |
|--------|-------|------|----------|
| `GET` | `/health` | aberta | `{ status, fila: { pendentes, executando } }` |
| `GET` | `/metrics` | token quando configurado | Exposição em texto Prometheus |
| `POST` | `/scans` | token + limitador de scan | `202` com `Location: /scans/jobs/:id` |
| `GET` | `/scans/jobs/:id` | token | Status do job, relatório completo quando `concluido` |
| `GET` | `/scans` | token | Histórico de scans, `?limit=` 1..200 (padrão 20) |
| `GET` | `/scans/latest` | token | Scan mais recente mais seus achados |
| `GET` | `/scans/:id` | token | Um scan por id, `404` quando ausente |

Cadeia de middlewares: `correlationId` (ecoa/gera `X-Request-Id`, propaga via `AsyncLocalStorage`) → `securityHeaders` (CSP `default-src 'none'`, nosniff, `DENY`, `no-referrer`) → `express.json` (64 kb) → `requireApiToken` (tempo constante, ignorado para `/health`) → `rateLimit` geral (10 de burst / 0.5 rps) → `rateLimit` local de scan em `POST /scans` (3 de burst / 0.1 rps).

Erros são Problem Details RFC 7807 (`application/problem+json`). `handleUnexpected` registra o erro real e retorna um `erro-interno` genérico, então mensagens do Postgres e caminhos do host nunca chegam a um cliente.

---

### 📥 Fila de Jobs & Observabilidade

`src/api/scanJobs.ts` transforma um scan em um job para que a conexão HTTP não fique aberta durante toda a travessia do sistema de arquivos.

| Aspecto | Padrão | Comportamento |
|---------|---------|-----------|
| Scans concorrentes | 2 | `DEFAULT_CONCURRENCY` |
| Enfileirados antes da recusa | 32 | `QueueFullError` → `503` + `Retry-After: 30` |
| Retenção de job concluído | 30 minutos | Depois excluído da memória |
| Status de job | `pendente` → `executando` → `concluido` \| `falhou` | `drain()` aguarda a fila durante o desligamento |
| Exposição de erro | Lista branca | Apenas mensagens de `ScanTimeoutError`/`ScanRootNotAllowedError` chegam aos clientes |

Observabilidade: `logger.ts` emite um objeto JSON por linha, campos restritos por uma interface fechada `LogFields`, `requestId` anexado via `AsyncLocalStorage`, nível filtrado por `LOG_LEVEL`. `metrics.ts` expõe `drift_http_request_duration_seconds` (11 buckets, 0.05s–120s, labels `method`/`route`/`status`), com rotas não correspondentes colapsando para `desconhecida` para limitar a cardinalidade. `rateLimit.ts` executa um token bucket por cliente com cabeçalhos `X-RateLimit-*` e um limite LRU de 10.000 clientes.

---

### 🧭 Scanner — Orquestrador

`src/core/scanner.ts` é o único ponto de entrada usado tanto pelo CLI quanto pela API. Ele constrói um `ScanSource` por diretório (reutilizado quando `codeDir === docsDir`), executa parsers base em paralelo, opcionalmente executa treze parsers de fontes extras em paralelo, e entrega tudo para `compareFacts`.

| Aspecto | Comportamento |
|--------|-----------|
| Timeout padrão | `DEFAULT_SCAN_TIMEOUT_MS = 120_000`; `<= 0` desativa |
| Cancelamento | `createScanSignal` combina o timeout interno com um `AbortSignal` externo opcional |
| Erro de timeout | `ScanTimeoutError` carrega `timeoutMs`, seguro para expor via HTTP |
| Fontes extras | Alternadas por `useExtraSources` (`--no-extra-sources`) |
| Cache | `ParseCache` criado apenas quando `useCache` está definido |

---

### 📚 ScanSource & Cache de Parse

`src/core/scanSource.ts` existe porque quinze parsers, cada um fazendo glob na mesma árvore, significava aproximadamente dezessete travessias por scan, com arquivos lidos repetidamente e um índice de linhas reconstruído a cada vez.

| Capacidade | API | Notas |
|------------|-----|-------|
| Inventário | `ScanSource.create(rootDir, opts)` | Uma passagem `fast-glob`, `dot: true`, symlinks não seguidos |
| Seleção | `select` / `selectPaths` | Filtro por extensão, regex de basename/caminho, predicado, diretórios excluídos |
| Leitura | `read(entry)` | Memoizada até um orçamento de 64 MB; arquivos ilegíveis retornam `null` |
| Extração | `collect(parserId, criteria, extract)` | Consulta `ParseCache` por id de parser, respeita `AbortSignal` |
| Testes | `ScanSource.fromFiles([...])` | Fonte em memória usada em toda a suíte sem tocar no disco |

Módulos de suporte: `fileSystem.ts` mantém a lista única compartilhada de globs de ignore (`node_modules`, `.git`, `dist`, `build`, `coverage`, `vendor`, `.terraform`); `lineIndex.ts` converte um offset em linha via busca binária e retorna um contexto de 200 caracteres cortado; `parseCache.ts` armazena `{ mtimeMs, size, facts }` por parser+caminho, salva atomicamente e poda entradas intocadas.

---

### 🧠 Motor de Desvio — Conjunto de Regras

`src/core/driftEngine.ts` constrói um `DriftContext` de mapas pré-agrupados, depois executa oito regras em ordem significativa: `detectMethodMismatch` roda primeiro porque preenche `methodMismatchKeys`, que `detectRemovedEndpoints` consome para evitar relatórios duplicados.

| Regra | Emite | Severidade padrão |
|------|-------|------------------|
| `detectMethodMismatch` | `METODO_DIVERGENTE` | 🔴 alta |
| `detectRemovedEndpoints` | `ENDPOINT_REMOVIDO`, `ENDPOINT_POSSIVELMENTE_RENOMEADO` | 🔴 alta / 🟡 media |
| `detectUndocumentedEndpoints` | `ENDPOINT_NAO_DOCUMENTADO` | 🟡 media |
| `detectEnvVarDrift` | `ENV_VAR_REMOVIDA`, `ENV_VAR_NAO_DOCUMENTADA` | 🔴 alta / 🟢 baixa |
| `detectOrphanDocs` | `DOCUMENTACAO_ORFA` | 🟡 media |
| `detectUndocumentedResources` | `RECURSO_NAO_DOCUMENTADO` | 🟢 baixa |
| `detectDependencyMismatch` | `DEPENDENCIA_DIVERGENTE` | 🟡 media |
| `detectConflictingDocs` | `DOCUMENTACAO_DUPLICADA` | 🟡 media |

**Detecção de renomeação.** `findClosestPath` compara um caminho documentado órfão contra endpoints de código do mesmo método usando `levenshteinWithin`, que interrompe assim que o delta de comprimento ou o mínimo de linha excede o limite (padrão 3).

**Pontuação de cobertura.** `calculateCoverageScore` retorna o percentual de endpoints de código mais variáveis de ambiente que estão documentados, contando apenas `ENDPOINT_NAO_DOCUMENTADO` e `ENV_VAR_NAO_DOCUMENTADA` como lacunas. É exportada para que `drift latest` possa recalculá-la a partir de linhas persistidas.

---

### ⚙️ Configuração & Lista de Ignorados

| Arquivo | Carregador | Formato |
|------|--------|-------|
| `drift.config.json` | `loadConfig(path)` | `{ severityOverrides?, renameDetectionMaxDistance?, disabledTypes? }` |
| `drift-ignore.json` | `loadIgnoreList(path)` | `[{ type, subject, reason? }]` |
| `drift.workspace.json` | `loadWorkspace(path)` | `{ projects: [{ name, codeDir, docsDir }] }` |

Um arquivo ausente é normal e resulta no padrão; qualquer outra falha, incluindo JSON malformado, é levantada em voz alta, então uma vírgula perdida não pode descartar silenciosamente regras de supressão. `IgnoreIndex` junta tipo e assunto com um byte `NUL` para manter a chave composta inequívoca.

---

### 💻 Parsers de Código & Documentação

| Módulo | Entradas | Extrai |
|--------|--------|----------|
| `tsAstParser.ts` | `.js/.jsx/.ts/.tsx/.mjs/.cjs` | Registros de rota em receptores `app`/`router`/`api`/`server`/`fastify` e leituras de `process.env` via AST real de TypeScript |
| `codeParser.ts` | O acima mais `.py` | Despacha para o parser AST em JS/TS; casa decoradores Python `@app.get(...)` e `os.environ`/`os.getenv` |
| `multiLangRouteParser.ts` | `.java/.go/.rb/.php/.cs/.rs` | Padrões de rota de Spring, gin/mux, Rails, Laravel/Symfony, ASP.NET, actix/axum |
| `docParser.ts` | `.md/.mdx` | Menções `METHOD /path` e referências de env var `UPPER_SNAKE` com contexto de linha; lista arquivos de doc para detecção de órfãos |
| `openapiParser.ts` | yaml/json `*openapi*`/`*swagger*` | Cada `paths.<path>.<method>` como um endpoint documentado |
| `postmanParser.ts` | `*.postman_collection.json` | Requisições de árvores de pastas aninhadas |
| `asyncapiParser.ts` | `asyncapi*.yaml/json` | Nomes de canal como tópicos de fila documentados |
| `jsdocParser.ts` | `.js/.ts/.jsx/.tsx` | Tags `@route` / `@swagger` no código-fonte |
| `htmlDocParser.ts` | `.html/.htm` | Remove scripts/estilos/tags, decodifica entidades, reusa o extrator de Markdown |
| `envExampleParser.ts` | `.env.example/.sample/.dist` | Nomes de variáveis declaradas como documentação |

`normalizePath` é compartilhado por todos os parsers: força uma barra inicial, remove uma final, e reescreve `{id}`/`<id>` para `:id`, então `/users/{id}` e `/users/:id` são comparados como iguais. O comparador de env var em Markdown carrega um conjunto de stopwords (`HTTP_GET`, `README_MD`, `TODO_LIST`...) para pular nomes de métodos HTTP puros.

---

### 🐳 Parsers de Infra & Recursos Extras

`dockerInfraParser.ts` lê `ENV`/`ARG` de Dockerfiles e `services.<svc>.environment` de arquivos compose. `iacParser.ts` lê nomes `variable "x" {}` do Terraform, blocos `env:` do Kubernetes mais chaves de ConfigMap/Secret, e blocos `env:` de CI/CD. Tudo acima é mesclado no lado do **código**, então uma variável declarada apenas em um Dockerfile ainda conta como não documentada se nenhuma doc a menciona.

`extraResourceParser.ts` então modela sete tipos de recurso genericamente, evitando um `DriftType` dedicado por tipo:

| `ExtraResourceKind` | Detectado a partir de |
|---------------------|---------------|
| `GRAPHQL_OPERATION` | `.graphql`/`.gql` `type Query {}` / `type Mutation {}` |
| `GRPC_METHOD` | `.proto` `service X { rpc Y(...) }` |
| `QUEUE_TOPICO` | `.send`/`.publish`/`.produce`/`.subscribe("topic")`, literais `topic:`/`queue:` |
| `CLI_COMANDO` | `.command()` do commander, click, argparse, `Use:` do cobra |
| `WEBSOCKET_EVENTO` | `socket.on`/`io.on`/`ws.on`/`channel.on` (built-ins excluídos) |
| `TABELA_BANCO` | `CREATE TABLE` do SQL, `model X {` do Prisma, `@Entity('x')` do TypeORM |
| `ROLE_PERMISSAO` | `@RequireRole`, `requireRole`, `@PreAuthorize`, `@role_required` |

`mentionParser.ts` pré-compila uma regex por assunto e a busca nas docs. `dependencyParser.ts` lê versões reais de `package.json`/`requirements*.txt` e só aceita versões de doc com um marcador de pacote explícito (`nome@1.2.3`), apoiado por uma lista de stopwords porque um padrão mais frouxo já transformou "porta 8080.1" em desvio fantasma.

---

### 🗄️ Camada de Persistência

`pool.ts` cria preguiçosamente um `pg.Pool`; `DATABASE_URL` é obrigatório sem padrão embutido, timeout de 10s conexão / 30s ociosidade / 60s statement, máximo de 10 clientes. `queryExecutor.ts` define `QueryExecutor`/`TransactionalExecutor` mais um `PoolExecutor` real com BEGIN/COMMIT/ROLLBACK. `repository.ts` insere o scan, reconcilia contra os achados abertos do scan anterior, e insere achados em lotes de 500 linhas por vez. `migrate.ts` carrega arquivos `NNNN_snake_case.sql`, rejeita nomes malformados e versões duplicadas, e registra versões aplicadas em `schema_migrations`.

**Reconciliação**: um `pg_advisory_xact_lock` é obtido antes de ler o scan anterior, então dois scans concorrentes não podem ambos reconciliar contra um estado obsoleto. Achados persistentes mantêm seu `first_seen_scan_id` original; achados desaparecidos mudam para `resolvido` com `resolved_at = now()`.

**Migrações**: um lock consultivo protege a execução; um banco de dados com `scans` mas sem `schema_migrations` recebe baseline em `0001` sem reexecução; cada migração pendente roda dentro de uma transação e é registrada imediatamente, tornando um segundo `npm run db:migrate` uma operação nula.

---

### 🖨️ Relatórios & Exportadores

| Formato | Função | Detalhe notável |
|--------|----------|----------------|
| `text` | `exportText` | Resumo legível por humanos com linhas de referência `doc:`/`code:` |
| `json` | `exportJson` | O `ScanReport` completo, impresso com formatação |
| `markdown` | `exportMarkdown` | Bullets de resumo mais uma tabela de achados, `\|` escapado |
| `html` | `exportHtml` | Página autocontida, `color-scheme: light dark`, linhas tingidas por severidade |
| `csv` | `exportCsv` | Campos começando com `=+-@` recebem um prefixo `'` para neutralizar injeção de fórmula |
| `junit` | `exportJunit` | Um `<testcase>`+`<failure>` por achado, caracteres de controle XML removidos |

Geradores adjacentes: `dashboard.ts` renderiza uma página independente com uma tendência SVG embutida de achados abertos; `stubGenerator.ts` produz entradas TODO em Markdown; `hookGenerator.ts` emite um script `pre-commit` executando `npx drift scan ... --fail-on-drift`; `html.ts` centraliza `escapeHtml`/`escapeXml` já que o conteúdo do relatório vem de repositórios de terceiros.

---

### 🛡️ Política de Raiz de Scan

`src/core/scanRoots.ts` é o que torna `POST /scans` seguro para expor, já que o relatório retorna o arquivo, a linha e o texto daquela linha.

| Comportamento | Detalhe |
|-----------|--------|
| Configuração | `DRIFT_ALLOWED_ROOTS`, separadas por vírgula e pelo separador de caminhos da plataforma (`;` no Windows, `:` no POSIX) |
| Padrão | O diretório de trabalho do processo |
| Verificação textual | `assertAllowed` resolve um caminho absoluto e exige que esteja dentro de uma raiz |
| Verificação de symlink | `assertAllowedResolvingLinks` executa `realpath` em ambos os lados |
| Falha | `ScanRootNotAllowedError` → HTTP `403` `diretorio-nao-permitido` |

---

</details>

## 💼 Regras de Negócio

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### 🔍 Regras de Detecção

| # | Regra | Aplicação |
|---|------|-------------|
| RN-01 | Um endpoint documentado ausente no código é desvio | `detectRemovedEndpoints` emite `ENDPOINT_REMOVIDO` |
| RN-02 | Um caminho semelhante dentro do limite de distância de edição é uma provável renomeação | `findClosestPath` + `levenshteinWithin`, limite padrão 3 |
| RN-03 | Um caminho documentado presente sob um verbo diferente é um erro de método, não uma remoção | `detectMethodMismatch` roda primeiro |
| RN-04 | Um endpoint no código, ausente de toda fonte de doc, não está documentado | `detectUndocumentedEndpoints` |
| RN-05 | Uma env var documentada mas nunca referenciada em código/Docker/IaC está obsoleta | `ENV_VAR_REMOVIDA` |
| RN-06 | Uma env var usada em qualquer lugar e nunca documentada é uma lacuna | `ENV_VAR_NAO_DOCUMENTADA` |
| RN-07 | Um arquivo Markdown que não menciona nenhum assunto reconhecível está órfão | `detectOrphanDocs`, apenas quando `docFiles` é fornecido |
| RN-08 | Um recurso extra sem nenhuma menção textual de doc não está documentado | `detectUndocumentedResources`, agrupado por `(kind, subject)` |
| RN-09 | Uma versão de dependência citada nas docs diferindo do manifesto é desvio | `detectDependencyMismatch` após normalização de versão |
| RN-10 | O mesmo endpoint documentado em 2+ arquivos com 2+ contextos distintos é conflitante | `detectConflictingDocs` |

### ⚖️ Severidade & Supressão

| # | Regra | Aplicação |
|---|------|-------------|
| RN-11 | Remoções/erros de método assumem `alta` por padrão, itens não documentados assumem `baixa` | Mapa `DEFAULT_SEVERITY` |
| RN-12 | Os achados são ordenados por rank de severidade antes de serem retornados | Ordenação `SEVERITY_RANK` |
| RN-13 | Um tipo listado em `disabledTypes` nunca é emitido | Verificado dentro do closure `emit` |
| RN-14 | Um par exato `(type, subject)` na lista de ignorados é suprimido | `IgnoreIndex.has` |
| RN-15 | Overrides de severidade da configuração prevalecem sobre os padrões | `severityOverrides?.[type] ?? DEFAULT_SEVERITY[type]` |
| RN-16 | Configuração inválida falha em voz alta, nunca silenciosamente | `readOptionalJsonFile` distingue ENOENT de erros de parse |

### 🗄️ Persistência & Serviço

| # | Regra | Aplicação |
|---|------|-------------|
| RN-17 | Um achado presente no scan anterior mantém seu `first_seen_scan_id` | Busca por `type` + `subject` |
| RN-18 | Um achado previamente aberto que desaparece é marcado como `resolvido` | `resolveFindings` com `now()` |
| RN-19 | A reconciliação é serializada entre scans concorrentes | `pg_advisory_xact_lock(8142037)` |
| RN-20 | Migrações são aplicadas no máximo uma vez por versão | `pg_advisory_xact_lock(8142038)` + `schema_migrations` |
| RN-21 | A persistência é opcional; `--no-save` nunca deve exigir um banco de dados | Protegido por `opts.save !== false` |
| RN-22 | Um scan solicitado via HTTP deve resolver dentro de uma raiz permitida | `assertAllowedResolvingLinks` → `403` |
| RN-23 | Scans são aceitos assincronamente e descartados sob sobrecarga | `202` + `Location`; `QueueFullError` → `503` |
| RN-24 | Um scan não pode rodar para sempre | `ScanTimeoutError` em 120.000 ms por padrão |

---

</details>

## ✅ Requisitos Funcionais

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

| ID | Requisito | Prioridade | Status |
|----|-------------|----------|--------|
| **RF-01** | Extrair endpoints HTTP de JS/TS via uma varredura AST real | 🔴 Alta | ✅ Implementado |
| **RF-02** | Extrair endpoints de Java, Go, Ruby, PHP, C# e Rust | 🔴 Alta | ✅ Implementado |
| **RF-03** | Extrair variáveis de ambiente do código da aplicação (JS/TS, Python) | 🔴 Alta | ✅ Implementado |
| **RF-04** | Extrair variáveis de Docker, Terraform, Kubernetes e CI/CD | 🟡 Média | ✅ Implementado |
| **RF-05** | Analisar documentação Markdown em busca de referências de endpoint/env var | 🔴 Alta | ✅ Implementado |
| **RF-06** | Analisar especificações OpenAPI/Swagger como fonte de documentação | 🔴 Alta | ✅ Implementado |
| **RF-07** | Analisar coleções Postman, canais AsyncAPI e tags de rota JSDoc | 🟡 Média | ✅ Implementado |
| **RF-08** | Analisar páginas de documentação HTML exportadas | 🟢 Baixa | ✅ Implementado |
| **RF-09** | Tratar arquivos `.env.example` como documentação | 🟡 Média | ✅ Implementado |
| **RF-10** | Detectar recursos GraphQL, gRPC, fila, CLI, WS, tabela e role | 🟡 Média | ✅ Implementado |
| **RF-11** | Reportar dez tipos de desvio com severidade, assunto e mensagem | 🔴 Alta | ✅ Implementado |
| **RF-12** | Sugerir prováveis renomeações usando distância de edição limitada | 🟡 Média | ✅ Implementado |
| **RF-13** | Calcular um percentual de cobertura de documentação | 🟡 Média | ✅ Implementado |
| **RF-14** | Exportar relatórios como text, JSON, Markdown, HTML, CSV e JUnit | 🔴 Alta | ✅ Implementado |
| **RF-15** | Persistir scans e achados no PostgreSQL | 🔴 Alta | ✅ Implementado |
| **RF-16** | Reconciliar achados entre scans (primeira observação, resolução) | 🔴 Alta | ✅ Implementado |
| **RF-17** | Aplicar migrações de banco de dados versionadas e idempotentes | 🔴 Alta | ✅ Implementado |
| **RF-18** | Expor uma API HTTP que aceita scans assincronamente | 🔴 Alta | ✅ Implementado |
| **RF-19** | Restringir scans iniciados via API a diretórios raiz configurados | 🔴 Alta | ✅ Implementado |
| **RF-20** | Limitar a taxa de clientes com orçamentos gerais e de scan separados | 🟡 Média | ✅ Implementado |
| **RF-21** | Expor métricas de latência em formato Prometheus por rota | 🟡 Média | ✅ Implementado |
| **RF-22** | Reexecutar scans automaticamente em mudanças no sistema de arquivos | 🟢 Baixa | ✅ Implementado |
| **RF-23** | Escanear múltiplos projetos a partir de um arquivo de workspace | 🟢 Baixa | ✅ Implementado |
| **RF-24** | Gerar um stub Markdown e um hook pre-commit do git | 🟢 Baixa | ✅ Implementado |
| **RF-25** | Renderizar um dashboard HTML e comparar dois scans persistidos | 🟢 Baixa | ✅ Implementado |
| **RF-26** | Sair com código não-zero em caso de desvio quando `--fail-on-drift` está definido | 🔴 Alta | ✅ Implementado |
| **RF-27** | Armazenar em cache resultados de parse por arquivo, com chave por mtime e tamanho | 🟢 Baixa | ✅ Implementado |

---

</details>

## ⚡ Requisitos Não Funcionais

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

| ID | Categoria | Requisito | Alvo |
|----|----------|-------------|--------|
| **RNF-01** | ⚡ Desempenho | Travessias de sistema de arquivos por diretório escaneado | Exatamente 1 (`ScanSource.create`) |
| **RNF-02** | ⚡ Desempenho | Leituras de arquivo por arquivo por scan | No máximo 1, memoizado dentro de 64 MB |
| **RNF-03** | ⚡ Desempenho | Custo de conversão offset-para-linha | O(log n) via busca binária |
| **RNF-04** | ⚡ Desempenho | Custo de detecção de renomeação | Limitado por `maxDistance`, saída antecipada |
| **RNF-05** | ⚡ Desempenho | Inserções de achados por statement | Até 500 linhas |
| **RNF-06** | 🛡️ Resiliência | Duração máxima de scan | 120.000 ms, depois `ScanTimeoutError` |
| **RNF-07** | 🛡️ Resiliência | Arquivos ilegíveis ou desaparecidos | Ignorados, nunca abortam o scan |
| **RNF-08** | 🛡️ Resiliência | Scans concorrentes na API | 2 executando, 32 enfileirados, depois `503` |
| **RNF-09** | 🛡️ Resiliência | Comportamento de desligamento | SIGTERM/SIGINT drena e fecha, 15s de tolerância, depois força a saída |
| **RNF-10** | 🔐 Segurança | Fonte de credenciais do banco de dados | Apenas `DATABASE_URL`, sem padrão embutido |
| **RNF-11** | 🔐 Segurança | Exposição de sistema de arquivos via HTTP | Confinada a `DRIFT_ALLOWED_ROOTS`, symlinks resolvidos |
| **RNF-12** | Segurança | Autenticação da API | Token bearer comparado em tempo constante; obrigatório fora do loopback |
| **RNF-13** | 🔐 Segurança | Privilégios do contêiner | Executa como o usuário não-root `node` |
| **RNF-14** | 📊 Observabilidade | Formato de log | Uma linha JSON por evento, conjunto de campos fechado |
| **RNF-15** | 📊 Observabilidade | Cardinalidade de métricas | O label de rota é sempre um padrão registrado |
| **RNF-16** | 🧪 Testabilidade | Piso de cobertura | linhas 88%, funções 88%, branches 76%, statements 86% |
| **RNF-17** | 🧱 Manutenibilidade | Adicionar um tipo de desvio | Uma entrada em `DRIFT_RULES` |
| **RNF-18** | 📦 Portabilidade | Requisito de runtime | Node.js >= 20, apenas ESM, imagem Docker para deploy |

---

</details>

## 🗄️ Modelo de Dados

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### Diagrama Entidade-Relacionamento

```mermaid
erDiagram
    SCANS ||--o{ FINDINGS : "produz"
    SCANS ||--o{ FINDINGS : "primeiro observado em"
    SCAN_REPORT ||--o{ DRIFT_FINDING : "contém"
    SCAN_JOB ||--o| SCAN_REPORT : "produz"
    DRIFT_CONFIG ||--o{ DRIFT_FINDING : "remodela"
    DRIFT_IGNORE ||--o{ DRIFT_FINDING : "suprime"
    SCHEMA_MIGRATIONS ||--o{ SCANS : "versiona o schema de"

    SCANS {
        bigserial id PK "auto-incremento"
        timestamptz created_at "padrão now()"
        text code_dir "raiz do código escaneado"
        text docs_dir "raiz da documentação escaneada"
        int total_code_endpoints "endpoints encontrados no código"
        int total_doc_endpoints "menções de endpoint nas docs"
        int total_code_env_vars "env vars encontradas no código"
        int total_doc_env_vars "env vars mencionadas nas docs"
    }

    FINDINGS {
        bigserial id PK "auto-incremento"
        bigint scan_id FK "ON DELETE CASCADE"
        text type "um dos 10 valores de DriftType"
        text severity "alta media baixa, restrito por CHECK"
        text subject "chave de endpoint, nome de variável ou kind-subject"
        text message "explicação legível por humanos"
        jsonb doc_refs "array de contexto arquivo linha"
        jsonb code_refs "array de arquivo linha"
        text status "aberto ou resolvido, restrito por CHECK"
        bigint first_seen_scan_id FK "scan onde apareceu pela primeira vez"
        timestamptz resolved_at "nulo enquanto aberto"
    }

    SCHEMA_MIGRATIONS {
        text version PK "prefixo NNNN do nome do arquivo"
        text name "nome completo do arquivo de migração"
        timestamptz applied_at "padrão now()"
    }

    SCAN_REPORT {
        string createdAt "ISO 8601, formato em memória"
        string codeDir "raiz do código escaneado"
        string docsDir "raiz da documentação escaneada"
        number coverageScore "0 a 100 por cento"
        array findings "lista de DriftFinding"
    }

    DRIFT_FINDING {
        string type "união DriftType"
        string severity "união DriftSeverity"
        string subject "chave de identidade estável"
        string message "explicação"
        array docRefs "contexto arquivo linha"
        array codeRefs "arquivo linha"
    }

    SCAN_JOB {
        string id "randomUUID"
        string status "pendente executando concluido falhou"
        string createdAt "ISO 8601"
        string finishedAt "definido na conclusão ou falha"
        string error "apenas mensagem segura"
    }

    DRIFT_CONFIG {
        object severityOverrides "DriftType para DriftSeverity"
        number renameDetectionMaxDistance "padrão 3"
        array disabledTypes "lista de DriftType"
    }

    DRIFT_IGNORE {
        string type "DriftType"
        string subject "correspondência exata exigida"
        string reason "documentação opcional"
    }
```

### Esquema Relacional (PostgreSQL)

| Objeto | Definição | Migração |
|--------|-----------|-----------|
| `scans` | 8 colunas, `id BIGSERIAL PK`, `created_at TIMESTAMPTZ DEFAULT now()` | `0001` |
| `findings` | 11 colunas, duas FKs para `scans` `ON DELETE CASCADE`, arrays de referência JSONB | `0001` |
| `idx_findings_subject` | `(subject, type)` | `0001` |
| `findings_status_valido` | `CHECK (status IN ('aberto','resolvido'))` | `0002` |
| `findings_severidade_valida` | `CHECK (severity IN ('alta','media','baixa'))` | `0002` |
| `idx_findings_scan_status` | `(scan_id, status)`, usado pela reconciliação | `0002` |
| `idx_findings_first_seen_scan` | `(first_seen_scan_id)` | `0002` |
| `schema_migrations` | `version TEXT PK`, `name`, `applied_at` | Criado por `migrate.ts` |

### Chaves de Configuração

| Variável | Obrigatória | Padrão | Propósito |
|----------|----------|---------|---------|
| `DATABASE_URL` | para comandos que persistem | nenhum, erro fatal | String de conexão PostgreSQL |
| `POSTGRES_PASSWORD` | exigida pelo Compose | nenhum | Senha forte do Postgres local; use o mesmo valor em `DATABASE_URL` |
| `PORT` | não | `3000` | Porta de escuta da API |
| `HOST` | não | `127.0.0.1` | Endereço de escuta; um endereço fora do loopback exige `DRIFT_API_TOKEN` |
| `DRIFT_ALLOWED_ROOTS` | não | diretório de trabalho | Separadas por vírgula e pelo separador de caminhos da plataforma (`;` no Windows, `:` no POSIX) |
| `DRIFT_API_TOKEN` | não | não definido; apenas loopback | Token bearer obrigatório para vincular fora do loopback; quando definido, é exigido em todas as rotas, exceto `/health` |
| `DRIFT_RATE_LIMIT_CAPACITY` | não | `10` | Tamanho de burst do limitador geral |
| `DRIFT_RATE_LIMIT_REFILL_PER_SECOND` | não | `0.5` | Taxa sustentada do limitador geral |
| `DRIFT_SCAN_RATE_LIMIT_CAPACITY` | não | `3` | Tamanho de burst de `POST /scans` |
| `DRIFT_SCAN_RATE_LIMIT_REFILL_PER_SECOND` | não | `0.1` | Taxa sustentada de `POST /scans` |
| `LOG_LEVEL` | não | `info` | `debug`, `info`, `warn` ou `error` |

---

</details>

## 🔄 Fluxos do Sistema

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### Fluxo de Scan via CLI

```mermaid
sequenceDiagram
    autonumber
    participant U as 👤 Desenvolvedor
    participant C as ⌨️ CLI drift
    participant S as 🧭 runScan
    participant F as 📚 ScanSource
    participant P as 🔎 15 Parsers
    participant E as 🧠 driftEngine
    participant D as 🐘 PostgreSQL

    U->>C: drift scan --code src --docs docs --format markdown
    C->>C: valida --format e --limit na fronteira
    C->>S: runScan({ codeDir, docsDir, useExtraSources, useCache })
    S->>S: createScanSignal(120000 ms + sinal externo)
    S->>F: ScanSource.create para código e docs
    F-->>S: inventário de arquivos com mtime e tamanho
    par parsers base
        S->>P: parseCodeDirectory + parseMultiLangRoutes
    and parsers de doc
        S->>P: parseDocsDirectory + listDocFiles
    end
    opt useExtraSources
        S->>P: 13 parsers extras em paralelo
    end
    S->>E: compareFacts(codeFacts, docFacts, options)
    E->>E: executa 8 regras, aplica lista de ignorados e tipos desativados
    E->>E: ordena por severidade, calcula coverageScore
    E-->>C: ScanReport
    C-->>U: exportReport no stdout (ou arquivo --out)
    alt persistência ativada
        C->>D: migrate() depois saveScan(report)
        D-->>C: scanId, newFindings, resolvedFindings
    end
    opt --fail-on-drift com achados
        C-->>U: process.exitCode = 1
    end
```

### Fluxo de Scan via API Assíncrona

```mermaid
sequenceDiagram
    autonumber
    participant CL as 🖥️ Cliente
    participant A as 🌐 App Express
    participant G as 🛡️ Guardas
    participant Q as 📥 ScanJobQueue
    participant S as 🧭 runScan
    participant D as 🐘 PostgreSQL

    CL->>A: POST /scans { codeDir, docsDir }
    A->>A: correlationId define e propaga X-Request-Id
    A->>G: requireApiToken (timingSafeEqual)
    G->>G: rateLimit geral, depois o bucket de scan
    G->>G: assertAllowedResolvingLinks em ambos os diretórios
    alt fora das raízes permitidas
        G-->>CL: 403 diretorio-nao-permitido
    else fila cheia
        Q-->>CL: 503 fila-cheia + Retry-After 30
    else aceito
        Q-->>A: job { id, status: pendente }
        A-->>CL: 202 + Location /scans/jobs/:id
    end
    Q->>S: runScan quando uma vaga se abre
    S-->>Q: ScanReport
    Q->>D: saveScan(report)
    D-->>Q: scanId + deltas de reconciliação
    CL->>A: GET /scans/jobs/:id
    alt ainda em execução
        A-->>CL: 200 { status: executando } + Retry-After 2
    else concluído
        A-->>CL: 200 { report, scanId, newFindings, resolvedFindings }
    else falhou
        A-->>CL: 500 scan-falhou (apenas mensagem segura)
    end
```

### Pipeline de Regras de Desvio

```mermaid
flowchart TD
    START([compareFacts chamado]) --> CTX[Constrói DriftContext<br/>agrupado por chave, caminho, nome]
    CTX --> R1[detectMethodMismatch<br/>preenche methodMismatchKeys]
    R1 --> R2[detectRemovedEndpoints]
    R2 --> DEC{Caminho semelhante<br/>dentro da distância 3?}
    DEC -- Sim --> REN[ENDPOINT_POSSIVELMENTE_RENOMEADO]
    DEC -- Não --> REM[ENDPOINT_REMOVIDO]
    REN --> R3
    REM --> R3[detectUndocumentedEndpoints]
    R3 --> R4[detectEnvVarDrift] --> R5[detectOrphanDocs] --> R6[detectUndocumentedResources] --> R7[detectDependencyMismatch] --> R8[detectConflictingDocs]
    R8 --> EMIT{filtro emit}
    EMIT -- em disabledTypes --> DROP[Descartado]
    EMIT -- acerto no IgnoreIndex --> DROP
    EMIT -- permitido --> PUSH[Aplica override de severidade<br/>empilha DriftFinding]
    PUSH --> SORT[Ordena por SEVERITY_RANK desc] --> COV[calculateCoverageScore] --> OUT([ScanReport])

    style START fill:#1565C0,color:#fff
    style OUT fill:#2E7D32,color:#fff
    style DROP fill:#BF360C,color:#fff
    style REM fill:#B71C1C,color:#fff
```

### Ciclo de Vida de um Achado

```mermaid
stateDiagram-v2
    [*] --> Detected: uma regra emite um candidato
    Detected --> Suppressed: tipo em disabledTypes
    Detected --> Suppressed: (type, subject) na lista de ignorados
    Detected --> Reported: passa pelo filtro emit
    Suppressed --> [*]
    Reported --> [*]: --no-save, apenas relatório
    Reported --> Aberto: saveScan define status e first_seen_scan_id
    Aberto --> Aberto: ainda presente no próximo scan, first_seen preservado
    Aberto --> Resolvido: ausente no próximo scan, resolved_at = now()
    Resolvido --> Aberto: reaparece depois como uma nova linha
```

---

</details>

## 🔐 Segurança

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### Controles Implementados

| Controle | Implementação | Efeito |
|---------|---------------|--------|
| 📁 **Contenção de caminho** | `ScanRootPolicy` com `DRIFT_ALLOWED_ROOTS`, padrão para o diretório de trabalho | Um cliente não pode apontar o scanner para `/etc` ou `~/.ssh` |
| 🔗 **Resolução de symlink** | `assertAllowedResolvingLinks` executa `realpath` na requisição e nas raízes | Um symlink plantado dentro de uma raiz permitida não pode escapar dela |
| 🔑 **Autenticação em tempo constante** | `timingSafeEqual` com verificação de comprimento | A comparação de token não vaza comprimento ou prefixo via timing |
| 🚦 **Limitação de taxa dupla** | Um bucket geral mais um mais rígido em `POST /scans` | Trabalho caro de sistema de arquivos não pode ser disparado na velocidade de requisição |
| 📥 **Load shedding** | `ScanJobQueue` com `maxQueued = 32` | Sobrecarga é recusada explicitamente em vez de degradar toda rota |
| 🧱 **Cabeçalhos de segurança** | CSP `default-src 'none'`, nosniff, `DENY`, `no-referrer`, `x-powered-by` desativado | Superfície mínima de ataque de navegador para uma API JSON/text |
| 🙈 **Redação de erro** | Problem Details com um `detail` genérico; stack traces apenas em logs | Mensagens do Postgres e caminhos do host nunca chegam ao cliente |
| 🔒 **Exposição em lista branca** | `EXPOSABLE_ERROR_NAMES` na fila de jobs | Apenas mensagens de timeout e política de raiz podem ser ecoadas de volta |
| 🧾 **Esquema de log fechado** | A interface `LogFields` | Previne interpolação de PII/conteúdo de arquivo em logs agregados |
| 🗝️ **Sem credenciais padrão** | `requireConnectionString()` lança erro quando `DATABASE_URL` está ausente | O antigo padrão fixo `postgres:postgres` foi removido |
| 🧼 **Escape de saída** | `escapeHtml`/`escapeXml`, neutralização de fórmula CSV, remoção de controle XML | Conteúdo não confiável de repositório não pode injetar nos relatórios |
| 👤 **Contêiner não-root** | `USER node` no estágio de runtime | Limita o raio de impacto de uma ferramenta que lê diretórios arbitrários |

### Limitações de Segurança Conhecidas

> [!WARNING]
> Esta ferramenta lê árvores de código-fonte arbitrárias por design. As lacunas abaixo importam antes de expô-la além de uma rede confiável.

| Limitação | Risco | Caminho de mitigação |
|------------|------|-----------------|
| **Somente loopback sem token** | Usuários locais podem acessar scans e relatórios salvos | Configure um token aleatório forte para vincular fora do loopback e termine TLS em um proxy confiável |
| 👥 **Token único compartilhado** | Sem identidade por cliente, sem rotação, sem escopos | Migrar para chaves por cliente ou um proxy validador OIDC |
| 🌐 **Limitação de taxa com chave em `req.ip`** | Atrás de um proxy sem `trust proxy`, clientes compartilham um único bucket | Configurar `trust proxy` e usar chave por endereço encaminhado validado |
| 💾 **Limitador e fila em memória** | O estado é por processo; N réplicas multiplicam os limites efetivos | Apoiar ambos com Redis ou uma fila externa |
| 📄 **Conteúdo do relatório não é filtrado** | Uma linha de código bruta pode carregar um segredo ao lado de uma env var | Redigir padrões de segredo conhecidos antes de persistir contextos |
| 🗄️ **Sem autorização a nível de linha** | Qualquer chamador autenticado lê todo scan de todo projeto | Adicionar propriedade por projeto e filtrar o histórico por ela |
| 🔐 **Sem TLS na aplicação** | Tokens trafegam em claro sem um proxy reverso | Terminar TLS em um ingress ou colocar HTTPS na frente |
| 🧪 **`.drift-cache.json` não é autenticado** | Um diretório de trabalho gravável permite que um atacante plante fatos fabricados | Tratar o cache como não confiável, evitar `--cache` em ambientes compartilhados |

---

</details>

## 🚀 Instalação & Execução

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### Pré-requisitos

```bash
# Node.js 24 ou mais novo (declarado em package.json engines)
node --version

# PostgreSQL 16 — necessário apenas para comandos que persistem
# Environment file
cp .env.example .env
# Configure uma POSTGRES_PASSWORD aleatoria e use a mesma senha em DATABASE_URL.
docker compose up -d postgres
docker compose ps
```

### Build

```bash
npm ci                  # grafo de dependências exato travado
npm run build            # compila para dist/ e copia migrações .sql
npm run typecheck        # verifica tipos do código-fonte e testes
npm run lint              # lint com informação de tipo
npm run lint:fix
npm run verify            # typecheck + lint + coverage + audit
```

### Execução

```bash
npm run db:migrate       # aplica migrações (idempotente)

# Scan sem nenhum banco de dados
npm run scan -- --code ./src --docs ./docs --no-save --format markdown

# Scan persistido, saída JUnit, saída não-zero em caso de desvio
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

npm run dev               # inicia a API em desenvolvimento (tsx)
node dist/api/server.js   # inicia a API compilada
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
| `build` | `tsc -p tsconfig.json && node scripts/copy-sql.mjs` | Emite `dist/` e copia migrações |
| `dev` | `tsx src/api/server.ts` | Executa a API a partir do código-fonte |
| `scan` / `cli` | `tsx src/cli/index.ts [scan]` | Executa a CLI a partir do código-fonte |
| `db:migrate` | `tsx src/db/migrate.ts` | Aplica migrações pendentes |
| `test` / `test:watch` | `vitest run` / `vitest` | Executa a suíte uma vez, ou em modo watch |
| `test:coverage` | `vitest run --coverage` | Executa com o piso de cobertura aplicado |
| `typecheck` | `tsc -p tsconfig.test.json` | Verifica tipos do código-fonte e testes |
| `lint` / `lint:fix` | `eslint .` / `eslint . --fix` | Lint ciente de tipos |
| `audit:ci` | `npm audit --audit-level=high` | Falha em avisos de alta severidade |
| `verify` | typecheck + lint + coverage + audit | O gate local completo |

### Configuração de Build

| Ajuste | Valor | Declarado em |
|---------|-------|-------------|
| `target` / `module` | `ES2022` / `NodeNext` | `tsconfig.json` |
| `strict` | `true` | `tsconfig.json` |
| `rootDir` / `outDir` | `src` / `dist` | `tsconfig.json` |
| `type` | `module` (ESM) | `package.json` |
| `bin.drift` | `./dist/cli/index.js` | `package.json` |
| Limiares de cobertura | linhas 88, funções 88, branches 76, statements 86 | `vitest.config.ts` |
| Imagem base | `node:24-alpine`, dois estágios, `USER node` | `Dockerfile` |

---

</details>

## 🧪 Testes Automatizados

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### Arquitetura de Testes

```mermaid
flowchart TB
    subgraph UNIT["🔬 Unitário Puro — sem I/O"]
        U1["levenshtein · lineIndex\nconfig · exporters\nstubGenerator · dashboard"]
    end
    subgraph PARSER["🔎 Suítes de Parser — ScanSource.fromFiles"]
        P1["codeParser · tsAstParser\ndocParser · multiLangRouteParser\niacParser · extraResourceParser\ndependencyParser"]
    end
    subgraph ENGINE["🧠 Suítes de Motor"]
        E1["driftEngine\ndriftEngineAdvanced\ndriftEngineRegression\nduplicateDoc"]
    end
    subgraph INFRA["🗄️ Dublês de Infraestrutura"]
        I1["fakeDatabase · fakeMigrationDatabase\nreconciliation · repository · migrate"]
    end
    subgraph SERVICE["🌐 Suítes de Serviço"]
        S1["api · apiRateLimit · rateLimit\nscanJobs · scanRoots\nscanTimeout · observability"]
    end
    subgraph FIX["📁 Fixtures — 10 mini repositórios"]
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

### Suítes de Teste

| Suíte | Foco |
|-------|-------|
| `driftEngine` · `driftEngineAdvanced` · `driftEngineRegression` | Comparação central, recursos extras/dependências, 8 regressões fixadas |
| `duplicateDoc` | `DOCUMENTACAO_DUPLICADA` exige 2+ arquivos e 2+ contextos distintos |
| `codeParser` · `tsAstParser` · `multiLangRouteParser` | Extração via regex e AST em nove linguagens |
| `docParser` · `docSources` · `extraSources` | Markdown, OpenAPI, Postman, AsyncAPI, HTML, `.env.example`, Docker |
| `iacParser` · `extraResourceParser` | Terraform, Kubernetes, CI/CD e os sete tipos de recurso extra |
| `dependencyParser` | Manifesto vs versões documentadas, stopwords de falso positivo |
| `config` · `configLoading` | Índice de ignorados, overrides de severidade, falha em voz alta com JSON inválido |
| `levenshtein` · `lineIndex` | Limites de distância e correção de offset-para-linha |
| `parseCache` · `sourceHygiene` | Contabilidade de acerto/erro, poda, salvamento atômico, garantia de leitura única |
| `scanTimeout` | `ScanTimeoutError`, abort externo, descarte de timer |
| `exporters` · `dashboard` · `stubGenerator` | Os seis formatos, injeção CSV, caracteres de controle XML, escape |
| `repository` · `reconciliation` | Preservação de primeira observação, resolução, lotes |
| `migrate` | Ordenação, idempotência, baseline, nomes malformados, versões duplicadas |
| `api` | Rotas, auth, Problem Details, validação, 404 |
| `apiRateLimit` · `rateLimit` · `scanJobs` | Reabastecimento de bucket, `Retry-After`, limite LRU, concorrência de fila |
| `scanRoots` · `observability` | Contenção/escape de symlink; disciplina de log, id de requisição, histograma RED |

### Executando os Testes

```bash
npm test                                     # suíte completa
npm run test:watch                           # modo watch
npm run test:coverage                        # com o piso de cobertura aplicado
npx vitest run test/driftEngine.test.ts      # uma única suíte

# Relatórios: resumo no terminal, coverage/lcov.info,
# e HTML navegável em coverage/lcov-report/index.html
```

### Checklist de Aceitação Manual

| # | Cenário | Resultado esperado |
|---|----------|-----------------|
| 1 | `scan --no-save` sem `DATABASE_URL` definido | O relatório é impresso normalmente, nenhuma conexão tentada |
| 2 | Remover um endpoint documentado do código | `ENDPOINT_REMOVIDO` com severidade `alta` |
| 3 | Renomear `/users/:id` para `/user/:id` apenas no código | `ENDPOINT_POSSIVELMENTE_RENOMEADO` com a distância na mensagem |
| 4 | Documentar `POST /orders` enquanto o código expõe `GET /orders` | `METODO_DIVERGENTE`, sem `ENDPOINT_REMOVIDO` duplicado |
| 5 | Adicionar `process.env.NEW_FLAG` sem menção na doc | `ENV_VAR_NAO_DOCUMENTADA` com severidade `baixa` |
| 6 | Adicionar essa mesma variável ao `.env.example` | O achado desaparece no próximo scan |
| 7 | Colocar o `(type, subject)` do achado em `drift-ignore.json` | É suprimido sem alterar nenhum código |
| 8 | Introduzir um erro de sintaxe em `drift.config.json` | O scan falha em voz alta, nomeando o arquivo |
| 9 | Executar `scan --fail-on-drift` com desvio presente | O processo sai com 1 |
| 10 | `POST /scans` apontando para fora de `DRIFT_ALLOWED_ROOTS` | `403 diretorio-nao-permitido` |
| 11 | `POST /scans` sem token bearer quando um está configurado | `401 nao-autenticado` |
| 12 | Exceder a permissão de burst de scan | `429 limite-excedido` com `Retry-After` |
| 13 | Executar `db:migrate` duas vezes seguidas | A segunda execução não aplica nada |
| 14 | Enviar SIGTERM enquanto um job de scan está em execução | A fila drena, o pool fecha, o processo sai limpo |

---

</details>

## 📊 Métricas & Monitoramento

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

### Métricas do Código Base

| Métrica | Valor |
|--------|-------|
| Arquivos-fonte TypeScript (`src/`) | 42 |
| Total de linhas sob `src/` | ~4.860 (incluindo 2 migrações SQL) |
| Maiores módulos | `driftEngine.ts` 448 · `server.ts` 417 · `cli/index.ts` 369 · `repository.ts` 280 |
| Divisão de módulos | 17 core · 15 parsers · 5 api · 4 db + 2 migrações · 1 cli |
| Tipos de desvio / regras de detecção | 10 / 8 |
| Subcomandos CLI / formatos de relatório | 9 / 6 |
| Rotas HTTP | 7 mais um catch-all 404 |
| Tipos de recurso extra | 7 |
| Linguagens com extração de rota | 9 (JS, TS, Python, Java, Go, Ruby, PHP, C#, Rust) |
| Arquivos / linhas / fixtures de teste | 32 suítes + 3 helpers / ~2.076 linhas / 10 árvores de fixture |
| Dependências | 7 de runtime · 9 de desenvolvimento |

### Sinais em Tempo de Execução

| Sinal | Fonte | Onde observar |
|--------|--------|------------------|
| Requisição atendida | `requisição atendida` | JSON no stdout com `requestId`, `route`, `status`, `durationMs` |
| Scan enfileirado / concluído / falhou | `job.enfileirado` / `job.concluido` / `job.falhou` | JSON no stdout/stderr |
| Autenticação recusada | `auth.recusada` | JSON no stderr, nenhum material de credencial registrado |
| Limite de taxa atingido | `ratelimit.excedido` | JSON no stderr mais uma resposta `429` |
| Diretório negado | `scan.diretorio_negado` | JSON no stderr mais uma resposta `403` |
| Profundidade da fila | `GET /health` | `{ fila: { pendentes, executando } }` |
| Distribuição de latência | `GET /metrics` | Histograma `drift_http_request_duration_seconds` |
| Migrações aplicadas | `db.migrado` | Log de inicialização com a contagem aplicada |
| Início sem autenticação | `api.sem_autenticacao` | Aviso quando `DRIFT_API_TOKEN` não está definido |
| Progresso de desligamento | `api.encerrando` / `api.encerrada` | Ou `api.encerramento_forcado` após a tolerância de 15s |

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

### Status & Códigos de Saída

| Código | Onde | Significado |
|------|-------|---------|
| `0` | CLI | Comando concluído; sem desvio, ou desvio sem `--fail-on-drift` |
| `1` | CLI | Desvio com `--fail-on-drift`, id de scan desconhecido em `diff`, ou um erro não tratado |
| `200` / `202` | API | Leitura bem-sucedida / scan aceito, sondar o cabeçalho `Location` |
| `400` | API | `requisicao-invalida` ou `parametro-invalido` |
| `401` | API | `nao-autenticado`, token bearer ausente ou inválido |
| `403` | API | `diretorio-nao-permitido`, fora de `DRIFT_ALLOWED_ROOTS` |
| `404` | API | `scan-nao-encontrado`, `job-nao-encontrado` ou `rota-nao-encontrada` |
| `429` | API | `limite-excedido`, token bucket esgotado, ver `Retry-After` |
| `500` / `503` | API | `erro-interno`/`scan-falhou` · `fila-cheia`, repetir após 30s |

---

</details>

## ⚠️ Limitações Conhecidas

<details>
<summary>▶️ <strong>Clique para expandir / recolher esta seção</strong></summary>

> [!IMPORTANT]
> A detecção é **estática e heurística**. A ferramenta enxerga rotas literais, nomes literais de variáveis e menções literais; qualquer coisa montada em tempo de execução é invisível para ela, e um achado é um convite para revisão humana, não um veredito.

| Categoria | Problema | Status |
|----------|-------|--------|
| 🧩 **Rotas dinâmicas** | Caminhos construídos a partir de variáveis (`app.get(BASE + '/users')`) não são extraídos, apenas literais são | ➕ Intencional |
| 🔤 **Linguagens baseadas em regex** | Apenas JS/TS recebem uma AST real; as outras seis dependem de regex e podem perder formatação não convencional | ⚠️ Aberto |
| 🌍 **Vocabulário de domínio em português** | `DriftType`, severidades e status de job são identificadores em português, assim como mensagens de CLI/API | ➕ Intencional |
| 📚 **Heurísticas de env var em Markdown** | Qualquer token `UPPER_SNAKE_CASE` é lido como menção de env var, menos uma pequena lista de stopwords | ⚠️ Aberto |
| 🔗 **Correspondência de menção é textual** | Um recurso extra conta como documentado se seu assunto aparece em qualquer lugar de qualquer arquivo Markdown | ⚠️ Aberto |
| 🧾 **Escopo de detecção de órfãos** | Apenas `.md`/`.mdx` são considerados; arquivos HTML e OpenAPI nunca são sinalizados como órfãos | ⚠️ Aberto |
| 🗄️ **Árvore `docs/` vazia** | `docs/adr/` é distribuído sem registros, então o scan de smoke test do CI roda contra uma raiz de doc vazia | ⚠️ Aberto |
| 🧵 **Estado de processo único** | O limitador de taxa, a fila de jobs e os resultados de jobs vivem todos na memória do processo | ⚠️ Aberto |
| 🧪 **CLI excluída da cobertura** | `src/cli/**` é excluído em `vitest.config.ts` | ⚠️ Aberto |
| 🐘 **SQL específico do Postgres** | Locks consultivos, `JSONB`, `FILTER (WHERE ...)` prendem o repositório ao PostgreSQL | ➕ Intencional |
| 📉 **Pontuação de cobertura restrita** | Apenas endpoints/env vars não documentados reduzem a pontuação; os outros oito tipos de desvio não | ➕ Intencional |

> [!TIP]
> A melhoria de maior valor único é estender a abordagem de AST real além de JavaScript e TypeScript. Toda linguagem restante roda sobre regex, concentrando ali tanto falsos negativos quanto falsos positivos. Uma gramática tree-sitter por linguagem reutilizaria `ScanSource` e `DriftContext` sem alterações, já que todo parser já converge para o mesmo `CodeFacts`.

</details>

---

<div align="center">

---

### 🔍 DiffDetector

*Documentação que mente é pior do que nenhuma documentação*

[![TypeScript](https://img.shields.io/badge/Escrito%20em-TypeScript%205.6-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node](https://img.shields.io/badge/Executa%20em-Node%2020%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Postgres](https://img.shields.io/badge/Histórico-PostgreSQL%2016-4169E1?style=flat-square&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Rules](https://img.shields.io/badge/Detecção-8%20regras%20·%2010%20tipos-E11D48?style=flat-square)]()
[![License](https://img.shields.io/badge/Licença-MIT-8B5CF6?style=flat-square)](https://opensource.org/licenses/MIT)

<br/>

```
"Código e documentação se afastam no exato momento em que ninguém mede a distância.
 Isto mede a distância, em cada commit, com um arquivo e um número de linha."
```

</div>
