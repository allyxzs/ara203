// nucleo.ts — análise de e-mail: assunto, estrutura, tom e legibilidade.
// Tudo local e determinístico; segredos são mascarados, nunca ecoados.

export interface Entrada {
  assunto?: string;
  corpo?: string;
  tom?: string; // formal | amigavel | direto
  destinatario?: string;
  objetivo?: string;
}

export interface Resultado {
  tom: string;
  assuntoNota: number;
  estrutura: number;
  tomNota: number;
  legibilidade: number;
  veredito: string;
  palavras: number;
  frases: number;
  mediaPalavrasFrase: number;
  tempoLeituraSeg: number;
  achados: string[];
  sugestoes: string[];
  assuntoSugerido: string;
  revisado: string;
  segredosMascarados: number;
}

export function mascarar(texto: string): { texto: string; mascarados: number } {
  let n = 0;
  let t = texto.replace(/\b(senha|token|api[_-]?key|segredo|secret)\s*[:=]\s*\S+/gi, (m) => {
    n++;
    const i = Math.max(m.indexOf(":"), m.indexOf("="));
    return m.slice(0, i + 1) + " •••";
  });
  t = t.replace(/\bsk-[A-Za-z0-9_-]{8,}\b/g, () => { n++; return "•••"; });
  t = t.replace(/\bbearer\s+[A-Za-z0-9._-]{8,}/gi, () => { n++; return "Bearer •••"; });
  return { texto: t, mascarados: n };
}

const limitar = (v: number): number => Math.max(0, Math.min(100, Math.round(v)));
const contem = (texto: string, termos: string[]): string[] => termos.filter((t) => texto.includes(t));

const ASSUNTOS_VAGOS = ["oi", "ajuda", "urgente", "dúvida", "duvida", "pergunta", "informação", "informacao", "email", "e-mail", "teste"];
const SAUDACOES = ["prezado", "prezada", "olá", "ola", "bom dia", "boa tarde", "boa noite", "caro ", "cara "];
const DESPEDIDAS = ["atenciosamente", "abraço", "abraco", "obrigado", "obrigada", "agradeço", "agradeco", "cordialmente", "até logo", "ate logo"];
const PEDIDOS = ["poderia", "pode ", "consegue", "solicito", "peço", "peco", "preciso que", "você pode", "voce pode", "favor"];
const PRAZOS = ["hoje", "amanhã", "amanha", "segunda", "terça", "terca", "quarta", "quinta", "sexta", "até o dia", "ate o dia"];
const DUROS = ["urgente!!!", "você nunca", "voce nunca", "você sempre", "voce sempre", "absurdo", "inaceitável", "inaceitavel", "quero agora"];
const FORMAIS = ["prezado", "prezada", "atenciosamente", "cordialmente", "solicito", "venho por meio"];
const INFORMAIS = ["oi!", "valeu", "beleza", "kkk", "tá ", "ta ", "pra ", "pro "];

function maiusculasExcessivas(texto: string): boolean {
  const letras = [...texto].filter((c) => /\p{L}/u.test(c));
  if (letras.length < 10) return false;
  const maiusculas = letras.filter((c) => c === c.toUpperCase() && c !== c.toLowerCase()).length;
  return (maiusculas * 100) / letras.length > 60;
}

export function sugerirAssunto(e: Entrada, corpoLimpo: string): string {
  const objetivo = (e.objetivo ?? "").trim();
  if (objetivo) {
    const base = objetivo.charAt(0).toUpperCase() + objetivo.slice(1);
    return /prazo|até|ate/i.test(base) ? base : `${base} — retorno até sexta`;
  }
  const primeira = corpoLimpo.split(/[.!?\n]/).map((s) => s.trim()).find((s) => s.length >= 12);
  if (primeira) {
    const curta = primeira.length > 58 ? primeira.slice(0, 57).trimEnd() + "…" : primeira;
    return curta.charAt(0).toUpperCase() + curta.slice(1);
  }
  return "Pedido de retorno — próximos passos";
}

export function analisar(e: Entrada): Resultado {
  const tom = ["formal", "amigavel", "direto"].includes((e.tom ?? "").toLowerCase())
    ? (e.tom as string).toLowerCase() : "amigavel";
  const assuntoBruto = (e.assunto ?? "").trim();
  const { texto: assunto, mascarados: m1 } = mascarar(assuntoBruto);
  const { texto: corpo, mascarados: m2 } = mascarar((e.corpo ?? "").trim());
  const mascarados = m1 + m2;
  const baixo = corpo.toLowerCase();
  const assuntoBaixo = assunto.toLowerCase();
  const palavrasLista = corpo.split(/\s+/).filter(Boolean);
  const palavras = corpo ? palavrasLista.length : 0;
  const frases = Math.max(corpo ? 1 : 0, (corpo.match(/[.!?]/g) ?? []).length);
  const media = frases ? Math.round((palavras / frases) * 10) / 10 : 0;
  const paragrafos = corpo ? corpo.split(/\n\s*\n/).filter((p) => p.trim()).length : 0;

  const achados: string[] = [];
  const sugestoes: string[] = [];

  // Assunto
  let assuntoNota = 78;
  if (!assunto) {
    assuntoNota = 5;
    achados.push("sem assunto");
    sugestoes.push("escreva um assunto com ação + tema + prazo");
  } else {
    if (assunto.length < 12) { assuntoNota -= 26; achados.push("assunto curto demais para dizer o tema"); }
    if (assunto.length > 70) { assuntoNota -= 18; achados.push("assunto longo demais (corta no celular)"); }
    if (ASSUNTOS_VAGOS.includes(assuntoBaixo.replace(/[!?.]/g, "").trim())) {
      assuntoNota -= 30; achados.push(`assunto vago: “${assunto}”`);
    }
    if (maiusculasExcessivas(assunto)) { assuntoNota -= 20; achados.push("assunto em CAIXA ALTA"); }
    if (/!{2,}/.test(assunto)) { assuntoNota -= 10; achados.push("exclamações repetidas no assunto"); }
    if (contem(assuntoBaixo, PRAZOS).length) assuntoNota += 10;
    if (/\d/.test(assunto)) assuntoNota += 6;
  }

  // Estrutura
  let estrutura = 30;
  const temSaudacao = contem(baixo, SAUDACOES).length > 0;
  const temPedido = contem(baixo, PEDIDOS).length > 0 || corpo.includes("?");
  const temPrazo = contem(baixo, PRAZOS).length > 0;
  const temDespedida = contem(baixo, DESPEDIDAS).length > 0;
  if (temSaudacao) estrutura += 18; else { achados.push("sem saudação"); sugestoes.push("abra com saudação e o nome da pessoa"); }
  if (temPedido) estrutura += 22; else { achados.push("pedido/ação não está explícito"); sugestoes.push("diga a ação esperada em uma frase própria"); }
  if (temPrazo) estrutura += 16; else { achados.push("sem prazo"); sugestoes.push("acrescente um prazo concreto"); }
  if (temDespedida) estrutura += 14; else { achados.push("sem despedida/agradecimento"); sugestoes.push("feche agradecendo e assinando"); }
  if (paragrafos >= 2) estrutura += 8;
  else if (palavras > 90) { achados.push("bloco único de texto"); sugestoes.push("quebre em parágrafos: contexto, pedido, prazo"); }
  if (palavras > 320) { estrutura -= 14; achados.push("e-mail muito longo para um pedido simples"); }

  // Tom
  let tomNota = 76;
  const duros = contem(baixo + " " + assuntoBaixo, DUROS);
  if (duros.length) {
    tomNota -= 18 * duros.length;
    achados.push("tom duro: " + duros.join(", "));
    sugestoes.push("troque absolutos e ordens por pedido com prazo");
  }
  if (maiusculasExcessivas(corpo)) { tomNota -= 18; achados.push("corpo em CAIXA ALTA (parece grito)"); }
  if (tom === "formal" && contem(baixo, INFORMAIS).length >= 2) {
    tomNota -= 20; achados.push("informalidades num e-mail formal");
    sugestoes.push("troque gírias/abreviações pela forma completa");
  }
  if (tom === "formal" && contem(baixo, FORMAIS).length) tomNota += 12;
  if (tom === "amigavel" && (baixo.includes("obrigad") || baixo.includes("por favor"))) tomNota += 12;
  if (tom === "direto" && palavras > 0 && palavras <= 90 && temPedido) tomNota += 14;
  if (tom === "direto" && palavras > 200) { tomNota -= 16; achados.push("longo demais para o tom direto"); }

  // Legibilidade
  let legibilidade = 88;
  if (media > 26) { legibilidade -= 26; achados.push(`frases longas (média de ${media} palavras)`); sugestoes.push("mire frases de até ~20 palavras"); }
  else if (media > 20) legibilidade -= 12;
  const longas = palavrasLista.filter((p) => p.replace(/[^\p{L}]/gu, "").length >= 13).length;
  if (palavras && longas / palavras > 0.12) { legibilidade -= 12; achados.push("muitas palavras muito longas"); }
  if (!corpo) { legibilidade = 0; estrutura = 0; tomNota = 0; achados.push("corpo vazio"); }

  if (mascarados > 0) {
    achados.push("segredo detectado e mascarado na saída");
    sugestoes.push("não envie senha/token por e-mail; use um cofre de senhas");
  }
  if (!achados.length) achados.push("nenhum problema detectado");
  if (!sugestoes.length) sugestoes.push("pode enviar como está");

  assuntoNota = limitar(assuntoNota); estrutura = limitar(estrutura);
  tomNota = limitar(tomNota); legibilidade = limitar(legibilidade);
  const mediaNotas = (assuntoNota + estrutura + tomNota + legibilidade) / 4;
  const veredito = !corpo ? "nada para analisar ainda"
    : mediaNotas >= 78 ? "pronto para enviar"
    : mediaNotas >= 58 ? "quase lá — ajuste os pontos abaixo"
    : "reescrever antes de enviar";

  const assuntoSugerido = assuntoNota >= 75 && assunto ? assunto : sugerirAssunto(e, corpo);
  return {
    tom, assuntoNota, estrutura, tomNota, legibilidade, veredito,
    palavras, frases, mediaPalavrasFrase: media,
    tempoLeituraSeg: Math.max(corpo ? 3 : 0, Math.round((palavras / 200) * 60)),
    achados, sugestoes, assuntoSugerido,
    revisado: revisar(e, corpo, tom, temSaudacao, temDespedida, temPrazo),
    segredosMascarados: mascarados,
  };
}

const SUAVIZACOES: Array<[string, string]> = [
  ["você nunca responde", "nas últimas vezes você não conseguiu responder"],
  ["você nunca", "nas últimas vezes você não conseguiu"],
  ["voce nunca", "nas últimas vezes você não conseguiu"],
  ["você sempre", "com frequência você"],
  ["voce sempre", "com frequência você"],
  ["eu quero agora", "você consegue me enviar quando puder"],
  ["quero agora", "você consegue me enviar quando puder"],
  ["urgente!!!", "prioritário, por favor"],
];

export function revisar(e: Entrada, corpoLimpo: string, tom: string,
                        temSaudacao: boolean, temDespedida: boolean, temPrazo: boolean): string {
  if (!corpoLimpo) return "";
  let corpo = corpoLimpo.replace(/!{2,}/g, "!");
  if (maiusculasExcessivas(corpo)) corpo = corpo.toLowerCase();
  for (const [de, para] of SUAVIZACOES) {
    const i = corpo.toLowerCase().indexOf(de);
    if (i >= 0) corpo = corpo.slice(0, i) + para + corpo.slice(i + de.length);
  }
  corpo = corpo.charAt(0).toUpperCase() + corpo.slice(1);
  if (!/[.!?]$/.test(corpo)) corpo += ".";
  const dest = mascarar((e.destinatario ?? "").trim()).texto;
  const partes: string[] = [];
  if (!temSaudacao) {
    partes.push(tom === "formal"
      ? `Prezado(a)${dest ? " " + dest : ""},`
      : `Olá${dest ? ", " + dest : ""}!`);
  }
  partes.push(corpo);
  if (!temPrazo) partes.push("Você consegue me retornar até sexta, por favor?");
  if (!temDespedida) {
    partes.push(tom === "formal" ? "Agradeço desde já.\n\nAtenciosamente," : "Obrigado desde já!\n\nAbraço,");
  }
  return partes.join("\n\n");
}

export function formatar(r: Resultado): string {
  const linhas = [
    `ARA 203 · E-mails que Funcionam — tom ${r.tom}`,
    `Assunto ${r.assuntoNota}/100 · Estrutura ${r.estrutura}/100 · Tom ${r.tomNota}/100 · Legibilidade ${r.legibilidade}/100 → ${r.veredito}`,
    `Palavras: ${r.palavras} · Frases: ${r.frases} · Média: ${r.mediaPalavrasFrase} palavras/frase · Leitura: ~${r.tempoLeituraSeg}s · Segredos mascarados: ${r.segredosMascarados}`,
    "Achados:", ...r.achados.map((a) => `  - ${a}`),
    "Sugestões:", ...r.sugestoes.map((s) => `  - ${s}`),
    `Assunto sugerido: ${r.assuntoSugerido}`,
    "Versão revisada:", r.revisado,
  ];
  return linhas.join("\n") + "\n";
}
