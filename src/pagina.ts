// pagina.ts — azul vidro fosco, janela de e-mail como herói,
// chips de tom e números grandes de legibilidade.
export function paginaHtml(): string {
  return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 203 · E-mails que Funcionam</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;color:#eaf6ff;background:#020b16;
background-image:radial-gradient(800px 460px at 15% -10%,rgba(56,189,248,.30),transparent 60%),radial-gradient(700px 520px at 110% 110%,rgba(99,102,241,.28),transparent 60%)}
header{display:flex;justify-content:space-between;align-items:center;padding:22px 34px;max-width:1280px;margin:auto}
.logo{display:flex;gap:14px;align-items:center}.bolha{width:46px;height:46px;border-radius:16px;background:linear-gradient(135deg,#38bdf8,#6366f1);display:grid;place-items:center;font-weight:900;box-shadow:0 0 34px rgba(56,189,248,.5)}
h1{font-size:22px;margin:0}h1 small{display:block;color:#8fb6d9;font-weight:500;font-size:13px;margin-top:2px}
.selo{border:1px solid rgba(56,189,248,.45);color:#7dd3fc;border-radius:999px;padding:7px 14px;font-size:12px}
main{display:grid;grid-template-columns:1.25fr .9fr;gap:22px;padding:6px 34px 34px;max-width:1280px;margin:auto}
@media(max-width:940px){main{grid-template-columns:1fr}}
.janela{background:rgba(147,197,253,.08);border:1px solid rgba(147,197,253,.22);border-radius:26px;backdrop-filter:blur(20px);overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.45)}
.barra{display:flex;gap:8px;align-items:center;padding:14px 18px;background:rgba(255,255,255,.05);border-bottom:1px solid rgba(255,255,255,.08)}
.ponto{width:12px;height:12px;border-radius:50%}.barra span{margin-left:8px;color:#8fb6d9;font-size:13px}
.corpo-janela{padding:22px}
label{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#8fb6d9}
input,textarea{width:100%;margin:7px 0 15px;background:rgba(2,12,24,.55);border:1px solid rgba(147,197,253,.25);border-radius:14px;color:#fff;padding:13px 15px;font-size:16px}
textarea{min-height:170px;resize:vertical;line-height:1.55}
.chips{display:flex;gap:9px;margin:8px 0 18px}.chip{border:1px solid rgba(147,197,253,.35);background:rgba(255,255,255,.04);color:#dbeafe;border-radius:999px;padding:9px 18px;cursor:pointer;font-size:14px}
.chip.ativo{background:linear-gradient(90deg,#38bdf8,#6366f1);border-color:transparent;font-weight:800}
button.acao{width:100%;border:0;border-radius:999px;padding:16px;font-size:16px;font-weight:900;background:linear-gradient(90deg,#38bdf8,#6366f1);color:#fff;cursor:pointer}
.painel{display:flex;flex-direction:column;gap:16px}
.numeros{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.numero{background:rgba(147,197,253,.08);border:1px solid rgba(147,197,253,.20);border-radius:24px;padding:18px;backdrop-filter:blur(18px)}
.numero b{font-size:52px;line-height:1;background:linear-gradient(90deg,#7dd3fc,#a5b4fc);-webkit-background-clip:text;background-clip:text;color:transparent}
.numero p{margin:6px 0 0;color:#8fb6d9;font-size:13px}
.cartao{background:rgba(147,197,253,.08);border:1px solid rgba(147,197,253,.20);border-radius:24px;padding:20px;backdrop-filter:blur(18px)}
#veredito{font-size:23px;font-weight:800;margin:0 0 8px}
#assunto-sugerido{color:#7dd3fc;font-weight:700}
#revisado{white-space:pre-wrap;line-height:1.6;background:rgba(56,189,248,.10);border:1px solid rgba(56,189,248,.35);border-radius:16px;padding:15px}
ul{line-height:1.65;color:#c7e3f7;padding-left:19px;margin:8px 0}
footer{color:#6d93b5;text-align:center;padding:0 20px 28px;font-size:13px}
</style></head><body>
<header><div class="logo"><div class="bolha">203</div><h1>E-mails que Funcionam<small>assunto, estrutura e tom que geram resposta</small></h1></div><span class="selo">local · privado · 127.0.0.1:2030</span></header>
<main>
<section class="janela">
<div class="barra"><i class="ponto" style="background:#f87171"></i><i class="ponto" style="background:#fbbf24"></i><i class="ponto" style="background:#34d399"></i><span>Nova mensagem — rascunho local, nada é enviado</span></div>
<div class="corpo-janela">
<label>Para</label><input id="destinatario" value="Marina">
<label>Assunto</label><input id="assunto" value="URGENTE!!!">
<label>Tom desejado</label><div class="chips" id="tons"></div>
<label>Mensagem</label><textarea id="corpo">você nunca responde e eu quero agora a proposta porque o cliente está esperando e ninguém me fala nada sobre os valores nem sobre o prazo de entrega do projeto inteiro</textarea>
<button class="acao" id="analisar">Analisar e revisar</button>
</div></section>
<section class="painel">
<div class="numeros">
<div class="numero"><b id="n-assunto">–</b><p>Assunto</p></div>
<div class="numero"><b id="n-estrutura">–</b><p>Estrutura</p></div>
<div class="numero"><b id="n-tom">–</b><p>Tom</p></div>
<div class="numero"><b id="n-legibilidade">–</b><p>Legibilidade</p></div>
</div>
<div class="cartao">
<p id="veredito">Toque em analisar</p>
<p>Assunto sugerido: <span id="assunto-sugerido">—</span></p>
<div id="revisado">A versão revisada aparece aqui.</div>
<ul id="sugestoes"></ul>
</div>
</section>
</main>
<footer>Nada sai da sua máquina e nenhum e-mail é enviado. Senhas e tokens são mascarados na saída.</footer>
<script>
let tom="amigavel";
const tons=[["formal","Formal"],["amigavel","Amigável"],["direto","Direto"]];
const caixa=document.getElementById("tons");
tons.forEach(([valor,rotulo])=>{const b=document.createElement("button");b.className="chip"+(valor===tom?" ativo":"");b.textContent=rotulo;b.dataset.valor=valor;
b.onclick=()=>{tom=valor;document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("ativo",c.dataset.valor===valor))};caixa.appendChild(b)});
async function analisar(){
 const r=await fetch("/api/analisar",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
  assunto:document.getElementById("assunto").value,corpo:document.getElementById("corpo").value,
  tom,destinatario:document.getElementById("destinatario").value})});
 const d=await r.json();
 document.getElementById("n-assunto").textContent=d.assuntoNota;
 document.getElementById("n-estrutura").textContent=d.estrutura;
 document.getElementById("n-tom").textContent=d.tomNota;
 document.getElementById("n-legibilidade").textContent=d.legibilidade;
 document.getElementById("veredito").textContent=d.veredito+" · leitura ~"+d.tempoLeituraSeg+"s";
 document.getElementById("assunto-sugerido").textContent=d.assuntoSugerido;
 document.getElementById("revisado").textContent=d.revisado||"—";
 document.getElementById("sugestoes").innerHTML=d.sugestoes.map(s=>"<li>"+s+"</li>").join("");
}
document.getElementById("analisar").onclick=analisar;analisar();
</script></body></html>`;
}
