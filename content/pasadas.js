/* ============================================================
   content/pasadas.js — las pruebas pasadas que caen en la I2

   Fuente: las pautas de la I2 y del examen de los primeros semestres de
   2020 y 2021 (los PDF viven fuera del repo, en
   ../integracion-i3/contenidos_tipo_prueba/). De cada prueba entran SOLO
   los problemas cuyo contenido evalúa esta I2 (Cap. 2: temas I–V del
   temario); los demás quedan listados en FUERA con el motivo.

   Los ENUNCIADOS son los de las pruebas. Los DESARROLLOS (`des`, con la
   misma forma que content/desarrollos.js) NO son la pauta del profesor:
   son nuestros y se pintan con la advertencia de siempre. `gemelo` es el
   ejercicio del temario con el mismo enunciado, si lo hay.

   Ids: '<prueba>-p<número><parte>' (i2-2021-p1a = I2 2021, Problema 1 (a)).
   Desde el texto se enlazan con [[pp:id|texto]].
   ============================================================ */

const r = String.raw;

export const PRUEBAS = [
  { id: 'i2-2020', sigla: 'I2·20', corto: 'I2 · 2020', nombre: 'Interrogación 2', semestre: 'Primer semestre 2020', total: 60 },
  { id: 'i2-2021', sigla: 'I2·21', corto: 'I2 · 2021', nombre: 'Interrogación 2', semestre: 'Primer semestre 2021', total: 60 },
  { id: 'ex-2020', sigla: 'Ex·20', corto: 'Examen · 2020', nombre: 'Examen', semestre: 'Primer semestre 2020', total: 60 },
  { id: 'ex-2021', sigla: 'Ex·21', corto: 'Examen · 2021', nombre: 'Examen', semestre: 'Primer semestre 2021', total: 60 }
];

const VF = r`Determine si el enunciado es **cierto** o **falso**. Si es cierto, demuéstrelo; si es falso, dé un contraejemplo.`;
const VF_EX = r`Determine si el enunciado es **cierto** o **falso**. Si es cierto, demuéstrelo; si es falso, explique por qué o dé un contraejemplo.`;

export const PASADAS = [

  /* ============================================================ I2 · 2020 */
  { id: 'i2-2020-p1', prueba: 'i2-2020', num: 'P1', puntos: 25, tema: 'III', gemelo: 8,
    titulo: r`Las dilataciones convergen en $L^1$`,
    md: r`Sea $f\in L^1(\R^d)$ y para $\delta>0$ defina su dilatación $f_\delta(x) := f(\delta x)$. Demuestre que cuando $\delta\to1$, $f_\delta$ converge a $f$ en $L^1$.`,
    usa: ['teo-2.4', 'obs-invariancia', 'teo-1.4', 'prop-2.5'],
    des: {
      idea: r`Es el [[ej:8|Ejercicio 8]] con otra herramienta para el término del medio. Se cambia $f$ por una continua de soporte compacto $g$ pagando $\norm{f - g}$ dos veces —una de ellas multiplicada por $\delta^{-d}\le2^d$—, y $\norm{g_\delta - g}\to0$ sale del teorema de convergencia acotada.`,
      partes: [
        { et: '1', titulo: r`Partir en tres con una $g$ buena`,
          pregunta: r`Dado $\varepsilon>0$, elegir $g$ continua de soporte compacto con $\norm{f - g}_{L^1}<\varepsilon$ y escribir $f - f_\delta$ como suma de tres diferencias.`,
          herramientas: [
            { ref: 'teo-2.4', md: r`(iii): las continuas de soporte compacto son densas en $L^1(\R^d)$.` },
            { nombre: 'Desigualdad triangular', md: r`$\norm{a + b + c}\le\norm a + \norm b + \norm c$ en $L^1$.` }
          ],
          pasos: [
            r`Por el Teorema 2.4 (iii) hay $g:\R^d\to\C$ continua, con soporte compacto, tal que $\norm{f - g}_{L^1}<\varepsilon$.`,
            r`Con $g_\delta(x) = g(\delta x)$,
$$f - f_\delta = (f - g) + (g - g_\delta) + (g_\delta - f_\delta),$$
y por la desigualdad triangular
$$\norm{f - f_\delta}\le\norm{f - g} + \norm{g - g_\delta} + \norm{g_\delta - f_\delta}.$$`
          ] },

        { et: '2', titulo: 'El precio de dilatar',
          pregunta: r`Acotar $\norm{g_\delta - f_\delta}$ por un múltiplo de $\varepsilon$ que no dependa de $\delta$ (para $\delta\ge\frac12$).`,
          herramientas: [
            { ref: 'obs-invariancia', md: r`(5): $\delta^d\int h(\delta x)\,dx = \int h(x)\,dx$ para $h\in L^1$ y $\delta>0$.` }
          ],
          pasos: [
            r`Aplicando (5) a $h = |f - g|$:
$$\norm{f_\delta - g_\delta} = \int_{\R^d}|f(\delta x) - g(\delta x)|\,dx = \delta^{-d}\int_{\R^d}|f(x) - g(x)|\,dx = \delta^{-d}\norm{f - g}.$$`,
            r`Si $\delta\ge\frac12$, entonces $\delta^{-d}\le2^d$. Así
$$\norm{f - g} + \norm{g_\delta - f_\delta}\le(1 + 2^d)\,\varepsilon\qquad\text{para todo }\delta\ge\frac12.$$
**La cota no depende de $\delta$**: es lo que hace funcionar el argumento.`
          ] },

        { et: '3', titulo: 'El término del medio, con convergencia acotada',
          pregunta: r`Probar que $\norm{g - g_\delta}\to0$ cuando $\delta\to1$.`,
          herramientas: [
            { ref: 'teo-1.4', md: r`TCA: si $|h_n|\le M$, todas soportadas en un $E$ con $m(E)<\infty$ y $h_n\to h$ c.t.p., entonces $\int|h_n - h|\to0$.` },
            { nombre: 'Límites por sucesiones', md: r`$\Phi(\delta)\to0$ cuando $\delta\to1$ si y solo si $\Phi(\delta_n)\to0$ para **toda** sucesión $\delta_n\to1$. Así un teorema para sucesiones sirve para un parámetro continuo.` }
          ],
          pasos: [
            r`Sea $R$ con $g = 0$ fuera de $B_R(0)$. Si $\delta\ge\frac12$ y $|x|\ge2R$, entonces $|\delta x|\ge R$ y $g(\delta x) = 0$: todas las $g_\delta$ con $\delta\ge\frac12$ se anulan fuera de $B_{2R}(0)$, **el mismo** conjunto de medida finita.`,
            r`Además $|g_\delta(x)|\le M := \max|g|<\infty$ para todo $x$, y $g_\delta(x)\to g(x)$ para **todo** $x$ cuando $\delta\to1$, porque $\delta x\to x$ y $g$ es continua.`,
            r`Sea $\delta_n\to1$ cualquiera, con $\delta_n\ge\frac12$. Las $g_{\delta_n}$ están acotadas por $M$, soportadas en $B_{2R}(0)$ y convergen a $g$ en todo punto. Por el TCA, $\norm{g_{\delta_n} - g}\to0$. Como la sucesión era arbitraria, $\norm{g_\delta - g}\to0$ cuando $\delta\to1$.`
          ] },

        { et: '4', titulo: 'Juntar',
          pregunta: r`Concluir que $\norm{f - f_\delta}_{L^1}\to0$.`,
          herramientas: [
            { nombre: r`$\varepsilon$ arbitrario`, md: r`Si $\limsup_{\delta\to1}\norm{f - f_\delta}\le C\varepsilon$ para todo $\varepsilon>0$, con $C$ fijo, el límite es $0$.` }
          ],
          pasos: [
            r`Por las partes 1 a 3, para $\delta\ge\frac12$,
$$\norm{f - f_\delta}\le(1 + 2^d)\,\varepsilon + \norm{g - g_\delta},$$
y el último término es $<\varepsilon$ si $\delta$ está suficientemente cerca de $1$. Entonces $\norm{f - f_\delta}<(2 + 2^d)\,\varepsilon$ para esos $\delta$.`,
            r`Como $\varepsilon>0$ es arbitrario y $2 + 2^d$ no depende de él, $f_\delta\to f$ en $L^1$ cuando $\delta\to1$.`
          ],
          nota: r`En el [[ej:8|Ejercicio 8]] el término del medio sale con continuidad uniforme: $|g(\delta x) - g(x)|<\eta$ en $B_{2R}(0)$ para $\delta$ cerca de $1$. Las dos vías valen; la del TCA se ahorra los $\eta$.` }
      ],
      cierre: r`El esqueleto es el de la Proposición 2.5: **densidad + una cota uniforme del precio de cambiar $f$ por $g$**. Con traslaciones el precio es $1$; con dilataciones es $\delta^{-d}$, y por eso se restringe a $\delta\ge\frac12$.` } },

  { id: 'i2-2020-p2', prueba: 'i2-2020', num: 'P2', puntos: 15, tema: 'IV', gemelo: 11,
    titulo: r`Integrable desde $|f(x) - f(y)|$`,
    md: r`Sea $f$ una función medible y de valor finito en $[0,1]$ y suponga que $F(x,y) := |f(x) - f(y)|$ es integrable en $[0,1]\times[0,1]$. Pruebe que $f\in L^1([0,1])$.`,
    usa: ['teo-3.1', 'teo-3.2', 'prop-1.6'],
    des: {
      idea: r`Fubini convierte «integrable en el cuadrado» en «integrable en casi todo corte». Basta **un** corte bueno $y = c$: entonces $|f(x)|\le|f(x) - f(c)| + |f(c)|$, y los dos sumandos son integrables en $[0,1]$. Es el [[ej:11|Ejercicio 11]].`,
      partes: [
        { et: '1', titulo: 'Un corte bueno',
          pregunta: r`Encontrar $c\in[0,1]$ tal que $x\mapsto|f(x) - f(c)|$ es integrable en $[0,1]$.`,
          herramientas: [
            { ref: 'teo-3.1', md: r`Fubini (i): si $F$ es integrable en el producto, para c.t.p. $y$ el corte $F^y$ es integrable.` },
            { nombre: r`Medida $1$ no es vacío`, md: r`Si $Y\subset[0,1]$ cumple $m([0,1]\setminus Y) = 0$, entonces $m(Y) = 1>0$ y se puede elegir un punto de $Y$.` }
          ],
          pasos: [
            r`$F\chi_{[0,1]^2}$ es integrable en $\R^2$. Por el Teorema de Fubini, el corte $F^y(x) = |f(x) - f(y)|$ es integrable en $[0,1]$ para casi todo $y\in[0,1]$.`,
            r`Ese conjunto de $y$ tiene medida $1$; en particular no es vacío. Se elige uno, $c$: $\int_0^1|f(x) - f(c)|\,dx<\infty$.`
          ] },

        { et: '2', titulo: r`Acotar $|f|$`,
          pregunta: r`Deducir que $\int_{[0,1]}|f|<\infty$.`,
          herramientas: [
            { nombre: 'Desigualdad triangular', md: r`$|a|\le|a - b| + |b|$.` },
            { ref: 'prop-1.6', md: r`(iii) Monotonía de la integral de no negativas.` }
          ],
          pasos: [
            r`Para todo $x\in[0,1]$, $|f(x)|\le|f(x) - f(c)| + |f(c)|$. Como $f$ es **de valor finito**, $|f(c)|<\infty$ es una constante.`,
            r`Integrando en $[0,1]$:
$$\int_{[0,1]}|f(x)|\,dx\le\int_{[0,1]}|f(x) - f(c)|\,dx + |f(c)| = \norm{F^c}_{L^1([0,1])} + |f(c)|<\infty.$$
Luego $f\in L^1([0,1])$.`
          ],
          nota: r`«De valor finito» se usa dos veces: para que $f(x) - f(y)$ tenga sentido y para que $|f(c)|$ sea un número.` }
      ],
      cierre: r`Vale también el recíproco: si $f\in L^1([0,1])$, entonces $|f(x) - f(y)|\le|f(x)| + |f(y)|$ y, por Tonelli, su integral en el cuadrado es $\le2\norm f_{L^1}$. Las dos condiciones son equivalentes.` } },

  /* ============================================================ I2 · 2021 */
  { id: 'i2-2021-p1a', prueba: 'i2-2021', num: 'P1', parte: '(a)', puntos: 6, tema: 'II', veredicto: 'Cierto',
    titulo: r`V/F: dominadas por $e^{-x}$`,
    md: VF + r`

Si para todo $n\in\N$ la función $f_n:[0,\infty)\to[0,\infty)$ es medible, $f_n(x)\le e^{-x}$ en $[0,\infty)$, y cuando $n\to\infty$, $f_n\to0$ c.t.p., entonces
$$\lim_{n\to\infty}\int_{[0,\infty)}f_n(x)\,dx = 0.$$`,
    usa: ['teo-1.13', 'cor-1.9', 'teo-1.5'],
    des: {
      idea: r`**Cierto.** Hay una dominante explícita, $e^{-x}$; solo falta ver que es integrable en $[0,\infty)$ (TCM más Riemann en $[0,n]$) y aplicar el TCD.`,
      partes: [
        { et: '1', titulo: r`$e^{-x}$ es integrable en $[0,\infty)$`,
          pregunta: r`Probar que $g(x) = e^{-x}$ es integrable en $[0,\infty)$, con $\int_{[0,\infty)}g = 1$.`,
          herramientas: [
            { ref: 'cor-1.9', md: r`TCM: $0\le g_n\nearrow g$ $\Rightarrow\int g_n\to\int g$.` },
            { ref: 'teo-1.5', md: r`En $[0,n]$, la continua $e^{-x}$ es Riemann integrable y su integral de Lebesgue es la de Riemann.` }
          ],
          pasos: [
            r`$g\ge0$ es continua, luego medible, y $g\chi_{[0,n]}\nearrow g$ en $[0,\infty)$ cuando $n\to\infty$. Por el TCM, $\int_{[0,\infty)}g = \lim_n\int_{[0,n]}g$.`,
            r`Por el Teorema 1.5,
$$\int_{[0,n]}g = \int_0^ne^{-x}\,dx = 1 - e^{-n}\longrightarrow1.$$
Luego $\int_{[0,\infty)}g = 1<\infty$.`
          ] },

        { et: '2', titulo: 'Convergencia dominada',
          pregunta: r`Concluir que $\int_{[0,\infty)}f_n\to0$.`,
          herramientas: [
            { ref: 'teo-1.13', md: r`TCD: $f_n\to f$ c.t.p. y $|f_n|\le g$ con $g$ integrable $\Rightarrow\int|f_n - f|\to0$.` }
          ],
          pasos: [
            r`$f_n\to0$ c.t.p. y $|f_n| = f_n\le g$, con $g$ integrable por la parte 1. Por el TCD, $\int_{[0,\infty)}|f_n - 0|\to0$, es decir, $\int_{[0,\infty)}f_n\to0$.`
          ],
          nota: r`Para decidir rápido un «cierto o falso» de límites: **si el enunciado trae una dominante integrable, es cierto por el TCD**. Lo único que hay que escribir es por qué la dominante es integrable.` }
      ] } },

  { id: 'i2-2021-p1b', prueba: 'i2-2021', num: 'P1', parte: '(b)', puntos: 6, tema: 'II', veredicto: 'Cierto',
    titulo: r`V/F: convergencia monótona hacia abajo`,
    md: VF + r`

Si $\{f_n\}_n$ es una sucesión de funciones integrables en $\R^d$ con valores reales y $f_n\searrow f$, donde $f$ es integrable, entonces
$$\lim_{n\to\infty}\int_{\R^d}f_n\,dx = \int_{\R^d}f\,dx.$$`,
    usa: ['cor-1.9', 'def-monotona', 'teo-1.13'],
    des: {
      idea: r`**Cierto.** Hacia abajo el TCM no se aplica tal cual, pero $g_n = f_1 - f_n$ es no negativa y **crece** a $f_1 - f$; como $f_1$ es integrable, al final se puede restar.`,
      partes: [
        { et: '1', titulo: 'Darle la vuelta',
          pregunta: r`Con $g_n := f_1 - f_n$, ver que $g_n\ge0$ y $g_n\nearrow f_1 - f$.`,
          herramientas: [
            { ref: 'def-monotona', md: r`$f_n\searrow f$: $f_n\ge f_{n+1}$ c.t.p. y $f_n\to f$ c.t.p.` },
            { ref: 'prop-1.6', md: r`(v): una integrable es finita c.t.p. (aplicado a $|f_n|$), así que las restas tienen sentido c.t.p.` }
          ],
          pasos: [
            r`Las $f_n$ y $f$ son integrables, luego finitas c.t.p.: fuera de un conjunto nulo, todas las restas tienen sentido.`,
            r`Como $f_n\ge f_{n+1}$ c.t.p., se tiene $g_n = f_1 - f_n\le f_1 - f_{n+1} = g_{n+1}$, y $g_1 = 0$, así que $g_n\ge0$. Además $g_n\to f_1 - f =: g_\infty$ c.t.p. Es decir, $g_n\nearrow g_\infty$.`
          ] },

        { et: '2', titulo: 'TCM y restar',
          pregunta: r`Concluir que $\int f_n\to\int f$.`,
          herramientas: [
            { ref: 'cor-1.9', md: r`TCM: $0\le g_n\nearrow g$ $\Rightarrow\int g_n\to\int g$ (aunque sea $\infty$).` },
            { ref: 'prop-1.11', md: r`Linealidad para integrables: $\int(f_1 - f_n) = \int f_1 - \int f_n$, con todo finito.` }
          ],
          pasos: [
            r`$g_\infty = f_1 - f$ es integrable, por ser diferencia de integrables. Por el TCM,
$$\int f_1 - \int f = \int g_\infty = \lim_n\int g_n = \lim_n\Big(\int f_1 - \int f_n\Big).$$`,
            r`Todos los números son finitos, porque $f_1$, $f_n$ y $f$ son integrables; se cancela $\int f_1$ y queda $\lim_n\int f_n = \int f$.`
          ],
          nota: r`Otra vía, con el TCD: de $f\le f_n\le f_1$ c.t.p. sale $|f_n|\le|f| + |f_1|$, una dominante integrable. Lo que **no** se puede quitar es la integrabilidad: $\chi_{[n,\infty)}\searrow0$ y $\int\chi_{[n,\infty)} = \infty$ para todo $n$.` }
      ] } },

  { id: 'i2-2021-p1c', prueba: 'i2-2021', num: 'P1', parte: '(c)', puntos: 6, tema: 'II', veredicto: 'Falso',
    titulo: r`V/F: c.t.p. no da convergencia en $L^1$`,
    md: VF + r`

Si $f_n\in L^1([0,1])$ y $f_n\to0$ c.t.p., entonces $\norm{f_n}_{L^1([0,1])}\to0$ cuando $n\to\infty$.`,
    usa: ['ej-fuga', 'teo-1.13'],
    des: {
      idea: r`**Falso.** La masa que se escapa: un rectángulo cada vez más alto y más angosto, de área $1$, tiende a $0$ en todo punto.`,
      partes: [
        { et: '1', titulo: 'El contraejemplo',
          pregunta: r`Dar $f_n\in L^1([0,1])$ con $f_n\to0$ c.t.p. y $\norm{f_n}_{L^1}\not\to0$.`,
          herramientas: [
            { ref: 'ej-fuga', md: r`$n\chi_{(0,1/n)}\to0$ en todo punto y $\int n\chi_{(0,1/n)} = 1$.` },
            { ref: 'def-integral-simple', md: r`$\int c\,\chi_E = c\,m(E)$.` }
          ],
          pasos: [
            r`Sea $f_n = n\chi_{(0,1/n)}$ en $[0,1]$. Si $x = 0$, $f_n(0) = 0$ para todo $n$; si $0<x\le1$, $f_n(x) = 0$ en cuanto $1/n\le x$. Así $f_n(x)\to0$ para **todo** $x\in[0,1]$.`,
            r`Pero $\norm{f_n}_{L^1([0,1])} = n\cdot m\big((0,1/n)\big) = 1$ para todo $n$: no tiende a $0$.`
          ],
          nota: r`Qué falla: no hay dominante integrable, porque el TCD daría lo contrario. La envolvente $\sup_nf_n$ vale $\approx\frac1x$ cerca de $0$, que no es integrable. Con un factor $\frac1{\log n}$ las integrales sí tienden a $0$, y aun así no hay dominante: es el [[ej:7|Ejercicio 7]].` }
      ] } },

  { id: 'i2-2021-p2', prueba: 'i2-2021', num: 'P2', puntos: 15, tema: 'I',
    titulo: r`$|x|^{-d}(\log|x|)^{-a}$ fuera de $B_2(0)$`,
    md: r`Pruebe (**sin usar cambio de variables**) que
$$f(x) = \frac{1}{|x|^d\,(\log|x|)^a}$$
es integrable en $\R^d\setminus B_2(0)$ para todo $a>1$.`,
    usa: ['ej-cola-potencia', 'cor-1.10', 'prop-1.6'],
    des: {
      idea: r`Anillos diádicos $A_k = \{2^k\le|x|<2^{k+1}\}$: en cada uno $|x|^d\ge2^{kd}$ y $\log|x|\ge k\log2$, y el anillo mide $2^{kd}m(A_0)$. Las potencias de $2$ se cancelan y queda $\sum_kk^{-a}$, finita porque $a>1$.`,
      partes: [
        { et: '1', titulo: 'Medible, y los anillos',
          pregunta: r`Ver que $f$ es medible en $\R^d\setminus B_2(0)$ y partir ese conjunto en anillos diádicos de medida conocida.`,
          herramientas: [
            { nombre: 'Dilataciones', md: r`$m(\delta E) = \delta^d\,m(E)$ para $\delta>0$ (Cap. 1). Es una propiedad de la medida, no un cambio de variables.` },
            { nombre: 'Continuas son medibles', md: r`$f$ es continua en $|x|\ge2$, donde $\log|x|\ge\log2>0$.` }
          ],
          pasos: [
            r`En $\{|x|\ge2\}$ se tiene $\log|x|\ge\log2>0$, así que $f$ es continua y positiva ahí; en particular, medible.`,
            r`Para $k\ge0$ sea $A_k = \{x\in\R^d : 2^k\le|x|<2^{k+1}\}$. Son disjuntos, $\R^d\setminus B_2(0) = \{|x|\ge2\} = \bigcup_{k\ge1}A_k$, y como $A_k = 2^kA_0$,
$$m(A_k) = 2^{kd}\,m(A_0),\qquad m(A_0)<\infty.$$`
          ] },

        { et: '2', titulo: 'Acotar en cada anillo',
          pregunta: r`Encontrar una cota de $f$ en $A_k$ que no dependa de $x$.`,
          herramientas: [
            { nombre: 'Monotonía', md: r`$t\mapsto t^d$ y $t\mapsto\log t$ son crecientes, y $s\mapsto s^a$ es creciente en $s>0$ porque $a>0$.` }
          ],
          pasos: [
            r`Si $x\in A_k$ con $k\ge1$: $|x|^d\ge2^{kd}$ y $\log|x|\ge\log2^k = k\log2>0$, así que $(\log|x|)^a\ge(k\log2)^a$. Por tanto
$$0<f(x)\le\frac1{2^{kd}\,(k\log2)^a} = (\log2)^{-a}\,k^{-a}\,2^{-kd}.$$`,
            r`Juntando los anillos, en $\R^d\setminus B_2(0)$:
$$f(x)\le(\log2)^{-a}\sum_{k\ge1}k^{-a}\,2^{-kd}\,\chi_{A_k}(x).$$
En cada punto la serie tiene un solo término no nulo.`
          ] },

        { et: '3', titulo: 'Integrar la serie',
          pregunta: r`Probar que la cota tiene integral finita, y concluir.`,
          herramientas: [
            { ref: 'cor-1.10', md: r`$\int\sum_ka_k = \sum_k\int a_k$ para $a_k\ge0$ medibles.` },
            { ref: 'prop-1.6', md: r`(iv): si $0\le f\le g$ y $g$ es integrable, $f$ también.` },
            { nombre: r`Serie $p$`, md: r`$\sum_{k\ge1}k^{-a}<\infty\iff a>1$.` }
          ],
          pasos: [
            r`Por el Corolario 1.10,
$$\int_{\R^d\setminus B_2(0)}\sum_{k\ge1}k^{-a}2^{-kd}\chi_{A_k} = \sum_{k\ge1}k^{-a}\,2^{-kd}\,m(A_k) = m(A_0)\sum_{k\ge1}k^{-a},$$
porque $2^{-kd}\,m(A_k) = m(A_0)$: **las potencias de $2$ se cancelan exactamente**.`,
            r`Como $a>1$, $\sum_kk^{-a}<\infty$; y $m(A_0)<\infty$. Por la Proposición 1.6 (iv), $f$ es integrable en $\R^d\setminus B_2(0)$.`
          ],
          nota: r`La condición $a>1$ también es necesaria. Si $0<a\le1$, en $A_k$ vale la cota de abajo $f\ge2^{-(k+1)d}\big((k+1)\log2\big)^{-a}$, que integrada da $\int_{A_k}f\ge c\,(k+1)^{-a}$ con $c = 2^{-d}(\log2)^{-a}m(A_0)>0$: la serie diverge. Si $a\le0$, $f\ge(\log2)^{|a|}\,|x|^{-d}$, que tampoco es integrable en el infinito.` }
      ],
      cierre: r`Es el mismo molde que el [[ej:3|Ejercicio 3]] y que el ejemplo de la cola de $|x|^{-d-1}$: en cada anillo diádico **$|x|$ es casi constante**, la integral se vuelve una serie y se decide a ojo. Con $|x|^{-d}$ solo, cada anillo aporta lo mismo, $m(A_0)$, y la serie diverge: el logaritmo es justo lo que la salva.` } },

  { id: 'i2-2021-p3', prueba: 'i2-2021', num: 'P3', puntos: 12, tema: 'IV', gemelo: 12,
    titulo: r`Integral de $f(x)g(y)$`,
    md: r`Sean $f:\R^{d_1}\to\R$ y $g:\R^{d_2}\to\R$ integrables. Demuestre que $f(x)g(y)$ es una función integrable en $\R^{d_1}\times\R^{d_2}$ y que
$$\int_{\R^{d_1}\times\R^{d_2}}f(x)g(y)\,dx\,dy = \int_{\R^{d_1}}f(x)\,dx\int_{\R^{d_2}}g(y)\,dy.$$`,
    usa: ['cor-3.7', 'teo-3.2', 'teo-3.1'],
    des: {
      idea: r`Las tres casillas de toda aplicación de Fubini: **medible** (Corolario 3.7), **integrable** (Tonelli con $|H|$) y **la fórmula** (Fubini con $H$). Es el [[ej:12|Ejercicio 12]].`,
      partes: [
        { et: '1', titulo: 'Medibilidad',
          pregunta: r`Ver que $H(x,y) = f(x)g(y)$ es medible en $\R^{d_1}\times\R^{d_2}$.`,
          herramientas: [
            { ref: 'cor-3.7', md: r`Si $f$ es medible en $\R^{d_1}$, $F(x,y) = f(x)$ es medible en $\R^{d_1}\times\R^{d_2}$; por simetría, también $G(x,y) = g(y)$.` },
            { nombre: 'Producto de medibles', md: r`El producto de dos medibles a valores finitos es medible (Cap. 1).` }
          ],
          pasos: [
            r`Sean $F(x,y) = f(x)$ y $G(x,y) = g(y)$. Por el Corolario 3.7 son medibles en $\R^{d_1}\times\R^{d_2}$. Toman valores reales (finitos), así que $H = FG$ es medible.`
          ] },

        { et: '2', titulo: 'Integrabilidad, con Tonelli',
          pregunta: r`Probar que $\int|H| = \norm f_{L^1}\,\norm g_{L^1}<\infty$.`,
          herramientas: [
            { ref: 'teo-3.2', md: r`Tonelli: para $|H|\ge0$ medible, la integral doble es la iterada, en cualquier orden y aunque valga $\infty$.` }
          ],
          pasos: [
            r`Por Tonelli aplicado a $|H|\ge0$, integrando primero en $x$:
$$\int_{\R^{d_1}\times\R^{d_2}}|H| = \int_{\R^{d_2}}\Big(\int_{\R^{d_1}}|f(x)|\,|g(y)|\,dx\Big)dy = \int_{\R^{d_2}}|g(y)|\,\norm f_{L^1}\,dy = \norm f_{L^1}\,\norm g_{L^1}<\infty.$$
Luego $H$ es integrable en $\R^{d_1}\times\R^{d_2}$.`
          ] },

        { et: '3', titulo: 'La fórmula, con Fubini',
          pregunta: r`Calcular $\int H$.`,
          herramientas: [
            { ref: 'teo-3.1', md: r`Fubini: si $H$ es integrable, $\int H = \int\big(\int H(x,y)\,dx\big)dy$.` }
          ],
          pasos: [
            r`Como $H$ es integrable, Fubini permite iterar $H$ misma:
$$\int H = \int_{\R^{d_2}}\Big(\int_{\R^{d_1}}f(x)g(y)\,dx\Big)dy = \int_{\R^{d_2}}g(y)\Big(\int_{\R^{d_1}}f\Big)dy = \int_{\R^{d_1}}f\,dx\int_{\R^{d_2}}g\,dy.$$`
          ],
          nota: r`Lo que se evalúa es el orden: **Tonelli con $|H|$ primero**, que no pide nada, y **Fubini con $H$ después**, que pide integrabilidad. Iterar $H$ sin haber probado que $H\in L^1$ es el error típico.` }
      ] } },

  /* ============================================================ Examen · 2020 */
  { id: 'ex-2020-p1a', prueba: 'ex-2020', num: 'P1', parte: '(a)', puntos: 4, tema: 'II', veredicto: 'Cierto',
    titulo: r`V/F: dominadas por $|x|^{-d-1}$ fuera de la bola`,
    md: VF + r`

Sea $\{f_n\}_{n\in\N}$ una sucesión de funciones medibles en $A := \R^d\setminus\{|x|<1\}$ tales que $f_n\to0$ c.t.p. y $|f_n(x)|\le|x|^{-d-1}$ en $A$. Entonces $\int_A|f_n|\,dx\to0$.`,
    usa: ['teo-1.13', 'ej-cola-potencia'],
    des: {
      idea: r`**Cierto.** La dominante $|x|^{-d-1}$ es integrable en $\{|x|\ge1\}$ —por anillos diádicos: el exponente $d+1$ supera a la dimensión— y el TCD hace el resto.`,
      partes: [
        { et: '1', titulo: r`La dominante es integrable en $A$`,
          pregunta: r`Ver que $g(x) = |x|^{-d-1}$ es integrable en $A = \{|x|\ge1\}$.`,
          herramientas: [
            { ref: 'ej-cola-potencia', md: r`$\int_{|x|\ge\varepsilon}|x|^{-d-1}\,dx\le C/\varepsilon$, por anillos diádicos.` },
            { ref: 'cor-1.10', md: r`$\int\sum_ka_k = \sum_k\int a_k$ para $a_k\ge0$.` }
          ],
          pasos: [
            r`Con los anillos $A_k = \{2^k\le|x|<2^{k+1}\}$, $k\ge0$, que cubren $A$: en $A_k$ se tiene $g\le2^{-k(d+1)}$, y $m(A_k) = 2^{kd}m(A_0)$. Por el Corolario 1.10,
$$\int_Ag\le\sum_{k\ge0}2^{-k(d+1)}\,2^{kd}\,m(A_0) = m(A_0)\sum_{k\ge0}2^{-k} = 2\,m(A_0)<\infty.$$`
          ] },

        { et: '2', titulo: 'Convergencia dominada',
          pregunta: r`Concluir que $\int_A|f_n|\to0$.`,
          herramientas: [
            { ref: 'teo-1.13', md: r`TCD: $f_n\to f$ c.t.p., $|f_n|\le g\in L^1$ $\Rightarrow\int|f_n - f|\to0$.` }
          ],
          pasos: [
            r`En $A$: $f_n\to0$ c.t.p. y $|f_n|\le g$ con $g$ integrable en $A$. Por el TCD —en $\R^d$, con $f_n\chi_A$ y $g\chi_A$—, $\int_A|f_n - 0|\to0$.`
          ],
          nota: r`Es el mismo «cierto» que el de la [[pp:i2-2021-p1a|I2 2021, P1 (a)]]: un enunciado con dominante explícita se resuelve con el TCD, y el trabajo está en justificar que la dominante es integrable.` }
      ] } },

  { id: 'ex-2020-p1b', prueba: 'ex-2020', num: 'P1', parte: '(b)', puntos: 4, tema: 'II', veredicto: 'Falso',
    titulo: r`V/F: no negativas que tienden a $0$`,
    md: VF + r`

Sea $\{f_n\}_{n\in\N}$ una sucesión de funciones medibles no negativas en $(0,\infty)$, tales que $f_n\to0$ c.t.p. Entonces $\int_{(0,\infty)}f_n\,dx\to0$.`,
    usa: ['ej-fuga', 'lema-1.7'],
    des: {
      idea: r`**Falso.** Sin dominante, la masa se escapa: hacia arriba ($n\chi_{(0,1/n)}$) o, en $(0,\infty)$, también hacia el infinito ($\chi_{[n,n+1]}$).`,
      partes: [
        { et: '1', titulo: 'El contraejemplo',
          pregunta: r`Dar $f_n\ge0$ medibles en $(0,\infty)$ con $f_n\to0$ c.t.p. e $\int f_n\not\to0$.`,
          herramientas: [
            { ref: 'ej-fuga', md: r`$n\chi_{(0,1/n)}$: tiende a $0$ en todo punto y tiene integral $1$.` },
            { ref: 'lema-1.7', md: r`Fatou solo da $\int\lim f_n\le\liminf\int f_n$, y la desigualdad puede ser estricta.` }
          ],
          pasos: [
            r`Sea $f_n = n\chi_{(0,1/n)}$. Para cada $x>0$, $f_n(x) = 0$ en cuanto $1/n\le x$: $f_n(x)\to0$ para **todo** $x>0$.`,
            r`Pero $\int_{(0,\infty)}f_n = n\cdot\frac1n = 1$ para todo $n$.`,
            r`Otra, que se escapa a lo ancho: $f_n = \chi_{[n,n+1]}$ también tiende a $0$ en todo punto de $(0,\infty)$, e $\int f_n = 1$.`
          ],
          nota: r`Es el mismo «falso» que la [[pp:i2-2021-p1c|I2 2021, P1 (c)]]. Regla: **«$f_n\ge0$ y $f_n\to0$» no basta**; Fatou solo da $0\le\liminf\int f_n$.` }
      ] } },

  { id: 'ex-2020-p5', prueba: 'ex-2020', num: 'P5', puntos: 12, tema: 'II',
    titulo: r`Si las integrales convergen, convergen en cada $E$`,
    md: r`Sea $\{f_n\}_{n\in\N}$ una sucesión de funciones no negativas y medibles en $\R^d$ tales que $f_n\to f$ c.t.p. Suponga que $f$ es integrable y que
$$\int_{\R^d}f_n\,dx\to\int_{\R^d}f\,dx.$$
Demuestre que para todo subconjunto medible $E\subset\R^d$,
$$\int_Ef_n\,dx\to\int_Ef\,dx.$$
(*Sugerencia:* utilice el Lema de Fatou.)`,
    usa: ['lema-1.7', 'teo-1.13'],
    des: {
      idea: r`Fatou en $E$ da la mitad de abajo: $\int_Ef\le\liminf\int_Ef_n$. Fatou en $E^c$, **restado** del total —que converge por hipótesis—, da la mitad de arriba: $\limsup\int_Ef_n\le\int_Ef$.`,
      partes: [
        { et: '1', titulo: r`La cota de abajo: Fatou en $E$`,
          pregunta: r`Probar que $\int_Ef\le\liminf_n\int_Ef_n$.`,
          herramientas: [
            { ref: 'lema-1.7', md: r`Fatou: $h_n\ge0$ medibles, $h_n\to h$ c.t.p. $\Rightarrow\int h\le\liminf\int h_n$.` }
          ],
          pasos: [
            r`Las $f_n\chi_E\ge0$ son medibles y $f_n\chi_E\to f\chi_E$ c.t.p. Por Fatou,
$$\int_Ef\le\liminf_{n\to\infty}\int_Ef_n.$$`
          ] },

        { et: '2', titulo: r`La cota de arriba: Fatou en $E^c$`,
          pregunta: r`Probar que $\limsup_n\int_Ef_n\le\int_Ef$.`,
          herramientas: [
            { ref: 'lema-1.7', md: r`Fatou, ahora con $f_n\chi_{E^c}\to f\chi_{E^c}$.` },
            { nombre: 'Restar un límite', md: r`Si $a_n\to a\in\R$, entonces $\limsup_n(a_n - b_n) = a - \liminf_nb_n$.` }
          ],
          pasos: [
            r`Por Fatou con $f_n\chi_{E^c}$: $\int_{E^c}f\le\liminf_n\int_{E^c}f_n$.`,
            r`Como $\int f_n\to\int f<\infty$, para $n$ grande $\int f_n<\infty$; entonces todo es finito y $\int_Ef_n = \int f_n - \int_{E^c}f_n$. Restando,
$$\limsup_n\int_Ef_n = \lim_n\int f_n - \liminf_n\int_{E^c}f_n\le\int f - \int_{E^c}f = \int_Ef,$$
donde al final se usa que $f$ es integrable: todas las cantidades son finitas.`
          ] },

        { et: '3', titulo: 'Juntar',
          pregunta: r`Concluir que $\int_Ef_n\to\int_Ef$.`,
          herramientas: [
            { nombre: r`$\liminf$ y $\limsup$`, md: r`Si $\limsup_nx_n\le L\le\liminf_nx_n$, entonces $x_n\to L$.` }
          ],
          pasos: [
            r`Por las partes 1 y 2,
$$\limsup_n\int_Ef_n\le\int_Ef\le\liminf_n\int_Ef_n,$$
y como siempre $\liminf\le\limsup$, todo es igual: $\int_Ef_n\to\int_Ef$.`
          ],
          nota: r`Otra vía (el lema de Scheffé), que da más: $\int|f_n - f|\to0$. Como $f_n\ge0$, $(f - f_n)^+\le f$, y $(f - f_n)^+\to0$ c.t.p.; por el TCD, $\int(f - f_n)^+\to0$. Y $\int(f - f_n)^- = \int(f - f_n)^+ - \int(f - f_n)\to0$. Así $\int|f - f_n|\to0$ y $\big|\int_Ef_n - \int_Ef\big|\le\int|f_n - f|\to0$.` }
      ],
      cierre: r`Patrón: **Fatou da siempre la mitad de abajo; la de arriba sale de aplicar Fatou a lo que sobra y restarlo de un total que converge.** Es el mismo truco con el que se puede deducir el TCD de Fatou (aplicado a $2g - |f_n - f|\ge0$).` } },

  /* ============================================================ Examen · 2021 */
  { id: 'ex-2021-p1a', prueba: 'ex-2021', num: 'P1', parte: '(a)', puntos: 5, tema: 'IV', veredicto: 'Falso',
    titulo: r`V/F: un nulo por un no medible`,
    md: VF_EX + r`

Si $E\subset\R^{d_1}$ es un conjunto nulo y $\mathcal N\subset\R^{d_2}$ es un conjunto no medible (en el sentido de Lebesgue), entonces $E\times\mathcal N$ es un subconjunto no medible de $\R^{d_1}\times\R^{d_2}$.`,
    usa: ['lema-3.5', 'prop-3.4', 'ej-cortes-no-bastan'],
    des: {
      idea: r`**Falso.** Un factor nulo anula el producto: por el Lema 3.5, $m_*(E\times\mathcal N)\le m_*(E)\,m_*(\mathcal N) = 0$, y todo conjunto de medida exterior cero es medible.`,
      partes: [
        { et: '1', titulo: 'El producto es nulo',
          pregunta: r`Probar que $m_*(E\times\mathcal N) = 0$.`,
          herramientas: [
            { ref: 'lema-3.5', md: r`$m_*(E_1\times E_2)\le m_*(E_1)\,m_*(E_2)$, con la convención de que si un factor tiene medida exterior $0$, el producto también, aunque el otro tenga medida $\infty$.` }
          ],
          pasos: [
            r`$E$ es nulo: $m_*(E) = 0$. Por el Lema 3.5, **sea cual sea** $\mathcal N$ —medible o no, de medida finita o infinita—,
$$m_*(E\times\mathcal N) = 0.$$`
          ] },

        { et: '2', titulo: 'Nulo implica medible',
          pregunta: r`Concluir que $E\times\mathcal N$ es medible, y que el enunciado es falso.`,
          herramientas: [
            { nombre: 'Conjuntos nulos (Cap. 1)', md: r`Todo conjunto $Z$ con $m_*(Z) = 0$ es medible.` },
            { ref: 'prop-3.4', md: r`Si $E_1\times E_2$ es medible y $m_*(E_2)>0$, entonces $E_1$ es medible. No hay contradicción: aquí el otro factor tiene medida $0$.` }
          ],
          pasos: [
            r`Un conjunto de medida exterior cero es medible (Cap. 1). Luego $E\times\mathcal N$ es **medible**, de medida $0$, aunque $\mathcal N$ no lo sea: el enunciado es falso.`,
            r`Ejemplo concreto: en $\R\times\R$, el conjunto $\{0\}\times\mathcal N$, con $\mathcal N$ no medible, es un trozo del eje vertical; es nulo, y por tanto medible.`
          ],
          nota: r`Contraste con la Proposición 3.4: si el factor medible tiene medida **positiva**, el producto con un no medible **no** es medible. Por ejemplo, $[0,1]\times\mathcal N$ no es medible —es el ejemplo de los cortes de la materia—. Lo que decide es si el otro factor es nulo.` }
      ] } },

  { id: 'ex-2021-p1b', prueba: 'ex-2021', num: 'P1', parte: '(b)', puntos: 5, tema: 'III', veredicto: 'Cierto',
    titulo: r`V/F: de $L^1$ a casi uniforme`,
    md: VF_EX + r`

Sea $\{f_n:[0,1]\to\R\}_{n\in\N}$ una sucesión de funciones integrables en $[0,1]$, tal que $f_n$ converge a $f$ en la norma $L^1$. Entonces existe una subsucesión $f_{n_k}$ tal que para todo $\varepsilon>0$ hay un subconjunto cerrado $F_\varepsilon\subset[0,1]$ con $m([0,1]\setminus F_\varepsilon)<\varepsilon$, tal que $f_{n_k}$ converge a $f$ uniformemente en $F_\varepsilon$.`,
    usa: ['cor-2.3', 'teo-2.2'],
    des: {
      idea: r`**Cierto.** Son dos saltos: convergencia en $L^1$ $\Rightarrow$ una subsucesión converge c.t.p. (Corolario 2.3) $\Rightarrow$ en un conjunto de medida finita, casi uniformemente (Egorov).`,
      partes: [
        { et: '1', titulo: 'Una subsucesión que converge c.t.p.',
          pregunta: r`Extraer $f_{n_k}\to f$ c.t.p. en $[0,1]$.`,
          herramientas: [
            { ref: 'cor-2.3', md: r`Si $f_n\to f$ en $L^1$, hay una subsucesión con $f_{n_k}\to f$ c.t.p.` }
          ],
          pasos: [
            r`Extendiendo por $0$ fuera de $[0,1]$, $f_n\to f$ en $L^1(\R)$. Por el Corolario 2.3 hay una subsucesión $f_{n_k}$ con $f_{n_k}(x)\to f(x)$ para c.t.p. $x\in[0,1]$. **Esa subsucesión queda fija**: no depende de $\varepsilon$.`
          ] },

        { et: '2', titulo: 'Egorov',
          pregunta: r`Dado $\varepsilon>0$, encontrar un cerrado $F_\varepsilon\subset[0,1]$ con $m([0,1]\setminus F_\varepsilon)<\varepsilon$ en el que la convergencia sea uniforme.`,
          herramientas: [
            { nombre: 'Egorov (Cap. 1, Teo. 4.4)', md: r`Si $m(E)<\infty$ y $h_k\to h$ c.t.p. en $E$, para cada $\eta>0$ hay un cerrado $A_\eta\subset E$ con $m(E\setminus A_\eta)\le\eta$ y $h_k\to h$ uniformemente en $A_\eta$.` },
            { ref: 'prop-1.6', md: r`(v): las integrables son finitas c.t.p., como pide Egorov.` }
          ],
          pasos: [
            r`Las $f_{n_k}$ y $f$ son integrables, luego finitas c.t.p., y $m([0,1]) = 1<\infty$. Por Egorov con $\eta = \varepsilon/2$ hay un cerrado $F_\varepsilon\subset[0,1]$ con
$$m([0,1]\setminus F_\varepsilon)\le\frac\varepsilon2<\varepsilon$$
y $f_{n_k}\to f$ uniformemente en $F_\varepsilon$.`
          ],
          nota: r`Hace falta pasar a una subsucesión. En la «máquina de escribir» del [[ej:10|Ejercicio 10]] la sucesión entera converge en $L^1$ y no converge en ningún punto; si convergiera uniformemente en un $F_\varepsilon$ con $m(F_\varepsilon)>0$, convergería en los puntos de $F_\varepsilon$.` }
      ],
      cierre: r`La cadena para recordar: $L^1\Rightarrow$ en medida $\Rightarrow$ una subsucesión c.t.p. $\Rightarrow$ (si $m(E)<\infty$) casi uniforme. Ninguna flecha se invierte en general.` } }
];

/* Lo que de esas cuatro pruebas NO evalúa esta I2. Cap. 3 es la I3;
   Cap. 6 son las medidas abstractas, que van al examen. */
export const FUERA = [
  { prueba: 'i2-2020', num: 'P3', puntos: 20, titulo: r`$T_F(a,b) = F(b) - F(a)$ si y solo si $F$ es creciente`, porque: 'Variación acotada: Cap. 3, I3' },
  { prueba: 'i2-2021', num: 'P4', puntos: 15, titulo: 'Puntos de Lebesgue y familias que se encogen con regularidad', porque: 'Diferenciación de Lebesgue: Cap. 3, I3' },
  { prueba: 'ex-2020', num: 'P1', parte: '(c)', puntos: 4, titulo: r`¿$\int_a^bF' = F(b) - F(a)$ para toda $F$ continua y creciente?`, porque: 'Función de Cantor–Lebesgue: Cap. 3, I3' },
  { prueba: 'ex-2020', num: 'P1', parte: '(d)', puntos: 4, titulo: r`Un intervalo con $m(E\cap I)>(1 - \varepsilon)\,m(I)$`, porque: 'Puntos de densidad: Cap. 3, I3' },
  { prueba: 'ex-2020', num: 'P2', puntos: 12, titulo: 'Las derivadas parciales de una Lipschitz existen c.t.p.', porque: 'Usa Fubini, pero la clave —una Lipschitz es derivable c.t.p.— es del Cap. 3, I3' },
  { prueba: 'ex-2020', num: 'P3', puntos: 8, titulo: 'Una premedida en un álgebra', porque: 'Medidas abstractas: Cap. 6' },
  { prueba: 'ex-2020', num: 'P4', puntos: 12, titulo: 'La σ-álgebra de los contables y cocontables', porque: 'Medidas abstractas: Cap. 6' },
  { prueba: 'ex-2021', num: 'P1', parte: '(c)', puntos: 5, titulo: 'Puntos de densidad de un abierto', porque: 'Puntos de densidad: Cap. 3, I3' },
  { prueba: 'ex-2021', num: 'P1', parte: '(d)', puntos: 5, titulo: 'Regularidad exterior de las medidas de Borel', porque: 'Medidas de Borel: Cap. 6' },
  { prueba: 'ex-2021', num: 'P2', puntos: 14, titulo: 'Producto de absolutamente continuas e integración por partes', porque: 'Continuidad absoluta: Cap. 3, I3' },
  { prueba: 'ex-2021', num: 'P3', puntos: 12, titulo: 'Aproximar un boreliano por uniones finitas de intervalos', porque: 'Medidas de Lebesgue–Stieltjes: Cap. 6' },
  { prueba: 'ex-2021', num: 'P4', puntos: 14, titulo: 'La derivada de Radon–Nikodym en el producto', porque: 'Medidas abstractas: Cap. 6' }
];

export function prueba(id) {
  return PRUEBAS.find(p => p.id === id) || null;
}

export function pasada(id) {
  return PASADAS.find(p => p.id === id) || null;
}

/* Sin plantillas con interpolación: en un archivo de texto (con String.raw)
   la prueba de módulos las prohíbe, para que nunca se interpole una fórmula. */

/** «I2 · 2021 · P1 (a)». */
export function etiquetaPasada(p) {
  const pr = prueba(p.prueba);
  return (pr ? pr.corto : p.prueba) + ' · ' + p.num + (p.parte ? ' ' + p.parte : '');
}

/** «I2·21 P1a», para chips y filas estrechas. */
export function siglaPasada(p) {
  const pr = prueba(p.prueba);
  return (pr ? pr.sigla : p.prueba) + ' ' + p.num + (p.parte ? p.parte.replace(/[()]/g, '') : '');
}
