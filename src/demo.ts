import { analisar, formatar, type Entrada } from "./nucleo.ts";

// Dados fictícios e fixos: demo determinística e offline.
export const ENTRADA_DEMO: Entrada = {
  assunto: "URGENTE!!!",
  tom: "amigavel",
  destinatario: "Marina",
  objetivo: "Confirmar a proposta comercial",
  corpo: "você nunca responde e eu quero agora a proposta porque o cliente está esperando e ninguém me fala nada sobre os valores nem sobre o prazo de entrega do projeto inteiro",
};

export function demoTexto(): string {
  return "Demo determinística (dados fictícios, referência fixa 2026-12-16)\n" +
    `Assunto original: ${ENTRADA_DEMO.assunto}\nCorpo original: ${ENTRADA_DEMO.corpo}\n\n` +
    formatar(analisar(ENTRADA_DEMO));
}
