import type { DocEndpointRef, HttpMethod } from "../core/types.js";
import type { ScanSource } from "../core/scanSource.js";
import { normalizePath } from "./codeParser.js";

const HTTP_METHODS: HttpMethod[] = ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD"];
const POSTMAN_BASENAME_RE = /\.postman_collection\.json$/i;

interface PostmanUrl {
  raw?: unknown;
  path?: unknown;
}

interface PostmanRequest {
  method?: unknown;
  url?: unknown;
}

interface PostmanItem {
  name?: unknown;
  request?: unknown;
  item?: unknown;
}

interface PostmanCollection {
  item?: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function extractPath(value: unknown): string | null {
  if (typeof value === "string") {
    try {
      return new URL(value).pathname;
    } catch {
      return value.startsWith("/") ? value : `/${value}`;
    }
  }
  if (!isRecord(value)) return null;

  const url = value as PostmanUrl;
  if (Array.isArray(url.path) && url.path.every((segment): segment is string => typeof segment === "string")) {
    return `/${url.path.join("/")}`;
  }
  if (typeof url.raw === "string" && url.raw.length > 0) {
    try {
      return new URL(url.raw).pathname;
    } catch {
      return null;
    }
  }
  return null;
}

function walkItems(value: unknown, relPath: string, out: DocEndpointRef[]): void {
  const stack = [{ items: Array.isArray(value) ? value : [], index: 0 }];
  while (stack.length > 0) {
    const frame = stack[stack.length - 1];
    if (frame.index >= frame.items.length) {
      stack.pop();
      continue;
    }

    const rawItem: unknown = frame.items[frame.index++];
    if (!isRecord(rawItem)) continue;
    const item = rawItem as PostmanItem;
    if (isRecord(item.request)) {
      const request = item.request as PostmanRequest;
      const method = typeof request.method === "string" ? request.method.toUpperCase() as HttpMethod : "";
      const path = extractPath(request.url);
      if (HTTP_METHODS.includes(method) && path) {
        out.push({
          method,
          path: normalizePath(path),
          file: relPath,
          line: 1,
          context: `${typeof item.name === "string" ? item.name : ""} (Postman Collection)`,
        });
      }
    }
    if (Array.isArray(item.item)) stack.push({ items: item.item, index: 0 });
  }
}

/** Trata Postman Collections (.postman_collection.json) como fonte de endpoints documentados. */
export async function parsePostmanCollections(source: ScanSource): Promise<DocEndpointRef[]> {
  return source.collect<DocEndpointRef>("postman", { basenamePattern: POSTMAN_BASENAME_RE }, (file) => {
    let parsed: unknown;
    try {
      parsed = JSON.parse(file.content) as unknown;
    } catch {
      return [];
    }
    if (!isRecord(parsed)) return [];

    const collection = parsed as PostmanCollection;
    const refs: DocEndpointRef[] = [];
    walkItems(collection.item, file.relPath, refs);
    return refs;
  });
}
