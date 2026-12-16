// main.ts — CLI do ARA 203 · E-mails que Funcionam
//   ara203 demo | analisar <arquivo.json> | grafico [arquivo] | serve | --version
import { readFileSync, writeFileSync } from "node:fs";
import { analisar, formatar, type Entrada } from "./nucleo.ts";
import { demoTexto } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, VERSAO } from "./servidor.ts";

const args = process.argv.slice(2);
const comando = args[0] ?? "ajuda";

if (comando === "--version" || comando === "-v") {
  console.log(`ara203 ${VERSAO}`);
} else if (comando === "demo") {
  process.stdout.write(demoTexto());
} else if (comando === "analisar") {
  if (!args[1]) { console.error("uso: ara203 analisar <arquivo.json>"); process.exit(2); }
  const entrada = JSON.parse(readFileSync(args[1], "utf-8")) as Entrada;
  process.stdout.write(formatar(analisar(entrada)));
} else if (comando === "grafico") {
  if (args[1]) { writeFileSync(args[1], gerarGrafico()); console.log(`gráfico escrito em ${args[1]}`); }
  else process.stdout.write(gerarGrafico());
} else if (comando === "serve") {
  servir();
} else {
  console.log(`ARA 203 · E-mails que Funcionam — assunto, estrutura e tom para e-mails eficazes

Uso:
  ara203 demo                      demonstração determinística offline
  ara203 analisar <arquivo.json>   analisa {"assunto","corpo","tom","destinatario","objetivo"}
  ara203 grafico [saida.svg]       gera o gráfico SVG das notas da demo
  ara203 serve                     página local em http://127.0.0.1:2030
  ara203 --version                 versão

Tudo roda local e privado: nenhum e-mail é enviado.`);
  if (comando !== "ajuda" && comando !== "--help") process.exit(2);
}
