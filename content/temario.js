/* ============================================================
   content/temario.js — lo que evalúa la I2, según el temario oficial

   Fuente: «MAT 2534/253I Teoría de Integración — Temario y ejercicios
   de práctica para la I-2». Los cinco temas son literales; `partes` es
   el puente hacia la materia de esta app y es criterio nuestro.
   ============================================================ */

const r = String.raw;

export const CURSO = {
  sigla: 'MAT 2534/253I',
  nombre: 'Teoría de Integración',
  documento: 'Temario y ejercicios de práctica para la I-2'
};

export const TEMAS = [
  { id: 'I',
    corto: 'Riemann y Lebesgue',
    titulo: r`La integral de Riemann y la integral de Lebesgue`,
    fuente: 'Stein–Shakarchi, Cap. 2.1',
    partes: ['1-1', '1-2', '1-3', '1-4'] },

  { id: 'II',
    corto: 'Convergencia',
    titulo: r`Los teoremas de convergencia para la integral de Lebesgue (TCA, Lema de Fatou, TCM, TCD)`,
    fuente: 'Stein–Shakarchi, Cap. 2.1',
    partes: ['1-2', '1-4', '1-5'] },

  { id: 'III',
    corto: 'El espacio L¹',
    titulo: r`El espacio de funciones $L^1$. El Teorema de Riesz–Fischer. Densidad de clases de funciones simples, escalonadas (*step*) y continuas con soporte compacto`,
    fuente: 'Stein–Shakarchi, Cap. 2.2',
    partes: ['2-1', '2-2', '2-3'] },

  { id: 'IV',
    corto: 'Fubini–Tonelli',
    titulo: r`El Teorema de Fubini–Tonelli. Medibilidad de productos. Aplicaciones`,
    fuente: 'Stein–Shakarchi, Cap. 2.3',
    partes: ['3-1', '3-2', '3-3'] },

  { id: 'V',
    corto: 'Fourier',
    titulo: r`La transformada de Fourier`,
    fuente: 'Stein–Shakarchi, Cap. 2.4',
    partes: ['4-1', '4-2'] }
];

export function tema(id) {
  return TEMAS.find(t => t.id === id) || null;
}
