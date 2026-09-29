/* ============================================================
   content/ejercicios.js — los 15 ejercicios de práctica de la I2

   Solo los enunciados. Los desarrollos, por partes, viven aparte en
   desarrollos.js y se pintan plegados al pie de cada ficha: primero se
   intenta, después se mira.

   Los ejercicios que el temario solo CITA («Stein-Shakarchi, pp. 91,
   ej. 10») están traducidos enteros desde §5 (Exercises) y §6
   (Problems) del libro, con su indicación si la trae; `fuente` guarda la
   cita original para poder comprobarla. Los que el temario escribe
   completos van con `fuente: null`.

   `usa` enlaza a la materia: ids de resultados/definiciones/ejemplos
   (REFS) o de partes ('1-3'). Es criterio nuestro, no del temario: lo
   que conviene tener delante para atacar el ejercicio, no su solución.
   ============================================================ */

const r = String.raw;

export const EJERCICIOS = [

  /* ------------------------------------------------------------ (I) */
  { n: 1, tema: 'I', titulo: 'La integral superior con continuas', fuente: null,
    md: r`Sea $C(I)$ el conjunto de funciones continuas con valores reales sobre el intervalo acotado $I = [a,b]$. Pruebe que para toda función acotada $f : I\to\R$, la integral superior de Riemann cumple
$$\overline{\int_I} f = \inf\Big\{\int_I g\,dx : g\ge f,\ g\in C(I)\Big\}.$$`,
    usa: ['1-3', 'teo-1.5'] },

  { n: 2, tema: 'I', titulo: 'Criterios de integrabilidad', fuente: 'Stein–Shakarchi, p. 91, ej. 10',
    md: r`Sea $f\ge0$, y sean $E_{2^k} = \{x : f(x)>2^k\}$ y $F_k = \{x : 2^k<f(x)\le2^{k+1}\}$. Si $f$ es finita en casi todo punto, entonces
$$\bigcup_{k=-\infty}^{\infty}F_k = \{f(x)>0\},$$
y los conjuntos $F_k$ son disjuntos.

Pruebe que $f$ es integrable si y solo si
$$\sum_{k=-\infty}^{\infty}2^k\,m(F_k)<\infty,\qquad\text{si y solo si}\qquad\sum_{k=-\infty}^{\infty}2^k\,m(E_{2^k})<\infty.$$

Use este resultado para verificar las siguientes afirmaciones. Sean
$$f(x) = \begin{cases}|x|^{-a} & \text{si } |x|\le1,\\ 0 & \text{en otro caso,}\end{cases}\qquad g(x) = \begin{cases}|x|^{-b} & \text{si } |x|>1,\\ 0 & \text{en otro caso.}\end{cases}$$
Entonces $f$ es integrable en $\R^d$ si y solo si $a<d$; y $g$ es integrable en $\R^d$ si y solo si $b>d$.`,
    usa: ['def-integral-positiva', 'cor-1.10', 'ej-potencias', 'ej-cola-potencia'] },

  { n: 3, tema: 'I', titulo: 'Integrabilidad de $|x|^{-p}(1+|x|)^{-q}$', fuente: null,
    md: r`Sean $p,q\in\R$. Pruebe (**sin usar cambio de variables**) que
$$f(x) = \frac{1}{|x|^p\,(1+|x|)^q},\qquad x\in\R^d,$$
es integrable en $\R^d$ si y solo si $p<d$ y $p+q>d$.`,
    usa: ['ej-potencias', 'ej-cola-potencia', 'cor-1.10', 'cor-1.9'] },

  /* ------------------------------------------------------------ (II) */
  { n: 4, tema: 'II', titulo: 'Dos límites de integrales', fuente: null,
    md: r`**(a)** Sea $f_n(x) := n^2x(1-x)^n$ en $[0,1]$. Encuentre $f(x) = \lim_{n\to\infty}f_n(x)$ y decida si
$$\lim_{n\to\infty}\int_{[0,1]}f_n = \int_{[0,1]}f.$$

**(b)** Sea $(r_n)_n$ una sucesión de números reales. Pruebe que
$$\lim_{n\to\infty}\int_0^\infty e^{-x}\cos^n(x + r_n)\,dx = 0.$$`,
    usa: ['teo-1.13', 'lema-1.7', 'ej-fuga'] },

  { n: 5, tema: 'II', titulo: 'Convergencia en medida', fuente: 'Stein–Shakarchi, p. 95, pr. 3',
    md: r`Una sucesión $\{f_k\}$ de funciones medibles en $\R^d$ es **de Cauchy en medida** si para todo $\varepsilon>0$,
$$m(\{x : |f_k(x) - f_\ell(x)|>\varepsilon\})\to0\qquad\text{cuando } k,\ell\to\infty.$$
Se dice que $\{f_k\}$ **converge en medida** a una función (medible) $f$ si para todo $\varepsilon>0$
$$m(\{x : |f_k(x) - f(x)|>\varepsilon\})\to0\qquad\text{cuando } k\to\infty.$$
Esta noción coincide con la «convergencia en probabilidad» de la teoría de probabilidades.

Pruebe que si una sucesión $\{f_k\}$ de funciones integrables converge a $f$ en $L^1$, entonces $\{f_k\}$ converge a $f$ en medida. ¿Es cierto el recíproco?

Observe que este modo de convergencia aparece de forma natural en la demostración del teorema de Egorov.`,
    usa: ['def-norma-L1', 'cor-2.3', 'teo-2.2'] },

  { n: 6, tema: 'II', titulo: 'Convergencia dominada con dominantes variables', fuente: null,
    md: r`Sean $(f_n)_n$ y $(g_n)_n$ sucesiones de funciones medibles en $[0,1]$, tales que $g_n$ y $g$ son integrables, $f_n\to f$ c.t.p., $g_n\to g$ en $L^1$ y $|f_n|\le g_n$. Pruebe que
$$\norm{f_n - f}_{L^1([0,1])}\to0.$$`,
    usa: ['teo-1.13', 'lema-1.7', 'cor-2.3'] },

  { n: 7, tema: 'II', titulo: 'Sin dominante integrable', fuente: null,
    md: r`Sea $f_n : [0,1]\to\R$ dada por
$$f_n(x) := \frac{n}{\log n}\,\chi_{(0,1/n)}(x).$$
Verifique que $f_n\to0$ c.t.p. y que $\int_{[0,1]}f_n\to0$, pero que **no existe** $g\in L^1([0,1])$ tal que $f_n\le g$ c.t.p.`,
    usa: ['teo-1.13', 'ej-fuga'] },

  /* ------------------------------------------------------------ (III) */
  { n: 8, tema: 'III', titulo: 'Las dilataciones son continuas en $L^1$', fuente: 'Stein–Shakarchi, p. 90, ej. 2',
    md: r`En analogía con la Proposición 2.5, pruebe que si $f$ es integrable en $\R^d$ y $\delta>0$, entonces $f(\delta x)$ converge a $f(x)$ en la norma $L^1$ cuando $\delta\to1$.`,
    usa: ['prop-2.5', 'teo-2.4', 'obs-invariancia'] },

  { n: 9, tema: 'III', titulo: 'La cola de una función integrable', fuente: 'Stein–Shakarchi, p. 91, ej. 6',
    md: r`Que $f$ sea integrable en $\R$ no implica necesariamente que $f(x)\to0$ cuando $x\to\infty$.
- **(a)** Existe una función $f$ positiva y continua en $\R$ tal que $f$ es integrable en $\R$, pero $\limsup_{x\to\infty}f(x) = \infty$.
- **(b)** Sin embargo, si se supone que $f$ es uniformemente continua en $\R$ e integrable, entonces $\lim_{|x|\to\infty}f(x) = 0$.`,
    pista: r`Para (a), construya una versión continua de la función que vale $n$ en el segmento $[n, n + 1/n^3)$, $n\ge1$.`,
    usa: ['prop-1.12', 'cor-1.10'] },

  { n: 10, tema: 'III', titulo: 'Convergencia en $L^1$ sin convergencia puntual', fuente: 'Stein–Shakarchi, p. 92, ej. 12',
    md: r`Muestre que existen $f\in L^1(\R^d)$ y una sucesión $\{f_n\}$ con $f_n\in L^1(\R^d)$ tales que
$$\norm{f - f_n}_{L^1}\to0,$$
pero $f_n(x)\to f(x)$ para **ningún** $x$.`,
    pista: r`En $\R$, sea $f_n = \chi_{I_n}$, donde $I_n$ es una sucesión de intervalos elegida adecuadamente con $m(I_n)\to0$.`,
    usa: ['cor-2.3', 'teo-2.2'] },

  /* ------------------------------------------------------------ (IV) */
  { n: 11, tema: 'IV', titulo: 'Integrabilidad desde $|f(x) - f(y)|$', fuente: 'Stein–Shakarchi, p. 93, ej. 18',
    md: r`Sea $f$ una función medible y a valores finitos en $[0,1]$, y suponga que $|f(x) - f(y)|$ es integrable en $[0,1]\times[0,1]$. Muestre que $f(x)$ es integrable en $[0,1]$.`,
    usa: ['teo-3.2', 'teo-3.1', 'cor-3.7'] },

  { n: 12, tema: 'IV', titulo: 'Integral de un producto de variables separadas', fuente: null, puntos: 12,
    md: r`Sean $f : \R^{d_1}\to\R$ y $g : \R^{d_2}\to\R$ integrables. Demuestre que $f(x)g(y)$ es una función integrable en $\R^{d_1}\times\R^{d_2}$ y que
$$\int_{\R^{d_1}\times\R^{d_2}}f(x)g(y)\,dx\,dy = \int_{\R^{d_1}}f(x)\,dx\int_{\R^{d_2}}g(y)\,dy.$$`,
    usa: ['cor-3.7', 'teo-3.2', 'teo-3.1'] },

  { n: 13, tema: 'IV', titulo: 'La medida de Lebesgue bajo transformaciones lineales', fuente: 'Stein–Shakarchi, p. 96, pr. 4',
    md: r`Ya vimos (Ejercicio 8 del Cap. 1) que si $E$ es un conjunto medible de $\R^d$ y $L$ es una transformación lineal de $\R^d$ en $\R^d$, entonces $L(E)$ también es medible, y si $E$ tiene medida $0$, también la tiene $L(E)$. El enunciado cuantitativo es
$$m(L(E)) = |\det(L)|\,m(E).$$
Como caso particular, la medida de Lebesgue es invariante por rotaciones (para este caso vea también el Ejercicio 26 del capítulo siguiente). La identidad anterior se puede probar con el teorema de Fubini como sigue.
- **(a)** Considere primero el caso $d = 2$ y $L$ una transformación «estrictamente» triangular superior: $x' = x + ay$, $y' = y$. Entonces $$\chi_{L(E)}(x,y) = \chi_E(L^{-1}(x,y)) = \chi_E(x - ay, y).$$ Por tanto $$m(L(E)) = \int_{\R}\Big(\int_{\R}\chi_E(x - ay, y)\,dx\Big)dy = \int_{\R}\Big(\int_{\R}\chi_E(x,y)\,dx\Big)dy = m(E),$$ por la invariancia de la medida bajo traslaciones.
- **(b)** Análogamente, $m(L(E)) = m(E)$ si $L$ es estrictamente triangular inferior. En general, se puede escribir $L = L_1\Delta L_2$, donde los $L_j$ son estrictamente triangulares (superior e inferior) y $\Delta$ es diagonal. Así, $m(L(E)) = |\det(L)|\,m(E)$, si se usa el Ejercicio 7 del Cap. 1.`,
    usa: ['cor-3.3', 'teo-3.2', 'obs-invariancia'] },

  { n: 14, tema: 'IV', titulo: 'Producto de funciones y conjuntos de nivel', fuente: null,
    md: r`Sean $f,g : \R^d\to[0,\infty)$ medibles y sean $F_t := \{f>t\}$, $G_s := \{g>s\}$ los conjuntos de nivel superior. Pruebe que $(t,s)\mapsto m(F_t\cap G_s)$ es medible en $[0,\infty)^2$ y que
$$\int_{\R^d}fg\,dx = \int_{[0,\infty)^2}m(F_t\cap G_s)\,dt\,ds.$$`,
    usa: ['teo-3.2', 'cor-3.3', 'cor-3.8'] },

  /* ------------------------------------------------------------ (V) */
  { n: 15, tema: 'V', titulo: 'El lema de Riemann–Lebesgue', fuente: 'Stein–Shakarchi, p. 94, ej. 22',
    md: r`Pruebe que si $f\in L^1(\R^d)$ y
$$\hat f(\xi) = \int_{\R^d}f(x)\,e^{-2\pi ix\cdot\xi}\,dx,$$
entonces $\hat f(\xi)\to0$ cuando $|\xi|\to\infty$. (Este es el **lema de Riemann–Lebesgue**.)`,
    pista: r`Escriba $$\hat f(\xi) = \frac12\int_{\R^d}\big[f(x) - f(x - \xi')\big]e^{-2\pi ix\cdot\xi}\,dx,$$ donde $\xi' = \frac12\frac{\xi}{|\xi|^2}$, y use la Proposición 2.5.`,
    usa: ['prop-2.5', 'prop-4.1', 'obs-invariancia'] }
];

export function ejercicio(n) {
  return EJERCICIOS.find(e => e.n === Number(n)) || null;
}
