export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "OPTIONS" | "HEAD";

export interface CodeEndpoint {
  method: HttpMethod;
  path: string;
  file: string;
  line: number;
}

export interface CodeEnvVar {
  name: string;
  file: string;
  line: number;
}

export interface CodeFacts {
  endpoints: CodeEndpoint[];
  envVars: CodeEnvVar[];
}

export interface DocEndpointRef {
  method: HttpMethod;
  path: string;
  file: string;
  line: number;
  context: string;
}

export interface DocEnvVarRef {
  name: string;
  file: string;
  line: number;
  context: string;
}

export interface DocFacts {
  endpoints: DocEndpointRef[];
  envVars: DocEnvVarRef[];
}

/**
 * Tipos de recurso "extra" além de endpoint/env var: operações GraphQL, métodos gRPC,
 * tópicos de fila, comandos de CLI, eventos de WebSocket, tabelas de banco, roles/permissões.
 * Modelados de forma genérica para não precisar de um DriftType dedicado por tipo de recurso.
 */
export type ExtraResourceKind =
  | "GRAPHQL_OPERATION"
  | "GRPC_METHOD"
  | "QUEUE_TOPICO"
  | "CLI_COMANDO"
  | "WEBSOCKET_EVENTO"
  | "TABELA_BANCO"
  | "ROLE_PERMISSAO";

export interface ExtraCodeResource {
  kind: ExtraResourceKind;
  subject: string;
  file: string;
  line: number;
}

export interface ExtraDocResource {
  kind: ExtraResourceKind;
  subject: string;
  file: string;
  line: number;
  context: string;
}

export interface DependencyRef {
  name: string;
  version: string;
  file: string;
  line: number;
  context?: string;
}

export type DriftType =
  | "ENDPOINT_REMOVIDO"
  | "ENDPOINT_NAO_DOCUMENTADO"
  | "ENV_VAR_REMOVIDA"
  | "ENV_VAR_NAO_DOCUMENTADA"
  | "ENDPOINT_POSSIVELMENTE_RENOMEADO"
  | "METODO_DIVERGENTE"
  | "DOCUMENTACAO_ORFA"
  | "RECURSO_NAO_DOCUMENTADO"
  | "DEPENDENCIA_DIVERGENTE"
  | "DOCUMENTACAO_DUPLICADA";

export type DriftSeverity = "alta" | "media" | "baixa";

export interface DriftFinding {
  type: DriftType;
  severity: DriftSeverity;
  subject: string;
  message: string;
  docRefs: Array<{ file: string; line: number; context: string }>;
  codeRefs: Array<{ file: string; line: number }>;
}

export interface ScanReport {
  scanId?: number;
  createdAt: string;
  codeDir: string;
  docsDir: string;
  totalCodeEndpoints: number;
  totalDocEndpoints: number;
  totalCodeEnvVars: number;
  totalDocEnvVars: number;
  findings: DriftFinding[];
  coverageScore: number;
}

export interface DriftConfig {
  /** Sobrescreve a severidade padrão de um tipo de achado. */
  severityOverrides?: Partial<Record<DriftType, DriftSeverity>>;
  /** Distância máxima de Levenshtein para considerar dois paths como "possível renomeação". */
  renameDetectionMaxDistance?: number;
  /** Desliga tipos de detecção inteiros (ex.: ["DOCUMENTACAO_ORFA"]). */
  disabledTypes?: DriftType[];
}

export interface DriftIgnoreEntry {
  type: DriftType;
  subject: string;
  reason?: string;
}

