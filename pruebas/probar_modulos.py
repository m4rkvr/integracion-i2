#!/usr/bin/env python3
"""Comprobaciones estáticas: lo que se ve leyendo los archivos, sin ejecutar.

  1. Ningún módulo guarda nada: ni localStorage, ni sessionStorage, ni
     cookies, ni IndexedDB. Es una promesa de la página (ver README).
  2. Todo import con nombre existe como export en el módulo de destino.
  3. En content/ no hay `${`: los textos son String.raw sin interpolación, y
     un `${` ahí se comería un trozo de fórmula sin avisar.
  4. Toda clase que pinta el JS tiene al menos una regla en el CSS. Las que
     se construyen con `${…}` (k-${b.kind}) se comprueban por prefijo.
  5. Todo lo que enlazan index.html y el CSS (hojas, scripts, fuentes)
     existe en disco — si no, en local se nota tarde y en Cloudflare nunca.

    python3 pruebas/probar_modulos.py
"""

import os, re, sys, glob

SP = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(SP)


def leer(p):
    return open(os.path.join(RAIZ, p), encoding='utf-8').read()


def archivos(patron):
    return sorted(os.path.relpath(p, RAIZ) for p in glob.glob(os.path.join(RAIZ, patron), recursive=True))


JS = archivos('js/**/*.js') + archivos('content/**/*.js')
CSS = archivos('css/*.css')
fallos = []

# 1 ---------------------------------------------------------------- nada se guarda
for f in JS:
    for prohibido in ('localStorage', 'sessionStorage', 'document.cookie', 'indexedDB'):
        if prohibido in leer(f):
            fallos.append(f'{f}: usa {prohibido}')

# 2 ---------------------------------------------------------------- imports
IMPORT = re.compile(r"""^\s*import\s+(?P<que>[^;]*?)\s+from\s*['"](?P<de>[^'"]+)['"]""", re.M | re.S)
EXPORTA = re.compile(r"^\s*export\s+(?:const|let|var|function|async function|class)\s+([A-Za-z_$][\w$]*)", re.M)
for f in JS:
    for m in IMPORT.finditer(leer(f)):
        destino = os.path.normpath(os.path.join(os.path.dirname(f), m.group('de')))
        if not os.path.exists(os.path.join(RAIZ, destino)):
            fallos.append(f'{f}: importa {m.group("de")}, que no existe')
            continue
        src = leer(destino)
        exports = set(EXPORTA.findall(src))
        tiene_default = re.search(r'^\s*export\s+default\s', src, re.M)
        que = m.group('que')
        suelto = que.split('{')[0].strip().rstrip(',').strip()
        if suelto and not suelto.startswith('*') and not tiene_default:
            fallos.append(f'{f}: import por defecto de {destino}, que no tiene export default')
        llaves = re.search(r"\{(.*)\}", que, re.S)
        for parte in (llaves.group(1).split(',') if llaves else []):
            nombre = parte.strip().split(' as ')[0].strip()
            if nombre and nombre not in exports:
                fallos.append(f'{f}: importa {{{nombre}}} de {destino}, que no lo exporta')

# 3 ---------------------------------------------------------------- ${ en el contenido
for f in archivos('content/**/*.js'):
    if 'String.raw' not in leer(f):
        continue                        # index.js es código, no texto
    for i, linea in enumerate(leer(f).split('\n'), 1):
        if '${' in linea:
            fallos.append(f'{f}:{i}: "${{" dentro de un texto — se interpolaría')

# 4 ---------------------------------------------------------------- clases con CSS
reglas = '\n'.join(leer(c) for c in CSS)
clases_css = set(re.findall(r'\.([A-Za-z_][\w-]*)', re.sub(r'/\*[\s\S]*?\*/', '', reglas)))
usadas = {}
for f in archivos('js/**/*.js') + ['index.html']:
    src = leer(f)
    for attr in re.findall(r'class="([^"]*)"', src):
        # Quitar las interpolaciones que añaden clases opcionales enteras…
        limpio = re.sub(r'\$\{[^}]*\?\s*\'\s*([\w-]+)\'\s*:\s*\'\'\s*\}', r' \1', attr)
        for tok in limpio.split():
            usadas.setdefault(tok, f)
    for tok in re.findall(r"classList\.(?:add|remove|toggle)\('([\w-]+)'", src):
        usadas.setdefault(tok, f)
# Clases que no llevan estilo a propósito (ganchos para el JS).
SIN_ESTILO = set()
for tok, f in sorted(usadas.items()):
    if '${' in tok:
        prefijo = tok.split('${')[0]
        if prefijo and not any(c.startswith(prefijo) for c in clases_css):
            fallos.append(f'{f}: la clase dinámica "{tok}" no tiene ninguna regla con el prefijo "{prefijo}"')
        continue
    if tok not in clases_css and tok not in SIN_ESTILO:
        fallos.append(f'{f}: la clase "{tok}" no tiene CSS')

# 5 ---------------------------------------------------------------- lo enlazado existe
html = leer('index.html')
for ref in re.findall(r'(?:href|src)="([^"#]+)"', html):
    if re.match(r'^[a-z]+:', ref):
        continue                        # data:, https:

    if not os.path.exists(os.path.join(RAIZ, ref)):
        fallos.append(f'index.html enlaza {ref}, que no existe')
for c in CSS:
    for ref in re.findall(r'url\((\.\./[^)]+)\)', leer(c)):
        if not os.path.exists(os.path.normpath(os.path.join(RAIZ, 'css', ref))):
            fallos.append(f'{c} carga {ref}, que no existe')

print(f'módulos: {len(JS)} módulos, {len(usadas)} clases, {len(CSS)} hojas')
for f in fallos:
    print('  FALLO', f)
print('OK' if not fallos else f'{len(fallos)} FALLOS')
sys.exit(0 if not fallos else 1)
