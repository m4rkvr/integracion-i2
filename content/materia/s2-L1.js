/* §2 — El espacio L¹ de funciones integrables
   (Stein & Shakarchi, Real Analysis, Cap. 2, §2, pp. 68–74)
   Misma convención que s1: lo del libro en p/def/thm/ejemplo; lo propio
   en idea/trampa/nota, que se pinta como «Nota de estudio». */
const r = String.raw;

export default {
  id: 's2',
  num: '2',
  corto: 'El espacio L¹',
  titulo: 'El espacio L¹',
  bajada: 'Norma, completitud, densidad y traslaciones',
  temas: ['III'],
  dibujo: 'orbita',
  resumen: r`Las integrables forman un espacio vectorial; con la norma $\norm{f} = \int|f|$ ese espacio es **completo** (Riesz–Fischer), y en él son densas las simples, las escalonadas y las continuas de soporte compacto. De la densidad sale la continuidad de las traslaciones.`,
  partes: [

  /* ================================================================ 2.1 */
  {
    id: '2-1',
    num: '2.1',
    corto: 'Completitud',
    titulo: 'La norma L¹ y la completitud',
    resumen: r`Clases de equivalencia c.t.p., la métrica de $L^1$ y el teorema de Riesz–Fischer.`,
    bloques: [

      { t: 'p', md:
        r`Que las integrables formen un espacio vectorial es un hecho **algebraico**. El hecho **analítico** fundamental es que ese espacio es **completo** con la norma adecuada.` },

      { t: 'def', id: 'def-norma-L1', nombre: r`La norma $L^1$ y el espacio $L^1(\R^d)$`, md:
        r`Para $f$ integrable en $\R^d$ se define
$$\norm{f} = \norm{f}_{L^1} = \norm{f}_{L^1(\R^d)} = \int_{\R^d}|f(x)|\,dx.$$
Como $\norm{f} = 0$ si y solo si $f = 0$ c.t.p. ([[prop-1.6|Prop. 1.6 (vi)]]), $L^1(\R^d)$ se define con precisión como el espacio de **clases de equivalencia** de funciones integrables, donde dos funciones son equivalentes si coinciden c.t.p. La norma de una clase se calcula con cualquier representante. Por comodidad se sigue diciendo que $f\in L^1$ «es una función integrable».` },

      { t: 'thm', id: 'prop-2.1', kind: 'proposicion', num: '2.1',
        enunciado:
          r`Si $f,g\in L^1(\R^d)$:
- **(i)** $\norm{af} = |a|\,\norm{f}$ para todo $a\in\C$.
- **(ii)** $\norm{f+g}\le\norm{f} + \norm{g}$.
- **(iii)** $\norm{f} = 0$ si y solo si $f = 0$ c.t.p.
- **(iv)** $d(f,g) = \norm{f - g}$ define una **métrica** en $L^1(\R^d)$: $d\ge0$, $d(f,g) = 0$ si y solo si $f = g$ c.t.p., $d(f,g) = d(g,f)$ y $d(f,g)\le d(f,h) + d(h,g)$.`,
        usa: ['def-norma-L1', 'prop-1.11'] },

      { t: 'def', id: 'def-completo', nombre: 'Espacio métrico completo', md:
        r`Un espacio $V$ con métrica $d$ es **completo** si toda sucesión de Cauchy $\{x_k\}$ (es decir, $d(x_k,x_\ell)\to0$ cuando $k,\ell\to\infty$) tiene un límite $x\in V$: $d(x_k,x)\to0$.` },

      { t: 'thm', id: 'teo-2.2', kind: 'teorema', num: '2.2', sigla: 'Riesz–Fischer', nombre: 'Riesz–Fischer',
        enunciado:
          r`El espacio vectorial $L^1$ es **completo** con su métrica.`,
        idea:
          r`Una sucesión de Cauchy no tiene por qué converger c.t.p., pero una subsucesión que converge **rápido** ($\norm{f_{n_{k+1}} - f_{n_k}}\le2^{-k}$) sí: la serie telescópica de valores absolutos es integrable por el TCM, y esa misma serie sirve de dominante.`,
        demo: [
          r`Sea $\{f_n\}$ de Cauchy: $\norm{f_n - f_m}\to0$. El plan es extraer una subsucesión que converja a $f$ **c.t.p. y en norma**. (La convergencia c.t.p. de toda la sucesión puede fallar: [[ej:10|Ejercicio 10]].)`,
          r`Se elige $\{f_{n_k}\}$ con $\norm{f_{n_{k+1}} - f_{n_k}}\le2^{-k}$ para todo $k\ge1$; basta $n_k = N(2^{-k})$, donde $\norm{f_n - f_m}\le\varepsilon$ si $n,m\ge N(\varepsilon)$.`,
          r`Sean
$$f(x) = f_{n_1}(x) + \sum_{k=1}^\infty\big(f_{n_{k+1}}(x) - f_{n_k}(x)\big),\qquad g(x) = |f_{n_1}(x)| + \sum_{k=1}^\infty|f_{n_{k+1}}(x) - f_{n_k}(x)|.$$
Como $\int|f_{n_1}| + \sum_k\int|f_{n_{k+1}} - f_{n_k}|\le\int|f_{n_1}| + \sum_k2^{-k}<\infty$, el [[cor-1.9|TCM]] da que $g$ es integrable, y como $|f|\le g$, también $f$.`,
          r`En particular la serie de $f$ converge c.t.p., y como sus sumas parciales son exactamente las $f_{n_k}$ (serie telescópica), $f_{n_k}(x)\to f(x)$ c.t.p.`,
          r`Como $|f - f_{n_k}|\le g$ para todo $k$, el [[teo-1.13|TCD]] da $\norm{f_{n_k} - f}\to0$.`,
          r`Por último, $\{f_n\}$ es de Cauchy: dado $\varepsilon$, hay $N$ con $\norm{f_n - f_m}<\varepsilon/2$ para $n,m>N$. Eligiendo $n_k>N$ con $\norm{f_{n_k} - f}<\varepsilon/2$,
$$\norm{f_n - f}\le\norm{f_n - f_{n_k}} + \norm{f_{n_k} - f}<\varepsilon\quad\text{para } n>N.$$`
        ],
        usa: ['cor-1.9', 'teo-1.13', 'def-completo'] },

      { t: 'thm', id: 'cor-2.3', kind: 'corolario', num: '2.3',
        enunciado:
          r`Si $\{f_n\}$ converge a $f$ en $L^1$, existe una subsucesión $\{f_{n_k}\}$ con
$$f_{n_k}(x)\to f(x)\quad\text{c.t.p. } x.$$`,
        idea: r`Una sucesión convergente es de Cauchy; se aplica la demostración de [[teo-2.2|Riesz–Fischer]] tal cual.`,
        trampa:
          r`Es **una subsucesión**, no la sucesión entera. El [[ej:10|Ejercicio 10]] pide un ejemplo con $\norm{f_n - f}\to0$ y $f_n(x)\to f(x)$ **para ningún** $x$.`,
        usa: ['teo-2.2'] },

      { t: 'nota', tono: 'idea', titulo: 'Tres modos de convergencia', md:
        r`Convergencia en $L^1$ ⇒ convergencia en medida (por Chebyshev: $m(\{|f_n - f|>\varepsilon\})\le\norm{f_n - f}/\varepsilon$) ⇒ una subsucesión converge c.t.p. Ninguna flecha se invierte en general. Es lo que ordena el [[ej:5|Ejercicio 5]].` }
    ]
  },

  /* ================================================================ 2.2 */
  {
    id: '2-2',
    num: '2.2',
    corto: 'Densidad',
    titulo: 'Familias densas',
    resumen: r`Simples, escalonadas y continuas de soporte compacto aproximan cualquier $f\in L^1$.`,
    bloques: [

      { t: 'def', id: 'def-denso', nombre: 'Familia densa en $L^1$', md:
        r`Una familia $\mathcal G$ de funciones integrables es **densa** en $L^1$ si para toda $f\in L^1$ y todo $\varepsilon>0$ existe $g\in\mathcal G$ con $\norm{f - g}_{L^1}<\varepsilon$.` },

      { t: 'p', md:
        r`Estas familias sirven para demostrar hechos o identidades sobre funciones integrables con un **principio general**: el resultado suele ser fácil para una clase restringida (como las del teorema siguiente), y un argumento de densidad o de paso al límite lo extiende a todo $L^1$.` },

      { t: 'thm', id: 'teo-2.4', kind: 'teorema', num: '2.4', nombre: 'Densidad en $L^1$',
        enunciado:
          r`Las siguientes familias son densas en $L^1(\R^d)$:
- **(i)** las funciones simples;
- **(ii)** las funciones escalonadas;
- **(iii)** las funciones continuas de soporte compacto.`,
        idea:
          r`Cada familia se aproxima con la anterior: $f\to$ simples (TCM) $\to$ escalonadas (un medible de medida finita es casi una unión finita de rectángulos) $\to$ continuas (suavizar las esquinas del indicador de un rectángulo).`,
        demo: [
          r`Basta $f$ real (se aproximan parte real e imaginaria por separado) y, escribiendo $f = f^+ - f^-$, basta $f\ge0$.`,
          r`**(i)** Por el Teorema 4.1 del Cap. 1 hay simples $0\le\varphi_k\nearrow f$. Por el [[teo-1.13|TCD]] (o el [[cor-1.9|TCM]]), $\norm{f - \varphi_k}\to0$.`,
          r`**(ii)** Por (i) basta aproximar simples, y por linealidad basta aproximar $\chi_E$ con $m(E)<\infty$. En el Teorema 4.3 del Cap. 1 se vio que hay rectángulos casi disjuntos $R_1,\dots,R_M$ con $m\big(E\,\triangle\,\bigcup_{j=1}^MR_j\big)\le2\varepsilon$. Entonces $\chi_E$ y $\psi = \sum_j\chi_{R_j}$ difieren en un conjunto de medida $\le2\varepsilon$, y $\norm{\chi_E - \psi}<2\varepsilon$.`,
          r`**(iii)** Por (ii) basta $f = \chi_R$ con $R$ rectángulo. En $d=1$, $f = \chi_{[a,b]}$: sea $g$ continua, lineal a trozos, con $g = 1$ en $[a,b]$, $g = 0$ si $x\le a-\varepsilon$ o $x\ge b+\varepsilon$, y lineal en $[a-\varepsilon,a]$ y $[b,b+\varepsilon]$. Entonces $\norm{f - g}<2\varepsilon$. En $d$ dimensiones, $\chi_R$ es un producto de indicadores de intervalos, y basta tomar el producto de las $g$ correspondientes.`
        ],
        usa: ['def-denso', 'teo-1.13', 'cor-1.9'] },

      { t: 'p', md:
        r`**$L^1(E)$.** Todo lo anterior se extiende a cualquier $E\subset\R^d$ medible de medida positiva: se extiende $f$ por cero, $\tilde f = f$ en $E$ y $\tilde f = 0$ en $E^c$, y se define $\norm{f}_{L^1(E)} = \norm{\tilde f}_{L^1(\R^d)}$. Las análogas de la Proposición 2.1 y del Teorema 2.2 valen para $L^1(E)$.` },

      { t: 'nota', tono: 'metodo', titulo: 'El argumento de densidad, en tres líneas', md:
        r`Para probar que una cantidad $\Phi(f)\to0$ (o una identidad) vale en todo $L^1$:
1. Probarlo para $g$ continua de soporte compacto (o escalonada, o $\chi_R$), donde es un cálculo.
2. Controlar el error $\Phi(f) - \Phi(g)$ por $C\norm{f - g}$, con $C$ **independiente** del parámetro.
3. Elegir $g$ con $\norm{f - g}<\varepsilon$.

Es el esqueleto de la [[prop-2.5|Proposición 2.5]] y de los [[ej:8|Ejercicios 8]] y [[ej:15|15]].` }
    ]
  },

  /* ================================================================ 2.3 */
  {
    id: '2-3',
    num: '2.3',
    corto: 'Traslaciones',
    titulo: 'Invariancia y continuidad de las traslaciones',
    resumen: r`Traslaciones, dilataciones y reflexiones preservan la integral; y $f_h\to f$ en $L^1$ cuando $h\to0$.`,
    bloques: [

      { t: 'def', id: 'def-traslacion', nombre: 'Traslación de una función', md:
        r`Si $f$ está definida en $\R^d$ y $h\in\R^d$, la **trasladada** de $f$ por $h$ es $f_h(x) = f(x - h)$.` },

      { t: 'thm', id: 'obs-invariancia', kind: 'observacion', num: '', nombre: 'Invariancia por traslación, dilatación y reflexión',
        enunciado:
          r`Si $f$ es integrable, también lo son $f_h$, $f(\delta x)$ con $\delta>0$ y $f(-x)$, y
$$\int_{\R^d}f(x - h)\,dx = \int_{\R^d}f(x)\,dx, \tag{4}$$
$$\delta^d\int_{\R^d}f(\delta x)\,dx = \int_{\R^d}f(x)\,dx,\qquad \int_{\R^d}f(-x)\,dx = \int_{\R^d}f(x)\,dx. \tag{5}$$`,
        idea: r`Se sube por la escalera de siempre: indicadores → simples → no negativas (TCM) → integrables.`,
        demo: [
          r`Para $f = \chi_E$: $f_h = \chi_{E_h}$ con $E_h = \{x + h : x\in E\}$, y $m(E_h) = m(E)$ (§3 del Cap. 1). Por linealidad, (4) vale para simples.`,
          r`Si $f\ge0$ y $\varphi_n\nearrow f$ son simples (Teorema 4.1 del Cap. 1), entonces $(\varphi_n)_h\nearrow f_h$ y el [[cor-1.9|TCM]] da (4).`,
          r`Para $f$ compleja integrable, lo anterior aplicado a $|f|$ da $\int|f(x-h)|\,dx = \int|f(x)|\,dx$: $f_h\in L^1$ y $\norm{f_h} = \norm{f}$. Por la definición de la integral, (4) vale para toda $f\in L^1$.`,
          r`(5) se prueba igual usando la invariancia relativa de la medida bajo dilataciones ($m(\delta E) = \delta^d m(E)$) y reflexiones.`
        ],
        usa: ['cor-1.9', 'def-traslacion'] },

      { t: 'ejemplo', id: 'ej-convolucion', titulo: 'La convolución conmuta', md:
        r`Si para un $x$ fijo $y\mapsto f(x-y)g(y)$ es integrable, entonces también lo es $y\mapsto f(y)g(x-y)$ y
$$\int_{\R^d}f(x - y)g(y)\,dy = \int_{\R^d}f(y)g(x - y)\,dy. \tag{6}$$
Sale de (4) y (5) con el cambio $y\mapsto x - y$, que es una traslación compuesta con una reflexión. La integral de la izquierda es la **convolución** $(f*g)(x)$; (6) dice que $f*g = g*f$.` },

      { t: 'ejemplo', id: 'ej-escala-potencias', titulo: 'Potencias de $|x|$ por escala', md:
        r`Por (5), para todo $\varepsilon>0$:
$$\int_{|x|\ge\varepsilon}\frac{dx}{|x|^a} = \varepsilon^{-a+d}\int_{|x|\ge1}\frac{dx}{|x|^a}\quad (a>d), \tag{7}$$
$$\int_{|x|\le\varepsilon}\frac{dx}{|x|^a} = \varepsilon^{-a+d}\int_{|x|\le1}\frac{dx}{|x|^a}\quad (a<d). \tag{8}$$
Que las integrales de la derecha son finitas (respectivamente para $a>d$ y $a<d$) sale del [[ej-cola-potencia|argumento de los anillos diádicos]].` },

      { t: 'p', md:
        r`**Traslaciones y continuidad.** Para un $x$ dado, que $f_h(x)\to f(x)$ cuando $h\to0$ es lo mismo que la continuidad de $f$ en $x$. Una $f$ integrable puede ser discontinua en **todo** punto, incluso después de corregirla en un conjunto nulo. Aun así, toda $f\in L^1$ tiene una continuidad global, **en norma**:` },

      { t: 'thm', id: 'prop-2.5', kind: 'proposicion', num: '2.5', nombre: 'Continuidad de las traslaciones en $L^1$',
        enunciado:
          r`Si $f\in L^1(\R^d)$, entonces
$$\norm{f_h - f}_{L^1}\to0\quad\text{cuando } h\to0.$$`,
        idea:
          r`Para $g$ continua de soporte compacto es convergencia uniforme en un compacto. Para $f$ general, se cambia $f$ por $g$ pagando $2\norm{f-g}$, porque trasladar no cambia la norma.`,
        demo: [
          r`Dado $\varepsilon>0$, por el [[teo-2.4|Teorema 2.4 (iii)]] hay $g$ continua de soporte compacto con $\norm{f - g}<\varepsilon$. Se escribe
$$f_h - f = (g_h - g) + (f_h - g_h) - (f - g).$$`,
          r`Por (4), $\norm{f_h - g_h} = \norm{(f - g)_h} = \norm{f - g}<\varepsilon$.`,
          r`Como $g$ es continua con soporte compacto, $\norm{g_h - g} = \int|g(x - h) - g(x)|\,dx\to0$ cuando $h\to0$ (es uniformemente continua y las $g_h - g$ viven, para $|h|\le1$, en un compacto fijo).`,
          r`Si $|h|<\delta$ con $\delta$ pequeño, $\norm{g_h - g}<\varepsilon$, y entonces $\norm{f_h - f}<3\varepsilon$.`
        ],
        usa: ['teo-2.4', 'obs-invariancia'] }
    ]
  }

  ]
};
