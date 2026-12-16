import { createServer, type Server } from "node:http";
import { analisar, type Entrada } from "./nucleo.ts";
import { ENTRADA_DEMO } from "./demo.ts";
import { paginaHtml } from "./pagina.ts";

export const PORTA_PADRAO = 2030;
export const VERSAO = "1.0.0";

function json(res: import("node:http").ServerResponse, status: number, valor: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(valor));
}

// Servidor local testável (sem escutar até chamarem listen).
export function criarServidor(): Server {
  return createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    if (url.pathname === "/" && req.method === "GET") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(paginaHtml());
    } else if (url.pathname === "/api/health") {
      json(res, 200, { ok: true, agente: "ara203", porta: PORTA_PADRAO });
    } else if (url.pathname === "/api/demo") {
      json(res, 200, analisar(ENTRADA_DEMO));
    } else if (url.pathname === "/api/analisar") {
      if (req.method !== "POST") { json(res, 405, { erro: "use POST" }); return; }
      const partes: Buffer[] = [];
      let tamanho = 0;
      req.on("data", (p: Buffer) => { tamanho += p.length; if (tamanho <= 65536) partes.push(p); });
      req.on("end", () => {
        try {
          const entrada = JSON.parse(Buffer.concat(partes).toString("utf-8")) as Entrada;
          json(res, 200, analisar(entrada));
        } catch {
          json(res, 400, { erro: "JSON inválido" });
        }
      });
    } else {
      json(res, 404, { erro: "rota não encontrada" });
    }
  });
}

export function servir(porta: number = PORTA_PADRAO): Server {
  const servidor = criarServidor();
  servidor.listen(porta, "127.0.0.1", () => {
    console.log(`ARA 203 · E-mails que Funcionam em http://127.0.0.1:${porta} (Ctrl+C para parar)`);
  });
  return servidor;
}
