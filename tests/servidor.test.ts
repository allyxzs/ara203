import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { criarServidor } from "../src/servidor.ts";

const servidor = criarServidor();
let base = "";

before(async () => {
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  base = `http://127.0.0.1:${(servidor.address() as AddressInfo).port}`;
});
after(() => servidor.close());

test("health", async () => {
  const r = await (await fetch(`${base}/api/health`)).json() as Record<string, unknown>;
  assert.deepEqual(r, { ok: true, agente: "ara203", porta: 2030 });
});

test("demo da API", async () => {
  const r = await (await fetch(`${base}/api/demo`)).json() as Record<string, unknown>;
  assert.equal(r.tom, "amigavel");
  assert.ok(typeof r.assuntoSugerido === "string");
});

test("POST analisar", async () => {
  const resp = await fetch(`${base}/api/analisar`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ assunto: "Confirmar reunião de quinta", tom: "direto",
      corpo: "Olá! Você pode confirmar a reunião de quinta? Obrigado." }),
  });
  const r = await resp.json() as Record<string, number>;
  assert.equal(resp.status, 200);
  assert.ok(r.estrutura >= 70);
});

test("rejeita GET no analisar e JSON ruim", async () => {
  assert.equal((await fetch(`${base}/api/analisar`)).status, 405);
  const ruim = await fetch(`${base}/api/analisar`, { method: "POST", body: "{quebrado" });
  assert.equal(ruim.status, 400);
});

test("página é a janela de e-mail azul", async () => {
  const html = await (await fetch(`${base}/`)).text();
  assert.match(html, /E-mails que Funcionam/);
  assert.match(html, /janela/);
  assert.match(html, /chip/);
});
