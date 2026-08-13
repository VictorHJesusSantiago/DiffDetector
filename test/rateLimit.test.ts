import { describe, expect, it } from "vitest";
import { RateLimiter } from "../src/api/rateLimit.js";

describe("RateLimiter (token bucket)", () => {
  it("permite a rajada até a capacidade e recusa a seguinte", () => {
    const limiter = new RateLimiter({ capacity: 3, refillPerSecond: 1 });
    const now = 1_000_000;

    expect(limiter.check("cliente", now).allowed).toBe(true);
    expect(limiter.check("cliente", now).allowed).toBe(true);
    expect(limiter.check("cliente", now).allowed).toBe(true);

    const recusada = limiter.check("cliente", now);
    expect(recusada.allowed).toBe(false);
    expect(recusada.remaining).toBe(0);
    expect(recusada.retryAfterSeconds).toBeGreaterThanOrEqual(1);
  });

  it("repõe tokens com a passagem do tempo", () => {
    const limiter = new RateLimiter({ capacity: 2, refillPerSecond: 1 });
    const now = 1_000_000;

    limiter.check("cliente", now);
    limiter.check("cliente", now);
    expect(limiter.check("cliente", now).allowed).toBe(false);

    expect(limiter.check("cliente", now + 1000).allowed).toBe(true);
    expect(limiter.check("cliente", now + 1000).allowed).toBe(false);
  });

  it("nunca acumula mais que a capacidade, por mais tempo que passe", () => {
    const limiter = new RateLimiter({ capacity: 2, refillPerSecond: 1 });
    const now = 1_000_000;

    limiter.check("cliente", now);
    expect(limiter.check("cliente", now + 3_600_000).allowed).toBe(true);
    expect(limiter.check("cliente", now + 3_600_000).allowed).toBe(true);
    expect(limiter.check("cliente", now + 3_600_000).allowed).toBe(false);
  });

  it("isola clientes entre si", () => {
    const limiter = new RateLimiter({ capacity: 1, refillPerSecond: 1 });
    const now = 1_000_000;

    expect(limiter.check("cliente-a", now).allowed).toBe(true);
    expect(limiter.check("cliente-a", now).allowed).toBe(false);
    expect(limiter.check("cliente-b", now).allowed).toBe(true);
  });

  it("limita quantos clientes rastreia, para não virar vazamento de memória", () => {
    const limiter = new RateLimiter({ capacity: 1, refillPerSecond: 1, maxClients: 2 });
    const now = 1_000_000;

    limiter.check("a", now);
    limiter.check("b", now);
    limiter.check("c", now);

    expect(limiter.check("a", now).allowed).toBe(true);
    expect(limiter.check("c", now).allowed).toBe(false);
  });
});
