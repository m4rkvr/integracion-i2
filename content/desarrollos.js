/* ============================================================
   content/desarrollos.js — los 15 ejercicios, desarrollados por partes

   NADA de esto es del libro ni del profesor: son desarrollos propuestos
   por esta página, y se pintan siempre con esa advertencia y en el azul
   de las notas de estudio. Los enunciados siguen en ejercicios.js.

   Cada desarrollo:
     · `idea`: la estrategia en una o dos frases;
     · `partes`: una por pregunta. `et` es la etiqueta: entre paréntesis
       —(a), (b)— si la parte es del enunciado; un número si el enunciado
       no trae partes y la división es nuestra. Cada parte lleva:
         `titulo`, `pregunta` (lo que hay que probar en esa parte),
         `herramientas` (el mini resumen de lo que se usa: `ref` a la
         materia —con su chip— o `nombre` si no está en la materia, y
         `md` con el recordatorio en una o dos líneas),
         `pasos` (el desarrollo) y, si hace falta, `nota`;
     · `cierre` (opcional): lo que conviene llevarse.

   Lo mismo alimenta la web (js/views/desarrollo.js) y el PDF para
   imprimir (imprimir/desarrollos.py).
   ============================================================ */

const r = String.raw;

export const DESARROLLOS = [

  /* ------------------------------------------------------------ 1 */
  { n: 1,
    idea: r`Una desigualdad es pura monotonía: toda continua $g\ge f$ ya es una cota superior válida. La otra es una construcción: partir de una suma superior casi óptima (una escalonada por encima de $f$) y rellenar sus saltos con rampas para volverla continua, pagando un área tan pequeña como se quiera.`,
    partes: [
      { et: '1', titulo: r`La desigualdad $\overline{\int_I}f\le\inf\{\dots\}$`,
        pregunta: r`Para toda $g\in C(I)$ con $g\ge f$, probar que $\overline{\int_I}f\le\int_I g\,dx$. Tomando ínfimo sobre esas $g$ se obtiene $\overline{\int_I}f\le J$, donde $J$ es el ínfimo del enunciado.`,
        herramientas: [
          { nombre: 'Integral superior de Darboux', md: r`Para una partición $P$ de $[a,b]$, con nodos $x_0<x_1<\dots<x_n$, y $M_i = \sup_{[x_{i-1},x_i]}f$, la suma superior es $U(f,P) = \sum_i M_i\,(x_i - x_{i-1})$ y $\overline{\int_I}f = \inf_P U(f,P)$.` },
          { nombre: 'Monotonía de las sumas superiores', md: r`Si $f\le g$, en cada subintervalo $\sup f\le\sup g$, así que $U(f,P)\le U(g,P)$ para toda $P$ y $\overline{\int_I}f\le\overline{\int_I}g$.` },
          { nombre: 'Continuas son Riemann integrables', md: r`Una $g$ continua en $[a,b]$ es uniformemente continua, luego Riemann integrable: $\overline{\int_I}g = \int_I g$.` },
          { ref: 'teo-1.5', md: r`Para una $g$ Riemann integrable, su integral de Riemann y la de Lebesgue coinciden: da igual cuál se lea en $\int_I g\,dx$.` }
        ],
        pasos: [
          r`Sea $g\in C(I)$ con $g\ge f$, y fijemos una partición $P$. En cada subintervalo $I_i = [x_{i-1},x_i]$ vale $f(x)\le g(x)\le\sup_{I_i}g$ para todo $x\in I_i$, así que $\sup_{I_i}f\le\sup_{I_i}g$. Multiplicando por $x_i - x_{i-1}>0$ y sumando: $U(f,P)\le U(g,P)$.`,
          r`Como esto vale para toda partición, tomando ínfimo en $P$ a ambos lados: $\overline{\int_I}f\le\overline{\int_I}g$.`,
          r`$g$ es continua en el compacto $I$, luego Riemann integrable, y su integral superior **es** su integral: $\overline{\int_I}g = \int_I g\,dx$. Por el Teorema 1.5 no importa si $\int_I g$ se entiende como integral de Riemann o de Lebesgue. Así
$$\overline{\int_I}f\le\int_I g\,dx.$$`,
          r`Esto vale para **toda** $g\in C(I)$ con $g\ge f$: el número $\overline{\int_I}f$ es una cota inferior del conjunto $\big\{\int_I g : g\ge f,\ g\in C(I)\big\}$, y por tanto es menor o igual que su ínfimo $J$.`
        ] },

      { et: '2', titulo: r`La desigualdad $\inf\{\dots\}\le\overline{\int_I}f$`,
        pregunta: r`Dado $\varepsilon>0$, construir $g\in C(I)$ con $g\ge f$ e $\int_I g\le\overline{\int_I}f + \varepsilon$. Eso prueba $J\le\overline{\int_I}f$.`,
        herramientas: [
          { nombre: 'Definición de ínfimo', md: r`Para ver $J\le A$ basta encontrar, para cada $\varepsilon>0$, un elemento del conjunto que sea $\le A + \varepsilon$. Y como $\overline{\int_I}f$ es un ínfimo, hay particiones con $U(f,P)$ tan cerca de él como se quiera.` },
          { nombre: 'La escalonada de Darboux', md: r`La función $\psi$ que vale $M_i$ dentro de cada $I_i$ (y el mayor de los dos valores vecinos en cada nodo) cumple $\psi\ge f$ e $\int_I\psi = U(f,P)$.` },
          { ref: 'teo-2.4', md: r`La idea de (iii): una escalonada se vuelve continua cambiándola solo en rampas de ancho pequeño alrededor de sus saltos. Aquí las rampas se ponen **por encima**, para no dejar de dominar a $f$.` }
        ],
        pasos: [
          r`**Una suma superior casi óptima.** Sea $M$ con $|f|\le M$ en $I$ y sea $\varepsilon>0$. Como $\overline{\int_I}f$ es un ínfimo, hay una partición $P = \{a = x_0<\dots<x_n = b\}$ con
$$U(f,P)<\overline{\int_I}f + \frac\varepsilon2.$$
Sea $M_i = \sup_{I_i}f$; notar que $|M_i|\le M$.`,
          r`**La escalonada que está por encima.** Sea $\psi(x) = M_i$ si $x_{i-1}<x<x_i$; en cada nodo interior, $\psi(x_i) = c_i := \max(M_i,M_{i+1})$; y $\psi(a) = M_1$, $\psi(b) = M_n$. Todo punto de $I$ está en algún $I_i$, donde $f\le M_i$; por eso $f\le\psi$ en todo $I$. Además $\int_I\psi = \sum_iM_i(x_i - x_{i-1})$, que es $U(f,P)$: los nodos son finitos y no pesan.`,
          r`**Rellenar los saltos con rampas.** Sea $\delta>0$ menor que la mitad del subintervalo más corto, para que las rampas no se toquen entre sí ni lleguen a $a$ o a $b$. Se define $g = \psi$ fuera de $\bigcup_{i=1}^{n-1}(x_i - \delta, x_i + \delta)$ y, alrededor de cada nodo interior $x_i$:
- en $[x_i - \delta, x_i]$, $g$ es lineal y sube de $M_i$ a $c_i$;
- en $[x_i, x_i + \delta]$, $g$ es lineal y baja de $c_i$ a $M_{i+1}$.`,
          r`**$g$ es continua y $g\ge f$.** $g$ es constante o lineal en cada tramo, y los tramos empalman con el mismo valor, así que es continua. En $[x_i - \delta, x_i)$ se tiene $\psi = M_i$ y $g$ está entre $M_i$ y $c_i\ge M_i$; en $(x_i, x_i + \delta]$, $\psi = M_{i+1}$ y $g$ está entre $M_{i+1}$ y $c_i\ge M_{i+1}$; en $x_i$, $g = c_i = \psi(x_i)$. Fuera de las rampas $g = \psi$. Así $g\ge\psi\ge f$.`,
          r`**$g$ cuesta casi lo mismo que $\psi$.** La diferencia $g - \psi\ge0$ se anula fuera de las $n-1$ rampas, cada una de longitud $2\delta$, y en ellas $0\le g - \psi\le|M_i - M_{i+1}|$, que es $\le2M$. Luego $\int_I(g - \psi)\le4M(n-1)\delta$. Eligiendo además $\delta$ con $4M(n-1)\delta<\varepsilon/2$:
$$\int_I g = \int_I\psi + \int_I(g - \psi)<U(f,P) + \frac\varepsilon2<\overline{\int_I}f + \varepsilon.$$`,
          r`**Conclusión.** $g$ pertenece al conjunto que define $J$, así que $J\le\int_I g<\overline{\int_I}f + \varepsilon$. Como $\varepsilon>0$ es arbitrario, $J\le\overline{\int_I}f$. Junto con la parte 1:
$$\overline{\int_I}f = \inf\Big\{\int_I g\,dx : g\ge f,\ g\in C(I)\Big\}.$$`
        ] }
    ],
    cierre: r`Con los signos al revés (rampas por debajo) sale lo mismo para la integral inferior: $\underline{\int_I}f = \sup\{\int_I g : g\le f,\ g\in C(I)\}$. En particular, $f$ es Riemann integrable si y solo si para cada $\varepsilon>0$ hay continuas $g_1\le f\le g_2$ con $\int_I(g_2 - g_1)<\varepsilon$.` },

  /* ------------------------------------------------------------ 2 */
  { n: 2,
    idea: r`Partir la **altura** en capas diádicas: en $F_k$ la función vale $2^k$ salvo un factor $2$. Así $\int f$ queda encerrada entre dos series, y pasar de los $F_k$ a los $E_{2^k}$ es sumar una serie geométrica. Para las potencias de $|x|$ basta saber medir bolas.`,
    partes: [
      { et: '1', titulo: r`Los $F_k$ son disjuntos y cubren $\{f>0\}$`,
        pregunta: r`Si $f\ge0$ es finita c.t.p., ver que los $F_k$ son disjuntos y que $\bigcup_{k\in\Z}F_k = \{f>0\}$ (salvo un conjunto nulo).`,
        herramientas: [
          { nombre: 'Intervalos diádicos', md: r`Los intervalos $(2^k,2^{k+1}]$, $k\in\Z$, son disjuntos y cubren $(0,\infty)$: para cada $0<y<\infty$ hay exactamente un $k$ con $2^k<y\le2^{k+1}$.` },
          { ref: 'prop-1.6', md: r`(v): una no negativa integrable es finita c.t.p. Aquí la finitud c.t.p. es hipótesis: $\{f = \infty\}$ es nulo y no cuenta al integrar.` }
        ],
        pasos: [
          r`$F_k = f^{-1}\big((2^k,2^{k+1}]\big)$ es medible porque $f$ lo es. Los intervalos $(2^k,2^{k+1}]$ son disjuntos dos a dos, así que sus preimágenes también: los $F_k$ son disjuntos.`,
          r`Si $0<f(x)<\infty$, el número $y = f(x)$ está en exactamente un intervalo diádico (existe porque $2^k\to0$ cuando $k\to-\infty$ y $2^k\to\infty$ cuando $k\to\infty$), y $x$ está en el $F_k$ correspondiente. Recíprocamente, en cada $F_k$ se tiene $f>0$.`,
          r`Así
$$\bigcup_kF_k = \{0<f<\infty\} = \{f>0\}\setminus\{f = \infty\}.$$
Como $f$ es finita c.t.p., la igualdad $\bigcup_kF_k = \{f>0\}$ vale **salvo un conjunto de medida cero** (y exactamente si $f$ es finita en todo punto). Para integrar, eso basta.`
        ] },

      { et: '2', titulo: r`$f$ integrable $\iff\sum_k2^k\,m(F_k)<\infty$`,
        pregunta: r`Probar que $f$ es integrable si y solo si $\sum_{k=-\infty}^{\infty}2^k\,m(F_k)<\infty$.`,
        herramientas: [
          { ref: 'cor-1.10', md: r`Si $a_k\ge0$ son medibles, $\int\sum_ka_k = \sum_k\int a_k$. Vale con índices en $\Z$: es una familia numerable.` },
          { ref: 'prop-1.6', md: r`(iii) Monotonía: $0\le f\le g\Rightarrow\int f\le\int g$. Y cambiar $f$ en un nulo no cambia su integral.` },
          { ref: 'def-integral-positiva', md: r`Una $f\ge0$ medible es integrable cuando $\int f<\infty$.` }
        ],
        pasos: [
          r`**Encerrar $f$ entre dos escalonadas «en altura».** En $F_k$ se tiene $2^k<f\le2^{k+1}$. Por la parte 1, c.t.p. cada $x$ con $f(x)>0$ está en exactamente un $F_k$, y donde $f = 0$ todo vale $0$. Luego, c.t.p.,
$$\sum_{k\in\Z}2^k\chi_{F_k}(x)\ \le\ f(x)\ \le\ \sum_{k\in\Z}2^{k+1}\chi_{F_k}(x) = 2\sum_{k\in\Z}2^k\chi_{F_k}(x).$$
(En cada punto cada serie tiene a lo más un término no nulo.)`,
          r`**Integrar.** Por monotonía y por el Corolario 1.10 (integrar término a término una serie de no negativas):
$$\sum_{k\in\Z}2^k\,m(F_k)\ \le\ \int f\ \le\ 2\sum_{k\in\Z}2^k\,m(F_k).$$`,
          r`**Concluir.** Si la serie es finita, la desigualdad de la derecha da $\int f<\infty$. Si $\int f<\infty$, la de la izquierda da que la serie es finita.`
        ],
        nota: r`La hipótesis «finita c.t.p.» no sobra: $f = \infty\cdot\chi_{[0,1]}$ tiene todos los $F_k$ vacíos (la serie vale $0$) y no es integrable.` },

      { et: '3', titulo: 'Las dos series son finitas a la vez',
        pregunta: r`Probar que
$$\sum_{k\in\Z}2^k\,m(F_k)<\infty\iff\sum_{k\in\Z}2^k\,m(E_{2^k})<\infty.$$`,
        herramientas: [
          { nombre: 'Aditividad numerable de $m$', md: r`Si los $F_j$ son medibles y disjuntos, $m\big(\bigcup_jF_j\big) = \sum_jm(F_j)$.` },
          { nombre: r`Series dobles de términos $\ge0$`, md: r`En una suma doble de términos no negativos se puede intercambiar el orden de suma (es el Corolario 1.10 para la medida de contar).` },
          { nombre: 'Serie geométrica', md: r`$\sum_{k=-\infty}^{j}2^k = 2^{j+1}$.` }
        ],
        pasos: [
          r`**Los $E_{2^k}$ en capas.** $2^k<f(x)<\infty$ si y solo si $x\in F_j$ para algún $j\ge k$. Así $E_{2^k} = \bigcup_{j\ge k}F_j$ salvo el nulo $\{f = \infty\}$, y por aditividad numerable
$$m(E_{2^k}) = \sum_{j\ge k}m(F_j).$$`,
          r`**Intercambiar el orden.** Como todos los términos son $\ge0$,
$$\sum_{k\in\Z}2^k\,m(E_{2^k}) = \sum_{k\in\Z}\ \sum_{j\ge k}2^k\,m(F_j) = \sum_{j\in\Z}m(F_j)\sum_{k\le j}2^k = \sum_{j\in\Z}2^{j+1}\,m(F_j).$$`,
          r`**Conclusión.** La serie de los $E_{2^k}$ es exactamente el doble de la de los $F_j$: son finitas a la vez. Con la parte 2 queda, de regalo,
$$\frac12\sum_{k\in\Z}2^k\,m(E_{2^k})\ \le\ \int f\ \le\ \sum_{k\in\Z}2^k\,m(E_{2^k}).$$`
        ] },

      { et: '4', titulo: r`Aplicación a las potencias de $|x|$`,
        pregunta: r`Con el criterio anterior: $f = |x|^{-a}\chi_{\{|x|\le1\}}$ es integrable en $\R^d$ $\iff a<d$, y $g = |x|^{-b}\chi_{\{|x|>1\}}$ es integrable $\iff b>d$.`,
        herramientas: [
          { nombre: 'Medida de una bola', md: r`$m(\{|x|<r\}) = v_d\,r^d$, con $v_d = m(\{|x|<1\})\in(0,\infty)$: la bola de radio $r$ es la dilatada por $r$ de la unitaria y $m(rE) = r^d\,m(E)$ (Cap. 1). La esfera $\{|x| = r\}$ tiene medida $0$.` },
          { nombre: 'Criterio de la parte 3', md: r`Una $h\ge0$ medible y finita c.t.p. es integrable $\iff\sum_k2^k\,m(\{h>2^k\})<\infty$.` },
          { nombre: 'Serie geométrica', md: r`$\sum_{k\ge0}\rho^k<\infty\iff0\le\rho<1$. Con $\rho = 2^{\alpha}$: converge si y solo si $\alpha<0$.` },
          { ref: 'ej-potencias', md: r`El ejemplo del libro: cerca del origen manda que el exponente sea menor que $d$; en el infinito, que sea mayor.` }
        ],
        pasos: [
          r`**$f$ con $a\le0$.** Entonces $0\le f\le1$ y $f$ se anula fuera de la bola unitaria: $\int f\le v_d<\infty$. Como $a\le0<d$, el enunciado se cumple.`,
          r`**$f$ con $a>0$: sus conjuntos de nivel.** Para $0<|x|\le1$, $f(x) = |x|^{-a}\ge1$, y $f(x)>2^k\iff|x|<2^{-k/a}$. Luego, salvo el origen (un punto),
$$E_{2^k} = \begin{cases}\{|x|\le1\} & k<0,\\ \{|x|<2^{-k/a}\} & k\ge0,\end{cases}\qquad m(E_{2^k}) = \begin{cases}v_d & k<0,\\ v_d\,2^{-kd/a} & k\ge0.\end{cases}$$`,
          r`**La serie de $f$.** $\sum_{k<0}2^k\,v_d = v_d$ es finita siempre, y
$$\sum_{k\ge0}2^k\,v_d\,2^{-kd/a} = v_d\sum_{k\ge0}\big(2^{1 - d/a}\big)^k$$
es geométrica: converge si y solo si $1 - d/a<0$, es decir, $a<d$. Por la parte 3, $f$ es integrable $\iff a<d$.`,
          r`**$g$ con $b\le0$.** Entonces $g\ge1$ en $\{|x|>1\}$, que tiene medida infinita: $\int g = \infty$. Como $b\le0<d$, también «$b>d$» es falso: el enunciado se cumple.`,
          r`**$g$ con $b>0$: sus conjuntos de nivel.** En $|x|>1$ vale $0<g<1$, así que $E_{2^k} = \varnothing$ si $k\ge0$. Si $k<0$, la condición $g(x)>2^k$ equivale a $1<|x|<2^{-k/b}$, y
$$m(E_{2^k}) = v_d\big(2^{-kd/b} - 1\big).$$`,
          r`**La serie de $g$.** Con $j = -k\ge1$:
$$\sum_{k<0}2^k\,m(E_{2^k}) = v_d\sum_{j\ge1}\Big(\big(2^{d/b - 1}\big)^j - 2^{-j}\Big).$$
Cada término es $\ge0$ y $\sum_j2^{-j} = 1$, así que la serie es finita si y solo si $\sum_j\big(2^{d/b - 1}\big)^j<\infty$, es decir, si y solo si $d/b - 1<0$, o sea $b>d$.`
        ],
        nota: r`No se usó ningún cambio de variables ni coordenadas polares: solo la medida de las bolas. Es la misma herramienta que pide el Ejercicio 3.` }
    ] },

  /* ------------------------------------------------------------ 3 */
  { n: 3,
    idea: r`Partir $\R^d$ en anillos diádicos $A_k = \{2^k<|x|\le2^{k+1}\}$. En cada anillo, $|x|$ y $1+|x|$ son constantes salvo un factor fijo, y la integral se vuelve dos series geométricas: hacia el origen ($k<0$) solo cuenta $p$; hacia el infinito ($k\ge0$) cuenta $p+q$.`,
    partes: [
      { et: '1', titulo: 'Anillos diádicos: la integral como una serie',
        pregunta: r`Escribir $\int_{\R^d}f$ como una suma sobre los anillos $A_k$ y reducir el problema a dos series.`,
        herramientas: [
          { nombre: 'Dilataciones', md: r`$m(\delta E) = \delta^d\,m(E)$ para $\delta>0$ (Cap. 1). Es una propiedad de la medida, no un cambio de variables en la integral.` },
          { ref: 'cor-1.10', md: r`$\int\sum_ka_k = \sum_k\int a_k$ para $a_k\ge0$; con $a_k = f\chi_{A_k}$ da $\int f = \sum_k\int_{A_k}f$.` },
          { ref: 'prop-1.6', md: r`Monotonía: si $c\,\varphi\le f\le C\,\varphi$ en un conjunto, lo mismo vale para las integrales sobre él.` }
        ],
        pasos: [
          r`$f$ es continua en $\R^d\setminus\{0\}$, luego medible, y $f>0$ ahí. (En el origen puede valer $\infty$: un punto es nulo.)`,
          r`Para $k\in\Z$ sea $A_k = \{x : 2^k<|x|\le2^{k+1}\}$. Son disjuntos, su unión es $\R^d\setminus\{0\}$, y $A_k = 2^kA_0$, así que
$$m(A_k) = 2^{kd}\,m(A_0),\qquad0<m(A_0)<\infty$$
($A_0$ contiene una bola pequeña y está dentro de la bola de radio $2$).`,
          r`Por el Corolario 1.10,
$$\int_{\R^d}f = \sum_{k<0}\int_{A_k}f + \sum_{k\ge0}\int_{A_k}f.$$
Todo es $\ge0$: $f$ es integrable si y solo si **las dos** series son finitas. Notar que $\bigcup_{k<0}A_k = \{0<|x|\le1\}$ y $\bigcup_{k\ge0}A_k = \{|x|>1\}$.`
        ] },

      { et: '2', titulo: r`Cerca del origen: finita $\iff p<d$`,
        pregunta: r`Probar que $\sum_{k<0}\int_{A_k}f<\infty$ si y solo si $p<d$.`,
        herramientas: [
          { nombre: 'Comparación en un anillo', md: r`Si $2^k<t\le2^{k+1}$, sea cual sea el signo de $p$:
$$\min(1,2^{-p})\,2^{-kp}\le t^{-p}\le\max(1,2^{-p})\,2^{-kp}.$$` },
          { nombre: 'Serie geométrica', md: r`$\sum_{j\ge1}2^{-j\alpha}<\infty\iff\alpha>0$.` }
        ],
        pasos: [
          r`Si $x\in A_k$ con $k<0$, entonces $1<1+|x|\le1+2^{k+1}\le2$, así que $(1+|x|)^{-q}$ queda entre $\min(1,2^{-q})$ y $\max(1,2^{-q})$: **cerca del origen el factor $(1+|x|)^{-q}$ no importa.**`,
          r`Con la comparación en un anillo hay constantes $0<c\le C<\infty$, que dependen solo de $p$ y $q$ (no de $k$), con $c\,2^{-kp}\le f\le C\,2^{-kp}$ en $A_k$. Integrando en $A_k$:
$$c\,m(A_0)\,2^{k(d-p)}\ \le\ \int_{A_k}f\ \le\ C\,m(A_0)\,2^{k(d-p)}.$$`,
          r`Con $j = -k$: $\sum_{k<0}2^{k(d-p)} = \sum_{j\ge1}2^{-j(d-p)}$, finita $\iff d - p>0$. Por las cotas, $\sum_{k<0}\int_{A_k}f<\infty\iff p<d$.`
        ] },

      { et: '3', titulo: r`Lejos del origen: finita $\iff p+q>d$`,
        pregunta: r`Probar que $\sum_{k\ge0}\int_{A_k}f<\infty$ si y solo si $p+q>d$, y concluir.`,
        herramientas: [
          { nombre: 'Comparación en un anillo', md: r`Para $k\ge0$ y $x\in A_k$: $2^k<1+|x|\le2^{k+2}$, así que $1+|x|$ es comparable a $2^k$ y $(1+|x|)^{-q}$ a $2^{-kq}$.` },
          { nombre: 'Serie geométrica', md: r`$\sum_{k\ge0}2^{k\alpha}<\infty\iff\alpha<0$.` }
        ],
        pasos: [
          r`Si $x\in A_k$ con $k\ge0$: $1+|x|>2^k$ y $1+|x|\le1+2^{k+1}\le2^{k+2}$. Escribiendo $1+|x| = 2^k\theta$ con $1<\theta\le4$, $(1+|x|)^{-q} = 2^{-kq}\theta^{-q}$ y $\theta^{-q}$ queda entre $\min(1,4^{-q})$ y $\max(1,4^{-q})$.`,
          r`Junto con la cota de $|x|^{-p}$: hay $0<c'\le C'$ (solo de $p,q$) con $c'\,2^{-k(p+q)}\le f\le C'\,2^{-k(p+q)}$ en $A_k$, y
$$c'\,m(A_0)\,2^{k(d-p-q)}\ \le\ \int_{A_k}f\ \le\ C'\,m(A_0)\,2^{k(d-p-q)}.$$`,
          r`La serie $\sum_{k\ge0}2^{k(d-p-q)}$ converge si y solo si $d - p - q<0$. Luego $\sum_{k\ge0}\int_{A_k}f$ es finita si y solo si $p+q>d$.`,
          r`**Conclusión.** Por la parte 1, $f$ es integrable si y solo si las dos series son finitas, es decir, si y solo si
$$p<d\qquad\text{y}\qquad p+q>d.$$`
        ] }
    ],
    cierre: r`Lectura: cerca de $0$, $f$ se comporta como $|x|^{-p}$; en el infinito, como $|x|^{-(p+q)}$. Cada zona se decide con las potencias del [[ej:2|Ejercicio 2]], que también sirve de atajo: comparar $f$ con $|x|^{-p}$ en $\{|x|\le1\}$ y con $|x|^{-(p+q)}$ en $\{|x|>1\}$.` },

  /* ------------------------------------------------------------ 4 */
  { n: 4,
    idea: r`(a) es el contraejemplo típico: converge a $0$ en todo punto, pero la masa se concentra junto a $x = 0$ y las integrales tienden a $1$. En (b) hay dominante ($e^{-x}$) pero no se sabe si hay convergencia puntual; se gana pasando a subsucesiones.`,
    partes: [
      { et: '(a)', titulo: r`$f_n(x) = n^2x(1-x)^n$`,
        pregunta: r`Calcular $f = \lim_nf_n$ en $[0,1]$ y decidir si $\lim_n\int_{[0,1]}f_n = \int_{[0,1]}f$.`,
        herramientas: [
          { nombre: 'Exponencial contra polinomio', md: r`Si $0\le r<1$, entonces $n^2r^n\to0$ (por ejemplo, porque la serie $\sum n^2r^n$ converge por el criterio del cociente).` },
          { ref: 'teo-1.5', md: r`Las $f_n$ son continuas: su integral de Lebesgue es la de Riemann y se calcula con las reglas del cálculo.` },
          { ref: 'lema-1.7', md: r`Fatou: $\int f\le\liminf\int f_n$ si $f_n\ge0$ y $f_n\to f$. La desigualdad puede ser estricta.` },
          { ref: 'teo-1.13', md: r`TCD: con una dominante integrable común el límite pasa. Si el límite **no** pasa, no hay dominante.` }
        ],
        pasos: [
          r`**Límite puntual.** $f_n(0) = f_n(1) = 0$ para todo $n$. Si $0<x<1$, con $r = 1 - x\in(0,1)$: $f_n(x) = x\,n^2r^n\to0$. Luego $f\equiv0$ e $\int_{[0,1]}f = 0$.`,
          r`**Las integrales.** Con el cambio $u = 1 - x$ (cálculo de Riemann: $f_n$ es continua),
$$\int_0^1n^2x(1-x)^n\,dx = n^2\int_0^1(1 - u)\,u^n\,du = n^2\Big(\frac1{n+1} - \frac1{n+2}\Big) = \frac{n^2}{(n+1)(n+2)}\longrightarrow1.$$`,
          r`**Respuesta: no.** $\lim_n\int_{[0,1]}f_n = 1\neq0 = \int_{[0,1]}f$: aquí no se pueden intercambiar límite e integral.`,
          r`**Por qué fallan los teoremas.** $f_n$ alcanza su máximo en $x = \frac1{n+1}$, donde vale $\frac{n^2}{n+1}\big(\frac n{n+1}\big)^n\sim\frac ne\to\infty$. No hay cota uniforme (no aplica el TCA), la sucesión no es monótona (no aplica el TCM) y **no puede haber** dominante integrable: si $|f_n|\le g\in L^1$, el TCD daría $\int f_n\to0$. La masa (área $\approx1$) se concentra en una franja cada vez más estrecha junto a $x = 0$, como en el ejemplo de la masa que se escapa. Fatou se cumple, con desigualdad estricta: $\int f = 0<1 = \liminf_n\int f_n$.`
        ] },

      { et: '(b)', titulo: r`Con desfases $r_n$ arbitrarios`,
        pregunta: r`Para cualquier sucesión $(r_n)$ de reales, probar que
$$\lim_{n\to\infty}\int_0^\infty e^{-x}\cos^n(x + r_n)\,dx = 0.$$`,
        herramientas: [
          { ref: 'teo-1.13', md: r`TCD: $h_n\to h$ c.t.p. y $|h_n|\le G$ con $G\in L^1$ $\Rightarrow\int h_n\to\int h$. Aquí $G(x) = e^{-x}$ en $[0,\infty)$, con $\int_0^\infty e^{-x}\,dx = 1$.` },
          { nombre: 'Principio de las subsucesiones', md: r`Una sucesión de números $I_n$ tiende a $0$ si y solo si **toda** subsucesión tiene, a su vez, una subsucesión que tiende a $0$.` },
          { nombre: 'Bolzano–Weierstrass', md: r`Toda sucesión en el compacto $[0,2\pi]$ tiene una subsucesión convergente.` },
          { nombre: 'Numerables son nulos', md: r`$\{x\ge0 : x + s\in\pi\Z\}$ es numerable, luego de medida $0$.` }
        ],
        pasos: [
          r`**La dificultad.** Sea $h_n(x) = e^{-x}\cos^n(x + r_n)$. La dominante está: $|h_n(x)|\le e^{-x}$. Pero **no** se sabe si $h_n(x)\to0$: como $r_n$ cambia con $n$, $x + r_n$ puede caer siempre en múltiplos de $\pi$ para un $x$ fijo (con $r_n = n\pi - x_0$, $|h_n(x_0)| = e^{-x_0}$ para todo $n$). El TCD no se aplica tal cual.`,
          r`**Llevar $r_n$ a un compacto.** El coseno tiene período $2\pi$: cambiando $r_n$ por $s_n\in[0,2\pi)$ con $r_n - s_n\in2\pi\Z$, $h_n$ no cambia.`,
          r`**Una sub-subsucesión buena.** Sea $I_n = \int_0^\infty h_n$ y sea $(n_k)$ una subsucesión cualquiera. Por Bolzano–Weierstrass hay una subsucesión suya (que seguimos llamando $(n_k)$) con $s_{n_k}\to s\in[0,2\pi]$.`,
          r`**Convergencia c.t.p. a lo largo de ella.** Sea $Z = \{x\ge0 : x + s\in\pi\Z\}$, numerable y por tanto nulo. Si $x\notin Z$, entonces $|\cos(x + s)|<1$; por continuidad del coseno, $|\cos(x + s_{n_k})|\to|\cos(x + s)|$, así que para $k$ grande $|\cos(x + s_{n_k})|\le\rho_x$, donde $\rho_x = \frac{1 + |\cos(x + s)|}2<1$, y
$$|h_{n_k}(x)|\le e^{-x}\rho_x^{\,n_k}\longrightarrow0.$$`,
          r`**TCD.** $h_{n_k}\to0$ c.t.p. en $[0,\infty)$ y $|h_{n_k}|\le e^{-x}$, integrable. Luego $I_{n_k}\to0$.`,
          r`**Conclusión.** Toda subsucesión de $(I_n)$ tiene una subsucesión que tiende a $0$; por el principio de las subsucesiones, $I_n\to0$. (Se probó algo más fuerte: $\int_0^\infty|h_n|\to0$.)`
        ],
        nota: r`Otra vía, sin subsucesiones: el conjunto donde $|\cos(x + r_n)|>1 - \eta$ ocupa, en cada intervalo de longitud $\pi$, una medida $\theta(\eta)$ que tiende a $0$ con $\eta$; fuera de él, $|h_n|\le e^{-x}(1-\eta)^n$. Sumando sobre los intervalos $[j\pi,(j+1)\pi)$ con el peso $e^{-j\pi}$ se obtiene $\limsup_n\int|h_n|\le\frac{\theta(\eta)}{1 - e^{-\pi}}$ para todo $\eta>0$.` }
    ] },

  /* ------------------------------------------------------------ 5 */
  { n: 5,
    idea: r`Convergencia en medida mira solo **dónde** $|f_k - f|$ es grande; la norma $L^1$ mira además **cuánto**. La desigualdad de Chebyshev da la flecha $L^1\Rightarrow$ medida; la masa que se escapa muestra que la otra flecha es falsa.`,
    partes: [
      { et: '1', titulo: r`Convergencia en $L^1$ $\Rightarrow$ convergencia en medida`,
        pregunta: r`Si $f_k\to f$ en $L^1$, probar que para todo $\varepsilon>0$, $m(\{|f_k - f|>\varepsilon\})\to0$.`,
        herramientas: [
          { nombre: 'Desigualdad de Chebyshev', md: r`Si $h$ es medible y $\varepsilon>0$: $m(\{|h|>\varepsilon\})\le\frac1\varepsilon\int|h|$. Sale de $\varepsilon\,\chi_{\{|h|>\varepsilon\}}\le|h|$ (es el Ejercicio 9 del libro).` },
          { ref: 'def-norma-L1', md: r`$f_k\to f$ en $L^1$ significa $\norm{f_k - f}_{L^1} = \int|f_k - f|\to0$.` },
          { ref: 'prop-1.6', md: r`Monotonía de la integral de no negativas.` }
        ],
        pasos: [
          r`**Chebyshev.** Sea $h$ medible, $\varepsilon>0$ y $A = \{|h|>\varepsilon\}$, que es medible. En $A$ se tiene $|h|>\varepsilon = \varepsilon\chi_A$; fuera de $A$, $\varepsilon\chi_A = 0\le|h|$. Así $\varepsilon\chi_A\le|h|$ en todo punto y, por monotonía, $\varepsilon\,m(A)\le\int|h|$.`,
          r`**Aplicarla a $h = f_k - f$.** Para cada $\varepsilon>0$,
$$m(\{|f_k - f|>\varepsilon\})\ \le\ \frac1\varepsilon\int|f_k - f| = \frac{\norm{f_k - f}_{L^1}}\varepsilon\ \longrightarrow\ 0\quad\text{cuando } k\to\infty,$$
que es exactamente la convergencia en medida.`,
          r`Lo mismo con $h = f_k - f_\ell$: una sucesión de Cauchy en $L^1$ es de Cauchy en medida.`
        ] },

      { et: '2', titulo: 'El recíproco es falso',
        pregunta: r`¿Convergencia en medida implica convergencia en $L^1$? Dar un contraejemplo.`,
        herramientas: [
          { ref: 'ej-fuga', md: r`$n\chi_{(0,1/n)}$ tiende a $0$ en todo punto y tiene integral $1$ para todo $n$.` },
          { nombre: 'Unicidad del límite en medida', md: r`Si $f_k\to f$ y $f_k\to g$ en medida, $f = g$ c.t.p., porque
$$\{|f - g|>2\varepsilon\}\subset\{|f_k - f|>\varepsilon\}\cup\{|f_k - g|>\varepsilon\}.$$` }
        ],
        pasos: [
          r`**Contraejemplo.** En $\R$ (o en $[0,1]$) sea $f_k = k\,\chi_{(0,1/k)}$ y $f = 0$. Para $\varepsilon>0$, $\{|f_k|>\varepsilon\}\subset(0,1/k)$, así que $m(\{|f_k - 0|>\varepsilon\})\le1/k\to0$: $f_k\to0$ en medida.`,
          r`Pero $\norm{f_k - 0}_{L^1} = k\cdot\frac1k = 1$ para todo $k$: **no** converge a $0$ en $L^1$. Tampoco a otra $g$: si $f_k\to g$ en $L^1$, por la parte 1 también en medida, y por unicidad $g = 0$ c.t.p., contradicción.`,
          r`**Incluso con convergencia uniforme.** $f_k = \frac1k\chi_{[0,k]}$ tiende a $0$ uniformemente en $\R$ (luego en medida) y $\norm{f_k}_{L^1} = 1$. Aquí la masa se escapa «a lo ancho» en vez de «a lo alto».`
        ],
        nota: r`Complemento (no se pide): lo que falta es una dominante. Si $f_k\to f$ en medida y $|f_k|\le g$ con $g\in L^1$, entonces sí $f_k\to f$ en $L^1$ (toda sucesión que converge en medida tiene una subsucesión que converge c.t.p., y ahí se aplica el TCD).` }
    ] },

  /* ------------------------------------------------------------ 6 */
  { n: 6,
    idea: r`Es el TCD con una dominante que se mueve. El truco: cortar $|f_n - f|$ a la altura de una dominante **fija** $G = g + |f|$; lo que sobresale por encima está controlado por $|g_n - g|$, que es pequeño en $L^1$.`,
    partes: [
      { et: '1', titulo: r`$f$ es medible e integrable`,
        pregunta: r`Ver que $f$ es medible e integrable en $[0,1]$, y así $G := g + |f|$ es una dominante integrable fija.`,
        herramientas: [
          { ref: 'lema-1.7', md: r`Fatou: $h_n\ge0$, $h_n\to h$ c.t.p. $\Rightarrow\int h\le\liminf\int h_n$.` },
          { nombre: 'Integrales y norma', md: r`$\big|\int g_n - \int g\big|\le\int|g_n - g|$, que es $\norm{g_n - g}_{L^1}$: la convergencia en $L^1$ arrastra la de las integrales.` },
          { nombre: 'Límites de medibles', md: r`Un límite c.t.p. de funciones medibles es medible (Cap. 1).` }
        ],
        pasos: [
          r`$f$ es medible por ser límite c.t.p. de las medibles $f_n$.`,
          r`$|f_n|\ge0$ y $|f_n|\to|f|$ c.t.p. Por Fatou y $|f_n|\le g_n$:
$$\int|f|\ \le\ \liminf_n\int|f_n|\ \le\ \liminf_n\int g_n = \int g<\infty,$$
donde $\int g_n\to\int g$ por la convergencia en $L^1$. Así $f$ es integrable y $G = g + |f|\ge0$ también.`
        ] },

      { et: '2', titulo: 'La desigualdad clave',
        pregunta: r`Con $\varphi_n = \min\big(|f_n - f|,\,G\big)$, probar que $|f_n - f|\le\varphi_n + |g_n - g|$ c.t.p.`,
        herramientas: [
          { nombre: 'Truncar a la altura de una dominante', md: r`$\min(h,G)$ ya está dominada por $G$; lo que queda, $h - \min(h,G) = (h - G)^+$, se controla aparte.` }
        ],
        pasos: [
          r`Fijemos $x$ fuera del nulo donde algo falla. Si $|f_n(x) - f(x)|\le G(x)$, entonces $\varphi_n(x) = |f_n(x) - f(x)|$ y la desigualdad es obvia.`,
          r`Si $|f_n(x) - f(x)|>G(x)$, entonces $\varphi_n(x) = G(x)$ y, usando $|f_n|\le g_n$,
$$|f_n - f| - G\ \le\ |f_n| + |f| - g - |f|\ =\ |f_n| - g\ \le\ g_n - g\ \le\ |g_n - g|.$$
Es decir, $|f_n - f|\le\varphi_n + |g_n - g|$ también en este caso.`
        ] },

      { et: '3', titulo: 'Conclusión con el TCD',
        pregunta: r`Deducir que $\norm{f_n - f}_{L^1([0,1])}\to0$.`,
        herramientas: [
          { ref: 'teo-1.13', md: r`TCD: $\varphi_n\to0$ c.t.p. y $0\le\varphi_n\le G\in L^1$ $\Rightarrow\int\varphi_n\to0$.` }
        ],
        pasos: [
          r`$0\le\varphi_n\le|f_n - f|\to0$ c.t.p., así que $\varphi_n\to0$ c.t.p.; y $0\le\varphi_n\le G$ con $G$ integrable **fija**. Por el TCD, $\int\varphi_n\to0$.`,
          r`Integrando la desigualdad clave:
$$\norm{f_n - f}_{L^1([0,1])} = \int|f_n - f|\ \le\ \int\varphi_n + \norm{g_n - g}_{L^1}\ \longrightarrow\ 0 + 0.$$`
        ],
        nota: r`La vía clásica (el «TCD generalizado»): por el Corolario 2.3, cada subsucesión tiene otra con $g_{n_k}\to g$ c.t.p. (y entonces $|f|\le g$ c.t.p.); Fatou aplicado a $g_{n_k} + g - |f_{n_k} - f|\ge0$ da $\limsup_k\int|f_{n_k} - f|\le0$, y el principio de las subsucesiones concluye. En ninguna de las dos vías importa que el dominio sea $[0,1]$.` }
    ] },

  /* ------------------------------------------------------------ 7 */
  { n: 7,
    idea: r`El TCD da una condición **suficiente**. Aquí la conclusión ($\int f_n\to0$) se cumple, pero la envolvente $\sup_nf_n$ se comporta como $\frac1{x\,\log(1/x)}$ cerca de $0$, que no es integrable: ninguna dominante integrable puede existir.`,
    partes: [
      { et: '1', titulo: r`$f_n\to0$ c.t.p.`,
        pregunta: r`Probar que $f_n(x)\to0$ para (casi) todo $x\in[0,1]$. Se toma $n\ge2$, para que $\log n>0$.`,
        herramientas: [
          { nombre: 'Convergencia puntual', md: r`Para ver $f_n(x)\to0$ basta que $f_n(x) = 0$ desde algún $n$ en adelante (que puede depender de $x$).` }
        ],
        pasos: [
          r`Si $x = 0$: $0\notin(0,1/n)$, así que $f_n(0) = 0$ para todo $n$.`,
          r`Si $0<x\le1$: para todo $n>1/x$ se tiene $1/n<x$, luego $x\notin(0,1/n)$ y $f_n(x) = 0$. Así $f_n(x)\to0$ para **todo** $x\in[0,1]$, no solo c.t.p.`
        ] },

      { et: '2', titulo: r`$\int_{[0,1]}f_n\to0$`,
        pregunta: r`Calcular $\int_{[0,1]}f_n$ y ver que tiende a $0$.`,
        herramientas: [
          { ref: 'def-integral-simple', md: r`$f_n$ es simple: $\int c\,\chi_E = c\,m(E)$.` }
        ],
        pasos: [
          r`Es una simple:
$$\int_{[0,1]}f_n = \frac n{\log n}\,m\big((0,1/n)\big) = \frac n{\log n}\cdot\frac1n = \frac1{\log n}\longrightarrow0.$$`,
          r`Comparar con la masa que se escapa: $n\chi_{(0,1/n)}$ tiene integral $1$. El factor $\frac1{\log n}$ es justo lo que hace tender la integral a $0$… muy despacio.`
        ] },

      { et: '3', titulo: 'No hay dominante integrable',
        pregunta: r`Probar que no existe $g\in L^1([0,1])$ con $f_n\le g$ c.t.p. para todo $n$.`,
        herramientas: [
          { nombre: 'La menor dominante', md: r`Si $f_n\le g$ c.t.p. para cada $n$, entonces $\sup_nf_n\le g$ c.t.p. (unión numerable de nulos). Hay dominante integrable $\iff\sup_nf_n$ es integrable.` },
          { ref: 'cor-1.10', md: r`Integrar término a término una serie de no negativas (aquí, sumar sobre intervalos disjuntos).` },
          { nombre: 'Una serie divergente', md: r`$\sum_{n\ge2}\frac1{n\log n} = \infty$, por el criterio de la integral: $\int_2^N\frac{dt}{t\log t}$ vale $\log\log N - \log\log2$, que tiende a $\infty$.` },
          { ref: 'teo-1.13', md: r`El TCD es suficiente, no necesario.` }
        ],
        pasos: [
          r`**Reducción.** Supongamos que hay $g\in L^1([0,1])$ con $f_n\le g$ c.t.p. para cada $n$. Fuera de la unión numerable de los nulos excepcionales, $f_n(x)\le g(x)$ para todos los $n$ a la vez; luego $F := \sup_{n\ge2}f_n\le g$ c.t.p. e $\int F\le\int g<\infty$. Basta ver que $\int F = \infty$.`,
          r`**Acotar $F$ por abajo en intervalos disjuntos.** Si $x\in\big[\frac1{n+1},\frac1n\big)$ con $n\ge2$, entonces $0<x<\frac1n$ y $F(x)\ge f_n(x) = \frac n{\log n}$. Los intervalos $\big[\frac1{n+1},\frac1n\big)$, $n\ge2$, son disjuntos y miden $\frac1n - \frac1{n+1} = \frac1{n(n+1)}$. Luego
$$F\ \ge\ \sum_{n\ge2}\frac n{\log n}\,\chi_{[\frac1{n+1},\frac1n)}.$$`,
          r`**Integrar.** Por el Corolario 1.10 y usando $n+1\le2n$:
$$\int_{[0,1]}F\ \ge\ \sum_{n\ge2}\frac n{\log n}\cdot\frac1{n(n+1)} = \sum_{n\ge2}\frac1{(n+1)\log n}\ \ge\ \frac12\sum_{n\ge2}\frac1{n\log n} = \infty.$$
Contradicción: no existe una dominante integrable.`
        ] }
    ],
    cierre: r`En el TCD la hipótesis «$|f_n|\le g$ con $g\in L^1$» es suficiente pero no necesaria. Lo que de verdad importa es que la masa no se escape; el $\log n$ la hace desaparecer, pero tan despacio que ninguna función integrable puede ir por encima de todas las $f_n$.` },

  /* ------------------------------------------------------------ 8 */
  { n: 8,
    idea: r`Es la Proposición 2.5 con dilataciones en lugar de traslaciones: probarlo para continuas de soporte compacto (continuidad uniforme) y pasar a toda $f\in L^1$ por densidad, cuidando que el error se controle con una constante **uniforme** en $\delta$ cerca de $1$.`,
    partes: [
      { et: '1', titulo: 'Para continuas de soporte compacto',
        pregunta: r`Con $D_\delta g(x) = g(\delta x)$: si $g$ es continua de soporte compacto, $\norm{D_\delta g - g}_{L^1}\to0$ cuando $\delta\to1$.`,
        herramientas: [
          { nombre: 'Continuidad uniforme', md: r`Una continua de soporte compacto es uniformemente continua en $\R^d$ (Heine–Cantor): dado $\eta>0$ hay $\rho>0$ con $|g(u) - g(v)|<\eta$ si $|u - v|<\rho$.` },
          { nombre: 'Acotada en un compacto', md: r`Si $|h|\le\eta$ y $h = 0$ fuera de $B$, entonces $\int|h|\le\eta\,m(B)$.` }
        ],
        pasos: [
          r`Sea $\operatorname{supp}g\subset B_R = \{|x|\le R\}$ y consideremos solo $\frac12\le\delta\le2$ (es lo que interesa cuando $\delta\to1$). Si $|x|>2R$, entonces $|\delta x|>R$ y $|x|>R$, así que $g(\delta x) = g(x) = 0$: la diferencia $D_\delta g - g$ se anula fuera de $B_{2R}$.`,
          r`Si $|x|\le2R$: $|\delta x - x| = |\delta - 1|\,|x|$, que es $\le2R\,|\delta - 1|$. Dado $\eta>0$, con el $\rho$ de la continuidad uniforme, si $|\delta - 1|<\rho/(2R)$ entonces $|g(\delta x) - g(x)|<\eta$ para todo $x$.`,
          r`Luego $\norm{D_\delta g - g}_{L^1}\le\eta\,m(B_{2R})$ para $\delta$ cerca de $1$. Como $\eta$ es arbitrario, $\norm{D_\delta g - g}_{L^1}\to0$.`
        ] },

      { et: '2', titulo: 'Lo que cuesta dilatar',
        pregunta: r`Para $h\in L^1(\R^d)$ y $\delta>0$, ver que $\norm{D_\delta h}_{L^1} = \delta^{-d}\norm h_{L^1}$.`,
        herramientas: [
          { ref: 'obs-invariancia', md: r`(5): $\delta^d\int f(\delta x)\,dx = \int f(x)\,dx$ para $\delta>0$ y $f\in L^1$.` }
        ],
        pasos: [
          r`Aplicando (5) a $|h|$: $\int|h(\delta x)|\,dx = \delta^{-d}\int|h(x)|\,dx$. En particular $D_\delta h\in L^1$ y $\norm{D_\delta h} = \delta^{-d}\norm h$.`,
          r`Para $\frac12\le\delta\le2$ vale $\delta^{-d}\le2^d$. **Esta cota uniforme es la que hace funcionar la densidad.** (Con traslaciones la constante era $1$.)`
        ] },

      { et: '3', titulo: 'Conclusión por densidad',
        pregunta: r`Probar que $\norm{D_\delta f - f}_{L^1}\to0$ cuando $\delta\to1$, para toda $f\in L^1(\R^d)$.`,
        herramientas: [
          { ref: 'teo-2.4', md: r`(iii): las continuas de soporte compacto son densas en $L^1$.` },
          { ref: 'prop-2.5', md: r`El mismo esquema con traslaciones: $\norm{f_h - f}\to0$ cuando $h\to0$.` }
        ],
        pasos: [
          r`Dado $\varepsilon>0$, sea $g$ continua de soporte compacto con $\norm{f - g}<\varepsilon$ (Teorema 2.4). Se escribe
$$D_\delta f - f = D_\delta(f - g) + (D_\delta g - g) + (g - f).$$`,
          r`Por la parte 2 con $h = f - g$ y la desigualdad triangular, para $\frac12\le\delta\le2$:
$$\norm{D_\delta f - f}\ \le\ 2^d\varepsilon + \norm{D_\delta g - g} + \varepsilon.$$`,
          r`Por la parte 1,
$$\limsup_{\delta\to1}\norm{D_\delta f - f}\le(2^d + 1)\,\varepsilon.$$
Como $\varepsilon$ es arbitrario, el límite es $0$: $f(\delta x)\to f(x)$ en $L^1$ cuando $\delta\to1$.`
        ] }
    ],
    cierre: r`Una $f\in L^1$ puede ser discontinua en todas partes, así que $f(\delta x)\to f(x)$ puede fallar en todo punto. Lo que sí vale es la continuidad **en norma**, que se hereda de las funciones buenas por densidad: es el argumento de la Proposición 2.5 y del Ejercicio 15.` },

  /* ------------------------------------------------------------ 9 */
  { n: 9,
    idea: r`(a) Picos cada vez más altos y más finos: área sumable aunque las alturas crezcan. (b) La continuidad uniforme impide los picos finos: si $|f|\ge\varepsilon$ en infinitos puntos lejanos, lo es en intervalos de un **mismo** ancho alrededor de ellos, y eso suma área infinita.`,
    partes: [
      { et: '(a)', titulo: r`Integrable y continua, con $\limsup_{x\to\infty}f = \infty$`,
        pregunta: r`Construir $f$ positiva, continua e integrable en $\R$ con $\limsup_{x\to\infty}f(x) = \infty$.`,
        herramientas: [
          { ref: 'cor-1.10', md: r`La integral de una serie de no negativas es la serie de las integrales.` },
          { ref: 'teo-1.5', md: r`Para continuas en intervalos la integral se calcula como en cálculo: el área de un triángulo es base por altura sobre dos.` },
          { nombre: 'La indicación del libro', md: r`Picos de altura $n$ y ancho $\sim n^{-3}$: área $\sim n^{-2}$, sumable.` }
        ],
        pasos: [
          r`**Carpas.** Para $n\ge2$ sea
$$T_n(x) = n\,\max\big(0,\ 1 - n^3|x - n|\big),$$
un triángulo continuo de altura $n$ en $x = n$, que se anula fuera de $[n - n^{-3},\,n + n^{-3}]$. Su integral es el área del triángulo: $\frac12\cdot\frac2{n^3}\cdot n = \frac1{n^2}$.`,
          r`Los soportes son disjuntos: el de $T_n$ termina en $n + n^{-3}$ y el de $T_{n+1}$ empieza en $(n+1) - (n+1)^{-3}$, que es mayor porque $n^{-3} + (n+1)^{-3}<1$ para $n\ge2$.`,
          r`**La función.** Sea
$$f(x) = \frac1{1+x^2} + \sum_{n\ge2}T_n(x).$$
Es **positiva**, porque $\frac1{1+x^2}>0$. Es **continua**: en cada intervalo acotado solo hay finitas carpas no nulas, así que ahí $f$ es una suma finita de continuas.`,
          r`**Integrable.** Por el Corolario 1.10,
$$\int_\R f = \int_\R\frac{dx}{1+x^2} + \sum_{n\ge2}\frac1{n^2} = \pi + \Big(\frac{\pi^2}6 - 1\Big)<\infty.$$
($\int_{-N}^N\frac{dx}{1+x^2} = 2\arctan N\to\pi$, y el TCM pasa al límite.)`,
          r`**Sin límite en el infinito.** $f(n)\ge T_n(n) = n$, así que $\limsup_{x\to\infty}f(x) = \infty$.`
        ],
        nota: r`Es la versión continua de la indicación ($n$ en $[n,n + 1/n^3)$): las carpas reemplazan a los escalones. Sus pendientes son $\pm n^4$: $f$ **no** es uniformemente continua, y la parte (b) dice que no podía serlo.` },

      { et: '(b)', titulo: r`Uniformemente continua e integrable $\Rightarrow f(x)\to0$`,
        pregunta: r`Si $f$ es uniformemente continua e integrable en $\R$, probar que $\lim_{|x|\to\infty}f(x) = 0$.`,
        herramientas: [
          { nombre: 'Continuidad uniforme', md: r`Dado $\eta>0$ hay $\delta>0$ tal que $|x - y|<\delta\Rightarrow|f(x) - f(y)|<\eta$, **con el mismo $\delta$ en todos los puntos**.` },
          { ref: 'prop-1.12', md: r`(i): la integral de $|f|$ fuera de una bola grande es tan pequeña como se quiera (otra forma de cerrar).` },
          { ref: 'cor-1.10', md: r`Aditividad sobre una familia numerable de intervalos disjuntos.` }
        ],
        pasos: [
          r`**Por contradicción.** Si no, hay $\varepsilon>0$ y puntos $x_k$ con $|x_k|\to\infty$ y $|f(x_k)|\ge\varepsilon$. Pasando a una subsucesión, $|x_{k+1}|\ge|x_k| + 2$; así $|x_j - x_k|\ge2$ si $j\neq k$.`,
          r`**Cada punto malo arrastra un intervalo.** Por continuidad uniforme (con $\eta = \varepsilon/2$) hay $\delta\in(0,1)$ tal que $|x - x_k|<\delta$ implica $|f(x) - f(x_k)|<\varepsilon/2$, y entonces
$$|f(x)|\ \ge\ |f(x_k)| - |f(x) - f(x_k)|\ >\ \varepsilon - \frac\varepsilon2 = \frac\varepsilon2\qquad\text{en } J_k = (x_k - \delta,\,x_k + \delta).$$
Lo clave: **el mismo $\delta$ sirve para todos los $k$**.`,
          r`**Sumar.** Los $J_k$ son disjuntos (sus centros distan $\ge2>2\delta$), así que
$$\int_\R|f|\ \ge\ \sum_k\int_{J_k}|f|\ \ge\ \sum_k2\delta\cdot\frac\varepsilon2 = \infty,$$
contradicción con que $f$ es integrable.`
        ],
        nota: r`Con la Proposición 1.12 (i): los $J_k$ con $k$ grande quedan fuera de cualquier bola dada, y cada uno aporta al menos $\delta\varepsilon$ a una cola que debería ser menor que $\delta\varepsilon$.` }
    ] },

  /* ------------------------------------------------------------ 10 */
  { n: 10,
    idea: r`«La máquina de escribir»: indicadores de cubos cada vez más pequeños que barren, una y otra vez, regiones cada vez más grandes. La norma es la medida del cubo, que tiende a $0$; pero cada punto es visitado en cada barrido.`,
    partes: [
      { et: '1', titulo: 'La construcción',
        pregunta: r`Construir una sucesión de cubos $Q_n\subset\R^d$ con $m(Q_n)\to0$ que pase infinitas veces por cada punto, y poner $f_n = \chi_{Q_n}$, $f = 0$.`,
        herramientas: [
          { nombre: 'Cubos diádicos', md: r`Para $k\ge1$, los cubos $\prod_{i=1}^d[j_i2^{-k},\,(j_i+1)2^{-k}]$ con $j_i\in\Z$ tienen medida $2^{-kd}$ y cubren $\R^d$.` },
          { nombre: 'La indicación del libro', md: r`En $\R$: $f_n = \chi_{I_n}$ con $m(I_n)\to0$ e intervalos que recorren cada punto una y otra vez.` }
        ],
        pasos: [
          r`Para cada $k\ge1$ sea $\mathcal Q_k$ la familia de los cubos diádicos **cerrados** de lado $2^{-k}$ contenidos en $[-k,k]^d$, es decir, con $-k2^k\le j_i<k2^k$. Es **finita** (tiene $(2k\,2^k)^d$ cubos) y su unión es $[-k,k]^d$.`,
          r`Se ponen todos en una sola lista: primero los de $\mathcal Q_1$ (en cualquier orden), luego los de $\mathcal Q_2$, y así sucesivamente. Queda una sucesión $Q_1,Q_2,Q_3,\dots$ y se define
$$f_n = \chi_{Q_n},\qquad f = 0.$$
Sea $k(n)$ el bloque al que pertenece $Q_n$; como cada bloque es finito, $k(n)\to\infty$ cuando $n\to\infty$.`,
          r`En $d = 1$ es la indicación del libro: intervalos de longitud $2^{-k}$ que barren $[-k,k]$, y luego vuelven a empezar, más finos y más anchos.`
        ] },

      { et: '2', titulo: r`$\norm{f - f_n}_{L^1}\to0$`,
        pregunta: r`Ver que $f_n\to f$ en $L^1(\R^d)$.`,
        herramientas: [
          { ref: 'def-norma-L1', md: r`$\norm{\chi_Q}_{L^1} = m(Q)$.` }
        ],
        pasos: [
          r`Como $k(n)\to\infty$,
$$\norm{f_n - 0}_{L^1} = m(Q_n) = 2^{-k(n)\,d}\longrightarrow0.$$`
        ] },

      { et: '3', titulo: r`$f_n(x)\to f(x)$ para ningún $x$`,
        pregunta: r`Ver que para todo $x\in\R^d$, $f_n(x)\not\to0$.`,
        herramientas: [
          { ref: 'cor-2.3', md: r`La convergencia en $L^1$ solo garantiza que **una subsucesión** converja c.t.p. Este ejercicio muestra que no se puede pedir más.` }
        ],
        pasos: [
          r`Fijemos $x\in\R^d$ y sea $|x|_\infty = \max_i|x_i|$. Para cada $k\ge|x|_\infty$, $x\in[-k,k]^d$, que es la unión de los cubos de $\mathcal Q_k$: algún cubo de ese bloque contiene a $x$, y para su índice $n$, $f_n(x) = 1$.`,
          r`Eso ocurre en infinitos bloques, así que $f_n(x) = 1$ para infinitos $n$ y $f_n(x)\not\to0 = f(x)$. De hecho $f_n(x)$ ni siquiera converge: en cada bloque $x$ está en a lo más $2^d$ de sus cubos, así que también $f_n(x) = 0$ infinitas veces.`,
          r`Consistencia con Riesz–Fischer: una subsucesión sí converge c.t.p. Tomando en cada bloque el cubo $[0,2^{-k}]^d$, se obtiene $\chi_{[0,2^{-k}]^d}(x)\to0$ para todo $x\neq0$.`
        ] }
    ] },

  /* ------------------------------------------------------------ 11 */
  { n: 11,
    idea: r`Fubini convierte «integrable en el cuadrado» en «integrable en casi todo corte». Basta **un** corte bueno $y_0$: entonces $|f(x)|\le|f(x) - f(y_0)| + |f(y_0)|$, y las dos cosas de la derecha son integrables en $[0,1]$.`,
    partes: [
      { et: '1', titulo: r`$|f(x) - f(y)|$ es medible en el cuadrado`,
        pregunta: r`Justificar que $h(x,y) = |f(x) - f(y)|$ es medible en $[0,1]^2$ (lo presupone el enunciado, pero conviene decir por qué).`,
        herramientas: [
          { ref: 'cor-3.7', md: r`Si $f$ es medible en $\R^{d_1}$, $(x,y)\mapsto f(x)$ es medible en $\R^{d_1}\times\R^{d_2}$; por simetría, $(x,y)\mapsto f(y)$ también.` }
        ],
        pasos: [
          r`Se extiende $f$ por $0$ fuera de $[0,1]$. Por el Corolario 3.7, $(x,y)\mapsto f(x)$ y $(x,y)\mapsto f(y)$ son medibles en $\R^2$. Como $f$ es a valores **finitos**, la diferencia $f(x) - f(y)$ está bien definida y es medible, y también su valor absoluto $h$.`
        ] },

      { et: '2', titulo: 'Un corte bueno',
        pregunta: r`Probar que para casi todo $y\in[0,1]$, $x\mapsto|f(x) - f(y)|$ es integrable en $[0,1]$, y elegir uno de esos $y$.`,
        herramientas: [
          { ref: 'teo-3.1', md: r`Fubini (i): si $h$ es integrable en el producto, para c.t.p. $y$ el corte $h^y$ es integrable.` },
          { ref: 'teo-3.2', md: r`Tonelli, para $h\ge0$: $\int\big(\int h\,dx\big)dy = \int h<\infty$ obliga a que $\int h(x,y)\,dx<\infty$ para c.t.p. $y$.` },
          { ref: 'prop-1.6', md: r`(v): una no negativa con integral finita es finita c.t.p.` }
        ],
        pasos: [
          r`$h\,\chi_{[0,1]^2}$ es integrable en $\R^2$ por hipótesis. Por Tonelli (o Fubini),
$$\int_0^1\Big(\int_0^1|f(x) - f(y)|\,dx\Big)dy = \int_{[0,1]^2}|f(x) - f(y)|\,dx\,dy<\infty.$$`,
          r`La función $y\mapsto\int_0^1|f(x) - f(y)|\,dx\ge0$ tiene integral finita, luego es finita c.t.p. (Proposición 1.6 (v)): el conjunto $Y$ de los $y\in[0,1]$ con $\int_0^1|f(x) - f(y)|\,dx<\infty$ tiene medida $1$.`,
          r`En particular $Y\neq\varnothing$: se puede **elegir** un $y_0\in Y$.`
        ] },

      { et: '3', titulo: 'Conclusión',
        pregunta: r`Deducir que $f$ es integrable en $[0,1]$.`,
        herramientas: [
          { nombre: 'Desigualdad triangular', md: r`$|a|\le|a - b| + |b|$; con $a = f(x)$ y $b = f(y_0)$ acota $|f|$ por algo integrable.` },
          { ref: 'prop-1.6', md: r`(iv): si $0\le\varphi\le\psi$ y $\psi$ es integrable, $\varphi$ también.` }
        ],
        pasos: [
          r`Para todo $x\in[0,1]$,
$$|f(x)|\le|f(x) - f(y_0)| + |f(y_0)|.$$`,
          r`El primer sumando es integrable en $[0,1]$ porque $y_0\in Y$. El segundo es una **constante finita** —aquí se usa que $f$ es a valores finitos—, integrable en $[0,1]$ porque $m([0,1]) = 1$.`,
          r`Por tanto
$$\int_0^1|f|\ \le\ \int_0^1|f(x) - f(y_0)|\,dx + |f(y_0)|\ <\ \infty,$$
y $f$ es integrable en $[0,1]$.`
        ],
        nota: r`«A valores finitos» sirve dos veces: para que $f(x) - f(y)$ tenga sentido y para que $|f(y_0)|<\infty$. El recíproco también vale: si $f\in L^1([0,1])$, entonces $|f(x) - f(y)|\le|f(x)| + |f(y)|$ es integrable en el cuadrado, con integral $\le2\norm f_{L^1}$ (Tonelli).` }
    ] },

  /* ------------------------------------------------------------ 12 */
  { n: 12,
    idea: r`El patrón de toda aplicación de Fubini, en tres pasos: **medibilidad** en el producto (Corolario 3.7), **integrabilidad** con Tonelli aplicado a $|F|$, y la **fórmula** con Fubini aplicado a $F$.`,
    partes: [
      { et: '1', titulo: r`$F(x,y) = f(x)g(y)$ es medible`,
        pregunta: r`Probar que $F$ es medible en $\R^{d_1}\times\R^{d_2}$.`,
        herramientas: [
          { ref: 'cor-3.7', md: r`$(x,y)\mapsto f(x)$ es medible en $\R^{d_1}\times\R^{d_2}$; por simetría, $(x,y)\mapsto g(y)$ también.` },
          { nombre: 'Producto de medibles', md: r`El producto de dos funciones medibles a valores finitos es medible (Cap. 1).` },
          { ref: 'prop-3.6', md: r`$m(N\times\R^{d_2}) = 0$ si $m(N) = 0$ (convención $0\cdot\infty = 0$): cambiar $f$ en un nulo cambia $F$ solo en un nulo.` }
        ],
        pasos: [
          r`$f$ y $g$ son integrables, luego finitas c.t.p. Cambiándolas en nulos $N_1\subset\R^{d_1}$ y $N_2\subset\R^{d_2}$ se pueden suponer finitas en todo punto; eso cambia $F$ solo en $(N_1\times\R^{d_2})\cup(\R^{d_1}\times N_2)$, que es nulo por la Proposición 3.6.`,
          r`Por el Corolario 3.7, $(x,y)\mapsto f(x)$ y $(x,y)\mapsto g(y)$ son medibles en $\R^{d_1}\times\R^{d_2}$, y su producto $F$ también.`
        ] },

      { et: '2', titulo: r`$F$ es integrable`,
        pregunta: r`Probar que
$$\int_{\R^{d_1}\times\R^{d_2}}|F| = \norm f_{L^1}\,\norm g_{L^1}<\infty.$$`,
        herramientas: [
          { ref: 'teo-3.2', md: r`Tonelli: para $H\ge0$ medible, $\int H = \int\big(\int H(x,y)\,dx\big)dy$ **siempre** (ambos lados pueden ser $\infty$). Sirve para **decidir** si $H$ es integrable.` }
        ],
        pasos: [
          r`$|F(x,y)| = |f(x)|\,|g(y)|\ge0$ es medible. Por Tonelli, integrando primero en $x$ (con $y$ fijo, $|g(y)|$ es una constante que sale de la integral):
$$\int_{\R^{d_1}\times\R^{d_2}}|F| = \int_{\R^{d_2}}\Big(\int_{\R^{d_1}}|f(x)|\,|g(y)|\,dx\Big)dy = \int_{\R^{d_2}}|g(y)|\,\norm f_{L^1}\,dy = \norm f_{L^1}\,\norm g_{L^1}.$$`,
          r`Es finito: $F$ es integrable en $\R^{d_1}\times\R^{d_2}$.`
        ] },

      { et: '3', titulo: r`$\int F = \int f\int g$`,
        pregunta: r`Probar la fórmula del enunciado.`,
        herramientas: [
          { ref: 'teo-3.1', md: r`Fubini: si $F$ es integrable en el producto, para c.t.p. $y$ el corte $F^y$ es integrable, $y\mapsto\int F^y$ es integrable, y la integral iterada es $\int F$.` }
        ],
        pasos: [
          r`Como $F$ es integrable, Fubini permite iterar $F$ misma, sin valor absoluto. Para cada $y$, el corte $F^y(x) = g(y)f(x)$ es un múltiplo de $f$: integrable, con $\int F^y = g(y)\int f$.`,
          r`Entonces
$$\int_{\R^{d_1}\times\R^{d_2}}f(x)g(y)\,dx\,dy = \int_{\R^{d_2}}\Big(g(y)\int_{\R^{d_1}}f\Big)dy = \int_{\R^{d_1}}f(x)\,dx\int_{\R^{d_2}}g(y)\,dy.$$`
        ],
        nota: r`El orden importa: primero Tonelli con $|F|$ (que no pide nada) y después Fubini con $F$ (que pide integrabilidad). Aplicar Fubini sin haber probado que $F\in L^1$ es el error típico. Con $f = \chi_{E_1}$ y $g = \chi_{E_2}$ se recupera $m(E_1\times E_2) = m(E_1)\,m(E_2)$.` }
    ] },

  /* ------------------------------------------------------------ 13 */
  { n: 13,
    idea: r`Una cizalla $(x,y)\mapsto(x + ay,\,y)$ desliza cada corte horizontal sin deformarlo; por Fubini (medida por cortes) y la invariancia por traslación, preserva la medida. Toda lineal invertible es producto de cizallas y una diagonal, y la diagonal multiplica la medida por $|\det|$.`,
    partes: [
      { et: '(a)', titulo: 'Cizalla triangular superior',
        pregunta: r`En $d = 2$, con $L(x,y) = (x + ay,\,y)$, probar que $m(L(E)) = m(E)$ para todo $E$ medible.`,
        herramientas: [
          { ref: 'cor-3.3', md: r`Si $E\subset\R^2$ es medible, para c.t.p. $y$ el corte $E^y$ es medible, y $m(E) = \int_\R m(E^y)\,dy$.` },
          { ref: 'obs-invariancia', md: r`Invariancia por traslación en $\R$: $m(A + h) = m(A)$, es decir, $\int\chi_A(x - h)\,dx = \int\chi_A(x)\,dx$.` },
          { nombre: 'Medibilidad de $L(E)$', md: r`Ejercicio 8 del Cap. 1: una lineal lleva medibles en medibles (el enunciado lo da por sabido).` }
        ],
        pasos: [
          r`**El inverso y el indicador.** $L$ es invertible, con $L^{-1}(x,y) = (x - ay,\,y)$, y un punto $(x,y)$ está en $L(E)$ si y solo si $L^{-1}(x,y)\in E$. Luego $\chi_{L(E)}(x,y) = \chi_E(x - ay,\,y)$.`,
          r`**Los cortes horizontales se trasladan.** Para $y$ fijo,
$$\big(L(E)\big)^y = \{x : (x - ay,\,y)\in E\} = E^y + ay:$$
la cizalla desliza cada corte horizontal $ay$ unidades, sin deformarlo.`,
          r`**Medir por cortes.** $L(E)$ es medible, así que el Corolario 3.3 se aplica a $L(E)$ y a $E$. Para c.t.p. $y$, $E^y$ es medible y su trasladado tiene la misma medida; por tanto
$$m(L(E)) = \int_\R m\big((L(E))^y\big)\,dy = \int_\R m(E^y + ay)\,dy = \int_\R m(E^y)\,dy = m(E).$$`
        ] },

      { et: '(b)', titulo: r`Caso general: $m(L(E)) = |\det L|\,m(E)$`,
        pregunta: r`Probar lo mismo para una cizalla triangular inferior, factorizar $L = L_1\Delta L_2$ y concluir $m(L(E)) = |\det L|\,m(E)$.`,
        herramientas: [
          { nombre: 'Dilataciones por coordenadas', md: r`Ejercicio 7 del Cap. 1: si $\Delta = \operatorname{diag}(\delta_1,\dots,\delta_d)$ con $\delta_i>0$, $m(\Delta E) = \delta_1\cdots\delta_d\,m(E)$. Las reflexiones $x_i\mapsto-x_i$ preservan la medida, así que vale con $|\delta_i|$.` },
          { nombre: 'Determinante', md: r`$\det(AB) = \det A\,\det B$, y una triangular con unos en la diagonal tiene determinante $1$.` },
          { ref: 'prop-3.6', md: r`$m(\R\times\{0\}) = \infty\cdot0 = 0$: una recta del plano es nula.` }
        ],
        pasos: [
          r`**Triangular inferior.** Si $L(x,y) = (x,\,y + bx)$, el mismo argumento con cortes **verticales**: $(L(E))_x = E_x + bx$ y
$$m(L(E)) = \int_\R m(E_x + bx)\,dx = \int_\R m(E_x)\,dx = m(E).$$`,
          r`**La factorización.** Sea $L = \begin{pmatrix}\alpha&\beta\\\gamma&\delta\end{pmatrix}$ invertible. Si $\alpha\neq0$, se comprueba multiplicando que
$$L = \begin{pmatrix}1&0\\\gamma/\alpha&1\end{pmatrix}\begin{pmatrix}\alpha&0\\0&\det L/\alpha\end{pmatrix}\begin{pmatrix}1&\beta/\alpha\\0&1\end{pmatrix} = L_1\,\Delta\,L_2.$$
Si $\alpha = 0$, entonces $\gamma\neq0$ y $L' = \begin{pmatrix}1&1\\0&1\end{pmatrix}L$ tiene entrada $(1,1)$ igual a $\gamma\neq0$; se factoriza $L'$, y $L = \begin{pmatrix}1&-1\\0&1\end{pmatrix}L'$ es de nuevo un producto de cizallas y una diagonal.`,
          r`**Componer.** Cada cizalla preserva la medida (parte (a) y el paso anterior) y $\Delta$ la multiplica por $|\det\Delta|$. Como la imagen de un medible por una lineal es medible, se aplica factor a factor:
$$m(L(E)) = m\big(L_1(\Delta(L_2E))\big) = m\big(\Delta(L_2E)\big) = |\det\Delta|\,m(L_2E) = |\det\Delta|\,m(E) = |\det L|\,m(E),$$
porque $\det L_1 = \det L_2 = 1$ y el determinante es multiplicativo: $\det L = \det\Delta$.`,
          r`**Si $\det L = 0$.** $L(\R^2)$ es una recta por el origen (o el origen), que es la imagen de $\R\times\{0\}$ por alguna lineal invertible $M$. Por lo ya probado,
$$m(L(E))\le m\big(M(\R\times\{0\})\big) = |\det M|\cdot0 = 0,$$
y la fórmula vale: $0 = 0\cdot m(E)$.`,
          r`**Caso particular.** Una rotación $R$ tiene $|\det R| = 1$: **la medida de Lebesgue es invariante por rotaciones.**`
        ],
        nota: r`En $\R^d$ es igual: la cizalla elemental $x_i\mapsto x_i + a\,x_j$ ($i\neq j$) desliza cada recta paralela al eje $i$, y Fubini en $\R\times\R^{d-1}$ muestra que preserva la medida. La eliminación gaussiana escribe toda lineal invertible como producto de cizallas elementales y una diagonal.` }
    ] },

  /* ------------------------------------------------------------ 14 */
  { n: 14,
    idea: r`Escribir $f(x)g(x)$ como el **área** del rectángulo $[0,f(x))\times[0,g(x))$ en el plano $(t,s)$, y cambiar el orden de integración con Tonelli: integrar primero en $x$ produce $m(F_t\cap G_s)$.`,
    partes: [
      { et: '1', titulo: r`$f(x)g(x)$ como un área`,
        pregunta: r`Para $x$ fijo, probar que
$$f(x)g(x) = \int_{[0,\infty)^2}\chi_{\{f(x)>t\}}\,\chi_{\{g(x)>s\}}\,dt\,ds.$$`,
        herramientas: [
          { nombre: 'Un número como integral', md: r`Para $a\in[0,\infty)$: $a = m([0,a)) = \int_0^\infty\chi_{\{t<a\}}\,dt$.` },
          { ref: 'prop-3.6', md: r`$m(E_1\times E_2) = m(E_1)\,m(E_2)$: el área de un rectángulo es base por altura.` },
          { ref: 'cor-3.8', md: r`La integral como área bajo la gráfica. Aquí se hace con dos funciones a la vez.` }
        ],
        pasos: [
          r`Fijemos $x$. Los $(t,s)\in[0,\infty)^2$ con $f(x)>t$ y $g(x)>s$ forman el rectángulo $[0,f(x))\times[0,g(x))$. Por la Proposición 3.6,
$$\int_{[0,\infty)^2}\chi_{\{f(x)>t\}}\,\chi_{\{g(x)>s\}}\,dt\,ds = m\big([0,f(x))\times[0,g(x))\big) = f(x)\,g(x).$$
(Si $f(x) = 0$ o $g(x) = 0$, el rectángulo es vacío y los dos lados valen $0$.)`
        ] },

      { et: '2', titulo: r`El conjunto $A$ es medible en $\R^{d+2}$`,
        pregunta: r`Probar que es medible el conjunto
$$A = \{(x,t,s)\in\R^d\times[0,\infty)^2 : f(x)>t,\ g(x)>s\}.$$`,
        herramientas: [
          { ref: 'cor-3.7', md: r`$(x,t,s)\mapsto f(x)$ es medible en $\R^d\times\R^2$ (y lo mismo con $g$).` },
          { nombre: 'Continuas son medibles', md: r`$(x,t,s)\mapsto t$ y $(x,t,s)\mapsto s$ son continuas, luego medibles; restas de medibles finitas son medibles.` }
        ],
        pasos: [
          r`Por el Corolario 3.7, $\Phi(x,t,s) = f(x)$ y $\Psi(x,t,s) = g(x)$ son medibles en $\R^d\times\R^2$; son finitas porque $f,g$ toman valores en $[0,\infty)$. Luego $\Phi - t$ y $\Psi - s$ son medibles, y
$$A = \{\Phi - t>0\}\cap\{\Psi - s>0\}\cap\big(\R^d\times[0,\infty)^2\big)$$
es intersección de tres medibles.`,
          r`Otra forma: intercalando un racional,
$$\{(x,t) : f(x)>t\} = \bigcup_{r\in\Q}\{f>r\}\times(-\infty,r),$$
unión numerable de productos de medibles.`
        ] },

      { et: '3', titulo: 'Tonelli en los dos órdenes',
        pregunta: r`Deducir que $(t,s)\mapsto m(F_t\cap G_s)$ es medible y que
$$\int_{\R^d}fg\,dx = \int_{[0,\infty)^2}m(F_t\cap G_s)\,dt\,ds.$$`,
        herramientas: [
          { ref: 'teo-3.2', md: r`Tonelli: para $H\ge0$ medible, los cortes son medibles c.t.p., las integrales parciales son medibles, y las dos iteradas valen $\int H$ (también si es $\infty$).` },
          { ref: 'cor-3.3', md: r`Tonelli para un indicador: la medida de un conjunto es la integral de las medidas de sus cortes.` },
          { nombre: 'Completitud de la medida', md: r`Una función que coincide c.t.p. con una medible es medible.` }
        ],
        pasos: [
          r`Se aplica Tonelli a $H = \chi_A\ge0$ en $\R^d\times\R^2$, en los dos órdenes.`,
          r`**Primero en $(t,s)$.** Para $x$ fijo, el corte de $A$ es $[0,f(x))\times[0,g(x))$, de medida $f(x)g(x)$ por la parte 1:
$$m(A) = \int_{\R^d}\Big(\int_{\R^2}\chi_A(x,t,s)\,dt\,ds\Big)dx = \int_{\R^d}f(x)\,g(x)\,dx.$$`,
          r`**Primero en $x$.** Para $(t,s)\in[0,\infty)^2$ fijo, el corte es el conjunto de los $x$ con $f(x)>t$ y $g(x)>s$, es decir, $F_t\cap G_s$: medible **para todo** $(t,s)$. Fuera de $[0,\infty)^2$ el corte es vacío. Tonelli dice que la función $(t,s)\mapsto m(F_t\cap G_s)$, que es $\int\chi_A(x,t,s)\,dx$, es medible (lo garantiza c.t.p.; aquí está definida en todo punto y coincide c.t.p. con una medible, así que es medible) y
$$m(A) = \int_{[0,\infty)^2}m(F_t\cap G_s)\,dt\,ds.$$`,
          r`Igualando las dos expresiones de $m(A)$ se obtiene la fórmula, en $[0,\infty]$: los dos lados pueden valer $\infty$ a la vez.`
        ],
        nota: r`Con $g\equiv1$: $G_s = \R^d$ si $s<1$ y $G_s = \varnothing$ si $s\ge1$, y queda la «fórmula de la capa» $\int f = \int_0^\infty m(\{f>t\})\,dt$.` }
    ] },

  /* ------------------------------------------------------------ 15 */
  { n: 15,
    idea: r`Trasladar por medio período de la onda $e^{-2\pi ix\cdot\xi}$ le cambia el signo. Promediando $\hat f(\xi)$ con su versión trasladada aparece $f - f_{\xi'}$, cuya norma tiende a $0$ por la continuidad de las traslaciones en $L^1$.`,
    partes: [
      { et: '1', titulo: 'La identidad de la indicación',
        pregunta: r`Con $\xi' = \frac12\frac\xi{|\xi|^2}$ ($\xi\neq0$), probar que
$$\hat f(\xi) = \frac12\int_{\R^d}\big[f(x) - f(x - \xi')\big]e^{-2\pi ix\cdot\xi}\,dx.$$`,
        herramientas: [
          { ref: 'obs-invariancia', md: r`(4): $\int h(x - \eta)\,dx = \int h(x)\,dx$ para toda $h\in L^1$ (también compleja) y todo $\eta\in\R^d$.` },
          { nombre: 'Medio período', md: r`$\xi'\cdot\xi = \frac12$, así que $e^{2\pi i\xi'\cdot\xi} = e^{\pi i} = -1$: trasladar por $\xi'$ cambia de signo la onda.` }
        ],
        pasos: [
          r`Sea $h(x) = f(x)\,e^{-2\pi ix\cdot\xi}$, integrable porque $|h| = |f|$. Por la invariancia por traslación, trasladando por $\xi'$:
$$\hat f(\xi) = \int h(x)\,dx = \int h(x - \xi')\,dx = \int f(x - \xi')\,e^{-2\pi i(x - \xi')\cdot\xi}\,dx.$$`,
          r`Como $e^{-2\pi i(x - \xi')\cdot\xi} = e^{-2\pi ix\cdot\xi}\,e^{2\pi i\xi'\cdot\xi}$ y $\xi'\cdot\xi = \frac{|\xi|^2}{2|\xi|^2} = \frac12$:
$$\hat f(\xi) = -\int_{\R^d}f(x - \xi')\,e^{-2\pi ix\cdot\xi}\,dx.$$`,
          r`Promediando con la definición de $\hat f(\xi)$:
$$\hat f(\xi) = \frac12\int_{\R^d}\big[f(x) - f(x - \xi')\big]\,e^{-2\pi ix\cdot\xi}\,dx.$$`
        ] },

      { et: '2', titulo: r`Conclusión: $\hat f(\xi)\to0$`,
        pregunta: r`Deducir que $\hat f(\xi)\to0$ cuando $|\xi|\to\infty$.`,
        herramientas: [
          { ref: 'prop-2.5', md: r`$\norm{f_h - f}_{L^1}\to0$ cuando $h\to0$, con $f_h(x) = f(x - h)$.` },
          { nombre: 'Desigualdad triangular', md: r`$\big|\int F\big|\le\int|F|$, y $|e^{i\theta}| = 1$.` }
        ],
        pasos: [
          r`Tomando módulo en la identidad de la parte 1:
$$|\hat f(\xi)|\ \le\ \frac12\int_{\R^d}|f(x) - f(x - \xi')|\,dx = \frac12\,\norm{f - f_{\xi'}}_{L^1}.$$`,
          r`Cuando $|\xi|\to\infty$, $|\xi'| = \frac1{2|\xi|}\to0$, y por la Proposición 2.5, $\norm{f_{\xi'} - f}_{L^1}\to0$. Luego $\hat f(\xi)\to0$.`
        ],
        nota: r`Otra vía, por densidad: para $g = \chi_R$ con $R = \prod_j[a_j,b_j]$ se calcula
$$\hat g(\xi) = \prod_{j=1}^d\frac{e^{-2\pi ib_j\xi_j} - e^{-2\pi ia_j\xi_j}}{-2\pi i\xi_j};$$
cada factor tiene módulo $\le\min\big(b_j - a_j,\ \frac1{\pi|\xi_j|}\big)$, y si $|\xi|\to\infty$ algún $|\xi_j|\ge|\xi|/\sqrt d$ tiende a $\infty$. Por linealidad vale para escalonadas, y como $|\hat f - \hat g|\le\norm{f - g}$ (Proposición 4.1), para toda $f\in L^1$.` }
    ],
    cierre: r`El lema no da ninguna velocidad de decaimiento. Por eso, para una $f\in L^1$ general, $\hat f$ no tiene por qué estar en $L^1$, y la fórmula de inversión necesita la hipótesis extra $\hat f\in L^1$ (Teorema 4.2).` }
];

export function desarrollo(n) {
  return DESARROLLOS.find(d => d.n === Number(n)) || null;
}
