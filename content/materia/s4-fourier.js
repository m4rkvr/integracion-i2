/* §4 — Una fórmula de inversión de Fourier
   (Stein & Shakarchi, Real Analysis, Cap. 2, §4*, pp. 86–89)
   Misma convención que s1: lo del libro en p/def/thm/ejemplo; lo propio
   en idea/trampa/nota, que se pinta como «Nota de estudio». */
const r = String.raw;

export default {
  id: 's4',
  num: '4',
  corto: 'Fourier',
  titulo: 'La transformada de Fourier',
  bajada: 'Una fórmula de inversión en $L^1$',
  temas: ['V'],
  dibujo: 'ondas',
  resumen: r`Para $f\in L^1$, $\hat f$ es continua y acotada. Si además $\hat f\in L^1$, $f$ se recupera de $\hat f$ en casi todo punto; en particular $\hat f = 0$ obliga a $f = 0$ c.t.p. La prueba junta Fubini, un núcleo gaussiano y la continuidad de las traslaciones.`,
  partes: [

  /* ================================================================ 4.1 */
  {
    id: '4-1',
    num: '4.1',
    corto: 'Transformada',
    titulo: 'La transformada de una función integrable',
    resumen: r`Definición, continuidad y acotación, y el enunciado de la inversión.`,
    bloques: [

      { t: 'p', md:
        r`La inversión de la transformada de Fourier es el problema que da origen al análisis de Fourier: establecer, para una $f$, la validez de` },

      { t: 'def', id: 'def-fourier', nombre: 'Transformada de Fourier y fórmula de inversión', md:
        r`Para $f\in L^1(\R^d)$,
$$\hat f(\xi) = \int_{\R^d}f(x)\,e^{-2\pi ix\cdot\xi}\,dx, \tag{14}$$
y la fórmula de inversión que se quiere justificar es
$$f(x) = \int_{\R^d}\hat f(\xi)\,e^{2\pi ix\cdot\xi}\,d\xi. \tag{15}$$` },

      { t: 'p', md:
        r`En los libros anteriores de la serie esto se trató cuando $f$ y $\hat f$ eran continuas y con decaimiento rápido. Las formulaciones más elegantes son la teoría $L^2$ (Cap. 5) y las distribuciones. Aquí se presenta una variante **adecuada para $L^1$**, simple y suficiente en muchos casos. Primero: ¿qué se puede decir de $\hat f$ para $f\in L^1$ arbitraria?` },

      { t: 'thm', id: 'prop-4.1', kind: 'proposicion', num: '4.1',
        enunciado:
          r`Si $f\in L^1(\R^d)$, entonces $\hat f$ definida por (14) es **continua y acotada** en $\R^d$; de hecho $\sup_\xi|\hat f(\xi)|\le\norm{f}$.`,
        demo: [
          r`Como $|f(x)e^{-2\pi ix\cdot\xi}| = |f(x)|$, la integral converge para cada $\xi$ y $\sup_{\xi}|\hat f(\xi)|\le\int|f| = \norm{f}$.`,
          r`Si $\xi\to\xi_0$, para cada $x$ se tiene $f(x)e^{-2\pi ix\cdot\xi}\to f(x)e^{-2\pi ix\cdot\xi_0}$, con dominante $|f|$; por el [[teo-1.13|TCD]], $\hat f(\xi)\to\hat f(\xi_0)$.`
        ],
        usa: ['def-fourier', 'teo-1.13'] },

      { t: 'p', md:
        r`Se puede decir algo más: $\hat f(\xi)\to0$ cuando $|\xi|\to\infty$ (el **lema de Riemann–Lebesgue**, [[ej:15|Ejercicio 15]]), pero no mucho más sobre la velocidad de decaimiento. En consecuencia, para $f\in L^1$ general **$\hat f$ no está en $L^1$**, y la fórmula (15) ni siquiera tiene sentido. El teorema siguiente esquiva la dificultad:` },

      { t: 'thm', id: 'teo-4.2', kind: 'teorema', num: '4.2', sigla: 'Inversión', nombre: 'Inversión de Fourier en $L^1$',
        enunciado:
          r`Si $f\in L^1(\R^d)$ y además $\hat f\in L^1(\R^d)$, la fórmula de inversión (15) vale para **casi todo** $x$.`,
        idea:
          r`Meter un factor gaussiano $e^{-\pi\delta|\xi|^2}$ que hace todo integrable: a un lado, cuando $\delta\to0$, sale la integral de (15) por TCD; al otro, $f$ convolucionada con un buen núcleo, que tiende a $f$ en $L^1$ por la continuidad de las traslaciones.`,
        demo: [
          r`Se fija $x$ y $\delta>0$, y se toma la gaussiana modulada $g(\xi) = e^{-\pi\delta|\xi|^2}e^{2\pi ix\cdot\xi}$. Un cálculo elemental da
$$\hat g(y) = \int e^{-\pi\delta|\xi|^2}e^{2\pi i(x-y)\cdot\xi}\,d\xi = \delta^{-d/2}e^{-\pi|x-y|^2/\delta} = K_\delta(x - y),$$
un **buen núcleo**: (i) $\int_{\R^d}K_\delta = 1$; (ii) para cada $\eta>0$, $\int_{|y|>\eta}K_\delta(y)\,dy\to0$ cuando $\delta\to0$.`,
          r`La [[lema-4.4|fórmula de multiplicación]] da
$$\int_{\R^d}\hat f(\xi)\,e^{-\pi\delta|\xi|^2}e^{2\pi ix\cdot\xi}\,d\xi = \int_{\R^d}f(y)\,K_\delta(x - y)\,dy. \tag{16}$$`,
          r`**Lado izquierdo.** Como $\hat f\in L^1$, el [[teo-1.13|TCD]] da que tiende a $\int\hat f(\xi)e^{2\pi ix\cdot\xi}\,d\xi$ cuando $\delta\to0$, para cada $x$.`,
          r`**Lado derecho.** Con los cambios $y\to y + x$ y $y\to-y$ (invariancias (4) y (5)) es $\int f(x - y)K_\delta(y)\,dy$. Por (i),
$$\Delta_\delta(x) = \int f(x - y)K_\delta(y)\,dy - f(x) = \int\big(f(x - y) - f(x)\big)K_\delta(y)\,dy,$$
así que $|\Delta_\delta(x)|\le\int|f(x - y) - f(x)|\,K_\delta(y)\,dy$.`,
          r`Por [[teo-3.1|Fubini]] (la medibilidad en $\R^d\times\R^d$ la dan el [[cor-3.7|Corolario 3.7]] y la [[prop-3.9|Proposición 3.9]]),
$$\norm{\Delta_\delta}\le\int\norm{f_y - f}\,K_\delta(y)\,dy,\qquad f_y(x) = f(x - y).$$`,
          r`Dado $\varepsilon>0$, por la [[prop-2.5|Proposición 2.5]] hay $\eta>0$ con $\norm{f_y - f}<\varepsilon$ si $|y|<\eta$. Como $\norm{f_y - f}\le2\norm{f}$,
$$\norm{\Delta_\delta}\le\varepsilon + \int_{|y|>\eta}\norm{f_y - f}K_\delta(y)\,dy\le\varepsilon + 2\norm{f}\int_{|y|>\eta}K_\delta(y)\,dy,$$
que por (ii) es $\le2\varepsilon$ para $\delta$ pequeño.`,
          r`Así, el lado derecho de (16) tiende a $f$ **en $L^1$**, y por el [[cor-2.3|Corolario 2.3]] una subsucesión $\delta_k\to0$ converge a $f(x)$ c.t.p. Comparando con el lado izquierdo, (15) vale c.t.p.`
        ],
        usa: ['lema-4.4', 'teo-1.13', 'teo-3.1', 'prop-2.5', 'cor-2.3'] },

      { t: 'thm', id: 'cor-4.3', kind: 'corolario', num: '4.3', nombre: 'Unicidad',
        enunciado:
          r`Si $\hat f(\xi) = 0$ para todo $\xi$, entonces $f = 0$ c.t.p.`,
        idea: r`$\hat f = 0$ está en $L^1$, y la [[teo-4.2|inversión]] da $f(x) = \int0 = 0$ c.t.p.`,
        usa: ['teo-4.2'] },

      { t: 'p', md:
        r`Consecuencia inmediata de la Proposición 4.1 y del Teorema 4.2: si $\hat f$ estuviera en $L^1$, $f$ se podría modificar en un conjunto nulo para ser **continua en todas partes** — cosa imposible para una $f\in L^1$ general.` }
    ]
  },

  /* ================================================================ 4.2 */
  {
    id: '4-2',
    num: '4.2',
    corto: 'Multiplicación',
    titulo: 'La fórmula de multiplicación',
    resumen: r`El lema que mueve el sombrero de un factor al otro, vía Fubini.`,
    bloques: [

      { t: 'thm', id: 'lema-4.4', kind: 'lema', num: '4.4', nombre: 'Fórmula de multiplicación',
        enunciado:
          r`Si $f,g\in L^1(\R^d)$, entonces
$$\int_{\R^d}\hat f(\xi)\,g(\xi)\,d\xi = \int_{\R^d}f(y)\,\hat g(y)\,dy.$$
Ambas integrales convergen por la [[prop-4.1|Proposición 4.1]] ($\hat f$, $\hat g$ acotadas).`,
        idea:
          r`Las dos son la misma integral doble de $g(\xi)f(y)e^{-2\pi i\xi\cdot y}$, iterada en órdenes distintos.`,
        demo: [
          r`Sea $F(\xi,y) = g(\xi)f(y)e^{-2\pi i\xi\cdot y}$ en $\R^d\times\R^d = \R^{2d}$. Es medible en $\R^{2d}$ por el [[cor-3.7|Corolario 3.7]].`,
          r`Por [[teo-3.2|Tonelli]], $\int\!\!\int|F(\xi,y)|\,d\xi\,dy = \int|g|\int|f|<\infty$: $F$ es integrable en el producto.`,
          r`Por [[teo-3.1|Fubini]], iterando primero en $y$ se obtiene $\int\hat f(\xi)g(\xi)\,d\xi$ y primero en $\xi$ se obtiene $\int f(y)\hat g(y)\,dy$; ambas son $\int_{\R^{2d}}F$.`
        ],
        usa: ['cor-3.7', 'teo-3.2', 'teo-3.1', 'prop-4.1'] },

      { t: 'nota', tono: 'metodo', titulo: 'El patrón que se repite', md:
        r`Medibilidad en el producto (Cor. 3.7 o Prop. 3.9) → Tonelli con valores absolutos → Fubini para cambiar el orden. Es exactamente el patrón del [[ej:12|Ejercicio 12]] ($f(x)g(y)$), del [[ej:11|Ejercicio 11]] y del [[ej:14|Ejercicio 14]].` }
    ]
  }

  ]
};
