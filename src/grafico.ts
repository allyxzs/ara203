import { analisar } from "./nucleo.ts";
import { ENTRADA_DEMO } from "./demo.ts";

// Gráfico SVG das quatro notas da demo. Determinístico byte a byte.
export function gerarGrafico(): string {
  const r = analisar(ENTRADA_DEMO);
  const barras: Array<[string, number, string]> = [
    ["Assunto", r.assuntoNota, "#38bdf8"],
    ["Estrutura", r.estrutura, "#60a5fa"],
    ["Tom", r.tomNota, "#818cf8"],
    ["Legibilidade", r.legibilidade, "#22d3ee"],
  ];
  const linhas = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="400" viewBox="0 0 720 400">`,
    `<rect width="720" height="400" rx="24" fill="#04101f"/>`,
    `<text x="36" y="52" font-family="sans-serif" font-size="24" font-weight="700" fill="#eaf6ff">ARA 203 · E-mails que Funcionam</text>`,
    `<text x="36" y="80" font-family="sans-serif" font-size="14" fill="#8fb6d9">Notas do e-mail de demonstração (assunto “URGENTE!!!”)</text>`,
  ];
  barras.forEach(([rotulo, valor, cor], i) => {
    const y = 122 + i * 62;
    linhas.push(
      `<text x="36" y="${y + 4}" font-family="sans-serif" font-size="15" fill="#eaf6ff">${rotulo}</text>`,
      `<rect x="170" y="${y - 14}" width="460" height="22" rx="11" fill="#0b2239"/>`,
      `<rect x="170" y="${y - 14}" width="${Math.round(valor * 460 / 100)}" height="22" rx="11" fill="${cor}"/>`,
      `<text x="684" y="${y + 4}" font-family="sans-serif" font-size="16" font-weight="700" fill="${cor}" text-anchor="end">${valor}</text>`,
    );
  });
  linhas.push(
    `<text x="36" y="378" font-family="sans-serif" font-size="13" fill="#8fb6d9">Veredito: ${r.veredito} · gerado pelo próprio ara203 (comando grafico)</text>`,
    `</svg>`,
  );
  return linhas.join("\n") + "\n";
}
