import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, mascarar } from "../src/nucleo.ts";
import { demoTexto, ENTRADA_DEMO } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("e-mail bem montado pontua alto", () => {
  const r = analisar({
    assunto: "Confirmar proposta comercial até sexta",
    tom: "amigavel", destinatario: "Marina",
    corpo: "Olá, Marina!\n\nVocê consegue confirmar os valores da proposta comercial? Preciso fechar com o cliente até sexta.\n\nObrigado desde já!\n\nAbraço,",
  });
  assert.ok(r.assuntoNota >= 75, `assunto ${r.assuntoNota}`);
  assert.ok(r.estrutura >= 90, `estrutura ${r.estrutura}`);
  assert.equal(r.veredito, "pronto para enviar");
});

test("demo fraca pontua baixo e sugere assunto", () => {
  const r = analisar(ENTRADA_DEMO);
  assert.ok(r.assuntoNota < 50);
  assert.ok(r.tomNota < 70);
  assert.match(r.assuntoSugerido, /Confirmar a proposta comercial/);
  assert.match(r.revisado, /Olá, Marina!/);
  assert.ok(!r.revisado.toLowerCase().includes("você nunca"));
});

test("mascaramento de segredos", () => {
  const { texto, mascarados } = mascarar("senha: abc123 e token sk-1234567890abcdef");
  assert.equal(mascarados, 2);
  assert.ok(!texto.includes("abc123") && !texto.includes("sk-1234"));
  const r = analisar({ assunto: "acesso", corpo: "segue a senha: segredo123 para entrar" });
  assert.equal(r.segredosMascarados, 1);
  assert.ok(!r.revisado.includes("segredo123"));
});

test("tom formal penaliza informalidade", () => {
  const r = analisar({ assunto: "Solicitação de documentos do contrato", tom: "formal",
    corpo: "Oi! Valeu, tá beleza pra gente fechar isso aí rapidinho, né?" });
  assert.ok(r.achados.some((a) => a.includes("informalidades")));
});

test("frases longas derrubam legibilidade", () => {
  const longa = analisar({ assunto: "Assunto razoável aqui", corpo: Array(40).fill("palavra").join(" ") + "." });
  const curta = analisar({ assunto: "Assunto razoável aqui", corpo: "Frase curta. Outra frase curta. Mais uma." });
  assert.ok(longa.legibilidade < curta.legibilidade);
});

test("corpo vazio zera notas", () => {
  const r = analisar({});
  assert.equal(r.legibilidade, 0);
  assert.equal(r.revisado, "");
});

test("demo e gráfico determinísticos", () => {
  assert.equal(demoTexto(), demoTexto());
  assert.match(demoTexto(), /ARA 203/);
  assert.equal(gerarGrafico(), gerarGrafico());
  assert.ok(gerarGrafico().startsWith("<svg"));
});
