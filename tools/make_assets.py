#!/usr/bin/env python3
"""Gera logo.svg, print.png e demo.gif do ARA 203 (PIL, offline)."""
import os

from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets")
os.makedirs(RAIZ, exist_ok=True)
FUNDO, AZUL, INDIGO, TEXTO, MUTED = (2, 11, 22), (56, 189, 248), (99, 102, 241), (234, 246, 255), (143, 182, 217)


def fonte(tamanho, negrito=False):
    caminho = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if negrito else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    return ImageFont.truetype(caminho, tamanho) if os.path.exists(caminho) else ImageFont.load_default()


def logo():
    svg = """<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#6366f1"/></linearGradient></defs>
<rect x="14" y="14" width="212" height="212" rx="52" fill="#04101f"/>
<rect x="38" y="66" width="164" height="108" rx="18" fill="url(#g)"/>
<path d="M42 78l78 56 78-56" fill="none" stroke="#eaf6ff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
"""
    with open(os.path.join(RAIZ, "logo.svg"), "w", encoding="utf-8") as f:
        f.write(svg)


def tela(progresso=1.0):
    img = Image.new("RGB", (1200, 760), FUNDO)
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(90, 0, -6):
        d.ellipse([120 - i * 3, -i * 3, 120 + i * 3, i * 3], fill=(56, 189, 248, 4))
        d.ellipse([1120 - i * 3, 760 - i * 3, 1120 + i * 3, 760 + i * 3], fill=(99, 102, 241, 4))
    d.rounded_rectangle([36, 30, 96, 90], 18, fill=AZUL)
    d.text((66, 60), "203", font=fonte(24, True), fill=(255, 255, 255), anchor="mm")
    d.text((112, 38), "E-mails que Funcionam", font=fonte(30, True), fill=TEXTO)
    d.text((112, 74), "assunto, estrutura e tom que geram resposta", font=fonte(18), fill=MUTED)
    d.rounded_rectangle([900, 38, 1164, 82], 22, outline=(56, 140, 190))
    d.text((1032, 60), "local · privado · 2030", font=fonte(17), fill=(125, 211, 252), anchor="mm")
    # janela de e-mail (herói)
    d.rounded_rectangle([36, 120, 700, 700], 26, fill=(147, 197, 253, 22), outline=(147, 197, 253, 60))
    for i, cor in enumerate([(248, 113, 113), (251, 191, 36), (52, 211, 153)]):
        d.ellipse([60 + i * 30, 140, 76 + i * 30, 156], fill=cor)
    d.text((160, 148), "Nova mensagem — rascunho local", font=fonte(17), fill=MUTED, anchor="lm")
    d.line([36, 176, 700, 176], fill=(255, 255, 255, 30))
    d.text((64, 196), "PARA", font=fonte(14, True), fill=MUTED)
    d.rounded_rectangle([64, 220, 672, 272], 14, fill=(2, 12, 24, 150), outline=(147, 197, 253, 60))
    d.text((84, 246), "Marina", font=fonte(21), fill=TEXTO, anchor="lm")
    d.text((64, 292), "ASSUNTO", font=fonte(14, True), fill=MUTED)
    d.rounded_rectangle([64, 316, 672, 368], 14, fill=(2, 12, 24, 150), outline=(147, 197, 253, 60))
    d.text((84, 342), "URGENTE!!!", font=fonte(21, True), fill=(248, 180, 180), anchor="lm")
    for i, rotulo in enumerate(["Formal", "Amigável", "Direto"]):
        x = 64 + i * 150
        ativo = i == 1
        d.rounded_rectangle([x, 392, x + 134, 440], 24, fill=AZUL if ativo else (255, 255, 255, 16), outline=(147, 197, 253, 80))
        d.text((x + 67, 416), rotulo, font=fonte(18, ativo), fill=(255, 255, 255) if ativo else TEXTO, anchor="mm")
    d.rounded_rectangle([64, 462, 672, 598], 14, fill=(2, 12, 24, 150), outline=(147, 197, 253, 60))
    d.multiline_text((84, 480), "você nunca responde e eu quero agora\na proposta porque o cliente está\nesperando…", font=fonte(21), fill=TEXTO, spacing=8)
    d.rounded_rectangle([64, 620, 672, 676], 28, fill=AZUL)
    d.text((368, 648), "Analisar e revisar", font=fonte(22, True), fill=(255, 255, 255), anchor="mm")
    # números grandes
    notas = [(12, "Assunto"), (30, "Estrutura"), (22, "Tom"), (62, "Legibilidade")]
    for i, (valor, rotulo) in enumerate(notas):
        x = 728 + (i % 2) * 222
        y = 120 + (i // 2) * 168
        d.rounded_rectangle([x, y, x + 206, y + 152], 24, fill=(147, 197, 253, 22), outline=(147, 197, 253, 55))
        d.text((x + 24, y + 18), str(int(valor * progresso)), font=fonte(58, True), fill=(125, 211, 252))
        d.text((x + 24, y + 104), rotulo, font=fonte(18), fill=MUTED)
    d.rounded_rectangle([728, 472, 1164, 700], 24, fill=(147, 197, 253, 22), outline=(147, 197, 253, 55))
    d.text((756, 496), "reescrever antes de enviar", font=fonte(24, True), fill=TEXTO)
    d.text((756, 540), "Assunto sugerido:", font=fonte(18), fill=MUTED)
    sugerido = "Confirmar a proposta comercial\n— retorno até sexta"
    d.multiline_text((756, 570), sugerido[:int(len(sugerido) * progresso)], font=fonte(21, True), fill=(125, 211, 252), spacing=7)
    return img


def main():
    logo()
    tela(1.0).save(os.path.join(RAIZ, "print.png"))
    quadros = [tela(p / 11).resize((800, 507)) for p in range(12)]
    quadros += [quadros[-1]] * 6
    quadros[0].save(os.path.join(RAIZ, "demo.gif"), save_all=True, append_images=quadros[1:],
                    duration=130, loop=0, optimize=True)
    print("assets do ara203 gerados em", RAIZ)


if __name__ == "__main__":
    main()
