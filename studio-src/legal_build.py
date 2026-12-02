#!/usr/bin/env python3
"""Genera el aviso legal y la política de privacidad de las dos webs a partir de
studio-src/legal/*.md (fuente única, en castellano):

  studio/aviso-legal.html, studio/privacidad.html  -> studio.cor.homes/aviso-legal, /privacidad
  app/server/legal.mjs                              -> cor.homes/aviso-legal, /privacidad

Uso: python3 studio-src/legal_build.py   (requiere el paquete `markdown`)
"""
import json
from pathlib import Path

import markdown

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'studio-src' / 'legal'

PAGES = {
    'aviso-legal': ('Aviso legal', 'Aviso legal de COR HOMES y COR STUDIO, marcas de TOT ILLUSION SL.'),
    'privacidad': ('Política de privacidad', 'Cómo tratan tus datos COR HOMES y COR STUDIO (TOT ILLUSION SL).'),
    'cookies': ('Política de cookies', 'Qué cookies usan cor.homes y studio.cor.homes y cómo cambiar tu elección.'),
}

CSS = (
    '.legal{max-width:760px;padding-top:24px;padding-bottom:64px;line-height:1.7}'
    '.legal h1{font-family:var(--serif);font-weight:400;font-size:clamp(34px,4vw,48px);margin:24px 0 8px}'
    '.legal h2{font-family:var(--serif);font-weight:400;font-size:24px;margin:40px 0 8px}'
    '.legal table{width:100%;border-collapse:collapse;font-size:15px;margin:16px 0}'
    '.legal th,.legal td{text-align:left;vertical-align:top;border-bottom:1px solid var(--line);padding:10px 8px}'
)


def html_of(name):
    return markdown.markdown((SRC / f'{name}.md').read_text(encoding='utf-8'), extensions=['tables'])


def studio_page(name, title, desc, body):
    return f'''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | COR STUDIO</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="https://www.studio.cor.homes/{name}">
<meta name="theme-color" content="#3F5F4A">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Prata&family=Fraunces:opsz,wght@9..144,400;9..144,500&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="icon" href="/logo/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
<style>{CSS}</style>
</head>
<body>

<div class="topbar"><header class="wrap site-header">
<a class="logo" href="/" aria-label="COR STUDIO, inicio"><img src="/logo/isotipo-cor-studio-blanco.svg" alt="COR STUDIO" width="44" height="44"><b>COR STUDIO</b><small>BY COR HOMES</small></a>
<nav class="nav">
<a href="/">Inicio</a>
<a href="/blog/">Blog</a>
<a class="btn btn-dark" href="/presupuesto">Pide presupuesto</a>
</nav>
</header></div>

<main class="wrap legal">
{body}
</main>

<footer class="wrap site-footer">
<span>COR STUDIO · una línea de <a href="https://cor.homes">COR HOMES</a></span>
<span><a href="/aviso-legal">Aviso legal</a> · <a href="/privacidad">Política de privacidad</a> · <a href="/cookies">Cookies</a></span>
<span><a href="https://www.instagram.com/corstudio.homes/" target="_blank" rel="noopener">Instagram ↗</a> · <a href="https://www.facebook.com/profile.php?id=61596759945544" target="_blank" rel="noopener">Facebook ↗</a></span>
</footer>
<script src="/cookies.js" defer></script><script src="/wa.js" data-brand="studio" defer></script>
</body>
</html>
'''


def main():
    bodies = {}
    for name, (title, desc) in PAGES.items():
        body = html_of(name)
        bodies[name] = body
        (ROOT / 'studio' / f'{name}.html').write_text(studio_page(name, title, desc, body), encoding='utf-8')
    mjs = ['// Generado por studio-src/legal_build.py a partir de studio-src/legal/*.md. No editar a mano.']
    mjs.append('export const legalPages=' + json.dumps(
        {f'/{n}': {'title': t, 'description': d, 'html': bodies[n]} for n, (t, d) in PAGES.items()},
        ensure_ascii=False) + ';')
    (ROOT / 'app' / 'server' / 'legal.mjs').write_text('\n'.join(mjs) + '\n', encoding='utf-8')
    js = (SRC / 'cookies.js').read_text(encoding='utf-8')
    (ROOT / 'studio' / 'cookies.js').write_text(js, encoding='utf-8')
    (ROOT / 'app' / 'js' / 'cookies.js').write_text(js, encoding='utf-8')
    wa = (SRC / 'wa.js').read_text(encoding='utf-8')
    (ROOT / 'studio' / 'wa.js').write_text(wa, encoding='utf-8')
    (ROOT / 'app' / 'js' / 'wa.js').write_text(wa, encoding='utf-8')
    print('OK: studio/{aviso-legal,privacidad,cookies}.html, studio/cookies.js, app/js/cookies.js, wa.js, app/server/legal.mjs')


if __name__ == '__main__':
    main()
