/* ============================================================
   views/materia.js — el índice del capítulo y el lector de partes

   Adaptado de casino-medida/js/views/page.js: mismos tipos de bloque,
   otra piel. La diferencia de fondo es que aquí se separa a la vista lo
   que dice el libro de lo que añadimos nosotros: `idea`, `trampa` y los
   bloques `nota` salen siempre como «Nota de estudio», en azul, para que
   nadie los cite en una prueba creyendo que son de Stein–Shakarchi.
   ============================================================ */

import { md, mdInline, tipografiar } from '../math.js';
import { SECCIONES, PARTES, parte, KINDS, etiquetaCorta } from '../../content/index.js';
import { EJERCICIOS } from '../../content/ejercicios.js';
import { noEncontrado, chipsMateria, resaltar } from './comun.js';
import { dibujo } from './dibujos.js';

const TONOS = {
  idea:    'Idea',
  trampa:  'Dónde se falla',
  metodo:  'Método'
};

function notaEstudio(tono, titulo, cuerpoHTML) {
  return `<aside class="b-estudio tono-${tono}">
    <div class="b-estudio-cab"><span class="etq">Nota de estudio · ${TONOS[tono] || 'Idea'}</span></div>
    ${titulo ? `<div class="b-estudio-tit">${mdInline(titulo)}</div>` : ''}
    <div class="b-estudio-cuerpo">${cuerpoHTML}</div>
  </aside>`;
}

function tablaHTML(b) {
  return `<div class="b-tabla-wrap">
    <table class="b-tabla">
      <thead><tr>${b.cols.map(c => `<th>${mdInline(c)}</th>`).join('')}</tr></thead>
      <tbody>${b.filas.map(f => `<tr>${f.map(c => `<td>${mdInline(c)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>
  </div>`;
}

/* ------------------------------------------------------------ bloques */

export function bloqueHTML(b) {
  switch (b.t) {

    case 'h':
      return `<h2 class="b-h2"><span class="b-h2-destello" aria-hidden="true">✦</span>${mdInline(b.txt)}</h2>`;

    case 'p':
      return `<div class="b-p">${md(b.md)}</div>`;

    case 'quote':
      return `<blockquote class="b-cita">
        ${md(b.md)}
        ${b.autor ? `<cite>— ${mdInline(b.autor)}</cite>` : ''}
      </blockquote>`;

    case 'def':
      return `<article class="b-def" id="${b.id}">
        <header class="b-cab">
          <a class="etq b-tag" href="#/ref/${b.id}">Definición</a>
          <h3 class="b-nombre">${mdInline(b.nombre)}</h3>
        </header>
        <div class="b-cuerpo">${md(b.md)}</div>
      </article>`;

    case 'thm': {
      const k = KINDS[b.kind] || KINDS.teorema;
      const tag = `${k.et}${b.num ? ' ' + b.num : ''}`;
      return `<article class="b-thm esquinas k-${b.kind}" id="${b.id}">
        <header class="b-cab">
          <a class="etq b-tag" href="#/ref/${b.id}">${tag}</a>
          ${b.nombre ? `<h3 class="b-nombre">${mdInline(b.nombre)}</h3>` : ''}
        </header>
        <div class="b-cuerpo">${md(b.enunciado)}</div>
        ${b.demo && b.demo.length ? `
        <details class="b-demo">
          <summary><span class="b-demo-flecha" aria-hidden="true">▸</span><span class="etq">Demostración</span>
            <span class="b-demo-n">${b.demo.length} ${b.demo.length === 1 ? 'paso' : 'pasos'}</span></summary>
          <ol class="b-demo-pasos">${b.demo.map(p => `<li>${md(p)}</li>`).join('')}</ol>
        </details>` : ''}
        ${b.idea ? notaEstudio('idea', '', md(b.idea)) : ''}
        ${b.trampa ? notaEstudio('trampa', '', md(b.trampa)) : ''}
        ${b.usa && b.usa.length ? `<footer class="b-usa"><span class="etq">Se apoya en</span>${chipsMateria(b.usa)}</footer>` : ''}
      </article>`;
    }

    case 'ejemplo':
      return `<article class="b-ejemplo" ${b.id ? `id="${b.id}"` : ''}>
        <header class="b-cab">
          <span class="etq b-tag">Ejemplo</span>
          <h3 class="b-nombre">${mdInline(b.titulo)}</h3>
        </header>
        <div class="b-cuerpo">${md(b.md)}</div>
      </article>`;

    case 'nota':
      return notaEstudio(b.tono, b.titulo, md(b.md));

    case 'tabla':
      return b.estudio ? notaEstudio('metodo', b.titulo || '', tablaHTML(b)) : tablaHTML(b);

    default:
      return '';
  }
}

/* ------------------------------------------------------------ índice */

/** Los resultados con número de una parte, para el índice y la cabecera. */
function citables(p) {
  return p.bloques.filter(b => (b.t === 'thm' || b.t === 'def') && b.id);
}

export function vistaMateria(host) {
  host.innerHTML = `
  <div class="pagina">
    <header class="cab-pagina">
      <div class="etq">Stein–Shakarchi · Capítulo 2 · pp. 49–97</div>
      <h1 class="titulo-display">Materia</h1>
      <p class="cab-bajada">El capítulo de teoría de integración en español, en ${SECCIONES.length} secciones y ${PARTES.length} partes. Cada resultado numerado conserva el número del libro; lo que no es del libro va marcado como <span class="marca-estudio">nota de estudio</span>.</p>
    </header>

    ${SECCIONES.map(sec => `
    <section class="ix-sec">
      <div class="ix-panel">
        ${dibujo(sec.dibujo)}
        <div class="ix-panel-pie"><span>§${sec.num}</span><span>Temas ${sec.temas.join(' · ')}</span></div>
      </div>
      <div class="ix-cuerpo">
        <div class="etq">Sección ${sec.num}</div>
        <h2 class="ix-titulo">${mdInline(sec.titulo)}</h2>
        <div class="ix-bajada">${mdInline(sec.bajada)}</div>
        <div class="ix-resumen">${md(sec.resumen)}</div>
        <ol class="ix-partes">
          ${sec.partes.map(p => `
          <li>
            <a class="ix-parte" href="#/materia/${p.id}">
              <span class="ix-parte-num">${p.num}</span>
              <span class="ix-parte-tit">${mdInline(p.titulo)}</span>
              <span class="ix-parte-flecha" aria-hidden="true">→</span>
            </a>
            <div class="ix-parte-refs">${citables(p).filter(b => b.t === 'thm' && b.num)
              .map(b => `<a class="chip chip-mini" href="#/materia/${p.id}/${b.id}">${KINDS[b.kind].abrev} ${b.num}</a>`).join('')}</div>
          </li>`).join('')}
        </ol>
      </div>
    </section>`).join('')}
  </div>`;

  tipografiar([host]);
}

/* ------------------------------------------------------------ lector */

/** Ejercicios que citan esta parte o algo que vive en ella. */
function ejerciciosDe(p) {
  const ids = new Set([p.id, ...p.bloques.filter(b => b.id).map(b => b.id)]);
  return EJERCICIOS.filter(e => (e.usa || []).some(u => ids.has(u)));
}

export function vistaParte(host, id, ancla) {
  const p = parte(id);
  if (!p) {
    return noEncontrado(host, {
      que: 'Esa parte no existe',
      sub: `La materia tiene ${PARTES.length} partes, de la 1.1 a la ${PARTES[PARTES.length - 1].num}.`,
      volver: '#/materia', volverTxt: 'Ver el índice'
    });
  }

  const i = PARTES.findIndex(x => x.id === id);
  const prev = PARTES[i - 1];
  const sig = PARTES[i + 1];
  const sec = p.seccion;
  const refs = citables(p);
  const ejs = ejerciciosDe(p);

  host.innerHTML = `
  <div class="pagina lectura">
    <header class="cab-parte">
      <a class="etq cab-miga" href="#/materia">§${sec.num} · ${mdInline(sec.titulo)}</a>
      <div class="cab-parte-fila">
        <span class="cab-parte-num">${p.num}</span>
        <h1 class="cab-parte-tit">${mdInline(p.titulo)}</h1>
      </div>
      <p class="cab-bajada">${mdInline(p.resumen)}</p>
      ${refs.length ? `<nav class="cab-toc" aria-label="En esta parte">
        <span class="etq">En esta parte</span>
        <div class="cab-toc-chips">${refs.map(b => `<a class="chip${b.t === 'def' ? ' chip-def' : ''}" href="#/materia/${p.id}/${b.id}" data-ir="${b.id}">${
          mdInline(etiquetaCorta(b.id))
        }</a>`).join('')}</div>
      </nav>` : ''}
    </header>

    <div class="cuerpo-parte">
      ${p.bloques.map(bloqueHTML).join('')}
    </div>

    ${ejs.length ? `
    <section class="parte-ejercicios">
      <div class="etq">Ejercicios del temario que usan esta parte</div>
      <div class="parte-ejercicios-lista">
        ${ejs.map(e => `<a class="parte-ej" href="#/ejercicios/${e.n}">
          <span class="parte-ej-n">${String(e.n).padStart(2, '0')}</span>
          <span class="parte-ej-t">${mdInline(e.titulo)}</span>
          <span class="parte-ej-tema">${e.tema}</span>
        </a>`).join('')}
      </div>
    </section>` : ''}

    <nav class="parte-nav" aria-label="Anterior y siguiente">
      ${prev ? `<a class="parte-nav-a" href="#/materia/${prev.id}">
        <span class="etq">← Anterior · ${prev.num}</span><span>${mdInline(prev.titulo)}</span></a>` : '<span></span>'}
      ${sig ? `<a class="parte-nav-a sig" href="#/materia/${sig.id}">
        <span class="etq">Siguiente · ${sig.num} →</span><span>${mdInline(sig.titulo)}</span></a>`
            : `<a class="parte-nav-a sig" href="#/ejercicios">
        <span class="etq">Fin de la materia →</span><span>A los ejercicios</span></a>`}
    </nav>
  </div>`;

  // Los chips del índice de la parte hacen scroll en sitio, sin tocar el hash
  // (si lo tocaran, el router repintaría la vista y se perdería el scroll).
  host.querySelectorAll('[data-ir]').forEach(a => {
    a.addEventListener('click', ev => {
      ev.preventDefault();
      resaltar(host, a.dataset.ir);
    });
  });

  tipografiar([host]).then(() => {
    if (ancla) resaltar(host, ancla);
  });
}
