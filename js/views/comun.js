/* ============================================================
   views/comun.js — trozos que comparten varias vistas
   ============================================================ */

import { mdInline } from '../math.js';
import { REFS, parte, etiquetaCorta, etiquetaRef } from '../../content/index.js';

/**
 * La pantalla de «esto no existe». La página es pública y se llega por
 * enlaces pegados en un chat: un enlace viejo o mal copiado tiene que
 * dejar al visitante dentro de la app, no delante de un <h1> a secas.
 */
export function noEncontrado(host, { que, sub = '', volver, volverTxt }) {
  host.innerHTML = `
  <div class="vacio">
    <div class="vacio-planeta"></div>
    <h1>${que}</h1>
    <p class="muted">${sub ||
      'El enlace apunta a algo que no existe. Puede que se haya copiado a medias.'}</p>
    <div class="vacio-acciones">
      <a class="btn lleno" href="${volver}">${volverTxt}</a>
      <a class="btn" href="#/">Ir a la portada</a>
    </div>
  </div>`;
}

/**
 * Chips hacia la materia. Aceptan ids de REFS ('teo-1.13') o de partes
 * ('1-3'); lo que no resuelve se descarta (y la prueba de contenido
 * falla antes de que llegue aquí).
 */
export function chipsMateria(ids) {
  return (ids || []).map(id => {
    if (REFS.has(id)) {
      return `<a class="chip" href="#/ref/${id}" title="${etiquetaRef(id).replace(/\$/g, '')}">${mdInline(etiquetaCorta(id))}</a>`;
    }
    const p = parte(id);
    if (p) return `<a class="chip chip-parte" href="#/materia/${p.id}">§${p.num} ${mdInline(p.titulo)}</a>`;
    return '';
  }).join('');
}

/** Resalta un bloque por id: scroll y un destello del filete. */
export function resaltar(host, id) {
  const el = host.querySelector('#' + CSS.escape(id));
  if (!el) return false;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  el.classList.remove('destello');
  void el.offsetWidth;
  el.classList.add('destello');
  setTimeout(() => el.classList.remove('destello'), 2200);
  return true;
}
