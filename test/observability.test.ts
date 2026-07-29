import { beforeEach, describe, expect, it } from "vitest";
import { MetricsRegistry } from "../src/api/metrics.js";
import { currentRequestId, withRequestId } from "../src/api/logger.js";

let registry: MetricsRegistry;

beforeEach(() => {
  registry = new MetricsRegistry();
});

describe("MetricsRegistry", () => {
  it("expõe histograma de latência no formato do Prometheus", () => {
    registry.observe({ method: "GET", route: "/scans", status: 200 }, 0.03);
    const output = registry.render();

    expect(output).toContain("# TYPE drift_http_request_duration_seconds histogram");
    expect(output).toContain('drift_http_request_duration_seconds_count{method="GET",route="/scans",status="200"} 1');
    expect(output).toContain('le="+Inf"');
  });

  it("acumula os buckets cumulativamente", () => {
    registry.observe({ method: "GET", route: "/scans", status: 200 }, 0.03);
    registry.observe({ method: "GET", route: "/scans", status: 200 }, 2.0);
    const output = registry.render();

    // 0.03 s cai no bucket le=0.05; 2.0 s não. Ambos contam em le=2.5.
    expect(output).toContain('le="0.05"} 1');
    expect(output).toContain('le="2.5"} 2');
    expect(output).toContain('le="+Inf"} 2');
  });

  it("separa séries por método, rota e status", () => {
    registry.observe({ method: "GET", route: "/scans", status: 200 }, 0.1);
    registry.observe({ method: "POST", route: "/scans", status: 202 }, 0.1);
    registry.observe({ method: "GET", route: "/scans", status: 500 }, 0.1);

    expect(registry.totalRequests()).toBe(3);
    const output = registry.render();
    expect(output).toContain('method="POST",route="/scans",status="202"');
    expect(output).toContain('method="GET",route="/scans",status="500"');
  });

  it("escapa aspas em rótulos para não gerar exposição malformada", () => {
    registry.observe({ method: "GET", route: '/scans"quebrado', status: 200 }, 0.1);
    expect(registry.render()).toContain('route="/scans\\"quebrado"');
  });
});

describe("correlação de requisição", () => {
  it("propaga o requestId por todo o fluxo assíncrono", async () => {
    await withRequestId("req-abc", async () => {
      expect(currentRequestId()).toBe("req-abc");
      await Promise.resolve();
      // Sobrevive ao await: é isso que AsyncLocalStorage garante e que passar o id por
      // parâmetro em cada função não garantiria sem tocar em toda a cadeia de chamadas.
      expect(currentRequestId()).toBe("req-abc");
    });
  });

  it("isola requisições concorrentes", async () => {
    const observados: (string | undefined)[] = [];

    await Promise.all([
      withRequestId("req-1", async () => {
        await new Promise((resolve) => setTimeout(resolve, 5));
        observados.push(currentRequestId());
      }),
      withRequestId("req-2", () => {
        observados.push(currentRequestId());
        return Promise.resolve();
      }),
    ]);

    expect(observados.sort()).toEqual(["req-1", "req-2"]);
  });

  it("devolve undefined fora de qualquer requisição", () => {
    expect(currentRequestId()).toBeUndefined();
  });
});
