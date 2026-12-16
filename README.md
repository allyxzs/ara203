# ARA 203 · E-mails que Funcionam

![Demonstração do ARA 203](assets/demo.gif)

<p align="center"><img src="assets/logo.svg" width="120" alt="Logo do ARA 203"></p>

> **Assunto, estrutura e tom que geram resposta.** Cole o rascunho e veja, antes de enviar, onde o e-mail perde força — e receba assunto sugerido e versão revisada.

O ARA 203 é um agente **local e privado** da família ARA (Comunicação & Comunidades). Roda só na sua máquina, em `127.0.0.1:2030`, sem rede externa, sem CDN, sem telemetria e sem dependências além do Node 22+ (TypeScript com type stripping nativo). **Nenhum e-mail é enviado** — ele só analisa o rascunho.

## O que ele faz

- **Quatro notas grandes** (0–100): **Assunto** (vago, curto/longo demais, CAIXA ALTA, prazo e números), **Estrutura** (saudação, pedido explícito, prazo, despedida, parágrafos), **Tom** (formal × amigável × direto, absolutos e ordens) e **Legibilidade** (média de palavras por frase, palavras muito longas, tempo de leitura).
- **Assunto sugerido** a partir do objetivo (“ação + tema + prazo”) quando o atual está fraco.
- **Versão revisada determinística**: saudação com nome, suavização de absolutos/ordens, pedido de retorno com prazo e despedida no tom escolhido.
- **Segredos mascarados**: senha, token ou `sk-…` no assunto/corpo são escondidos (`•••`) em toda a saída.
- **Página azul de vidro fosco**: janela de e-mail simulada como herói, chips de tom e números grandes de legibilidade.

![Print da interface](assets/print.png)

![Gráfico das notas da demo](assets/grafico.svg)

## Exemplo conferido (demo)

```console
$ ./bin/ara203 demo
Demo determinística (dados fictícios, referência fixa 2026-12-16)
Assunto original: URGENTE!!!
Corpo original: você nunca responde e eu quero agora a proposta porque o cliente está esperando e ninguém me fala nada sobre os valores nem sobre o prazo de entrega do projeto inteiro

ARA 203 · E-mails que Funcionam — tom amigavel
Assunto 12/100 · Estrutura 30/100 · Tom 22/100 · Legibilidade 62/100 → reescrever antes de enviar
Palavras: 31 · Frases: 1 · Média: 31 palavras/frase · Leitura: ~9s · Segredos mascarados: 0
Achados:
  - assunto curto demais para dizer o tema
  - assunto vago: “URGENTE!!!”
  - exclamações repetidas no assunto
  - sem saudação
  - pedido/ação não está explícito
  - sem prazo
  - sem despedida/agradecimento
  - tom duro: urgente!!!, você nunca, quero agora
  - frases longas (média de 31 palavras)
Sugestões:
  - abra com saudação e o nome da pessoa
  - diga a ação esperada em uma frase própria
  - acrescente um prazo concreto
  - feche agradecendo e assinando
  - troque absolutos e ordens por pedido com prazo
  - mire frases de até ~20 palavras
Assunto sugerido: Confirmar a proposta comercial — retorno até sexta
Versão revisada:
Olá, Marina!

Nas últimas vezes você não conseguiu responder e você consegue me enviar quando puder a proposta porque o cliente está esperando e ninguém me fala nada sobre os valores nem sobre o prazo de entrega do projeto inteiro.

Você consegue me retornar até sexta, por favor?

Obrigado desde já!

Abraço,
```

## Como rodar

Requer Node 22.18+ (zero dependências para instalar).

```console
./bin/ara203 demo                          # demonstração offline
./bin/ara203 analisar exemplo/email.json   # analisa {"assunto","corpo","tom","destinatario","objetivo"}
./bin/ara203 grafico assets/grafico.svg    # regenera o gráfico (determinístico)
./bin/ara203 serve                         # página em http://127.0.0.1:2030
./bin/ara203 --version
make check                                 # testes + gráfico byte a byte + demo + exemplo
```

## API local (JSON)

| Rota | Descrição |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara203","porta":2030}` |
| `GET /api/demo` | notas do e-mail de demonstração |
| `POST /api/analisar` | corpo `{"assunto","corpo","tom","destinatario","objetivo"}` → notas, achados, sugestões, assunto sugerido e versão revisada |

## Testes

12 testes (`node --test tests/*.test.ts`): e-mail bem montado × demo fraca, mascaramento, tom formal, legibilidade, corpo vazio, demo/gráfico determinísticos e servidor (health, demo, POST, rejeições, página). CI em `ubuntu-24.04` roda testes, demo, exemplo e confere o gráfico byte a byte.

## Privacidade e limites honestos

- Análise 100% local: o agente não acessa sua caixa de entrada nem envia e-mail algum.
- As notas são heurísticas de texto em português — um segundo olhar antes de enviar, não uma garantia de resposta.
- A versão revisada é um rascunho: confira nomes, valores e prazos antes de enviar de verdade.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
