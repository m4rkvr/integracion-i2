/* §1 — La integral de Lebesgue: propiedades básicas y teoremas de convergencia
   (Stein & Shakarchi, Real Analysis, Cap. 2, §1, pp. 49–68)

   Convención de este archivo y de todos los de content/materia/:
     · lo que viene del libro va en bloques `p`, `def`, `thm` (enunciado y
       demo), `ejemplo`, `quote`;
     · lo que NO es del libro —la idea en una frase, dónde se falla, las
       notas de método— va en `idea`, `trampa` y bloques `nota`, y se pinta
       en azul con la etiqueta «Nota de estudio». No se mezclan.          */
const r = String.raw;

export default {
  id: 's1',
  num: '1',
  corto: 'Lebesgue',
  titulo: 'La integral de Lebesgue',
  bajada: 'Propiedades básicas y teoremas de convergencia',
  temas: ['I', 'II'],
  dibujo: 'embudo',
  resumen: r`La integral se construye en cuatro etapas —simples, acotadas de soporte finito, no negativas, integrables— y en cada una se demuestra un teorema que deja intercambiar límite e integral. Al final: convergencia acotada, Fatou, convergencia monótona y convergencia dominada.`,
  partes: [

  /* ================================================================ 1.1 */
  {
    id: '1-1',
    num: '1.1',
    corto: 'Simples',
    titulo: 'Etapa 1: funciones simples',
    resumen: r`La forma canónica, la integral de una simple y sus cinco propiedades.`,
    bloques: [

      { t: 'quote', autor: 'H. Lebesgue, 1903', md:
        r`Es para resolver estos problemas, y no por amor a las complicaciones, que he introducido en este libro una definición de la integral más general que la de Riemann.` },

      { t: 'p', md:
        r`La integral de Lebesgue en $\R^d$ se define **paso a paso**, sobre familias de funciones cada vez más grandes. En cada etapa se comprueba que la integral es lineal y monótona, y se demuestra un teorema de convergencia que permite **intercambiar la integral con un límite**. Las cuatro etapas son:` },

      { t: 'p', md:
        r`1. Funciones simples.
2. Funciones acotadas con soporte en un conjunto de medida finita.
3. Funciones no negativas.
4. Funciones integrables (el caso general).` },

      { t: 'p', md:
        r`Desde el principio **todas las funciones se suponen medibles**. Al comienzo se trabaja con funciones a valores reales finitos; más adelante se admiten valores extendidos ($\pm\infty$) y valores complejos.` },

      { t: 'def', id: 'def-canonica', nombre: 'Función simple y forma canónica', md:
        r`Una **función simple** es una suma finita
$$\varphi(x) = \sum_{k=1}^{N} a_k\,\chi_{E_k}(x),$$
con $E_k$ medibles de medida finita y $a_k$ constantes. Una misma simple admite muchas escrituras (por ejemplo $0 = \chi_E - \chi_E$), pero hay una privilegiada: la **forma canónica** es la única escritura en que los $a_k$ son **distintos y no nulos** y los $E_k$ son **disjuntos**. Se obtiene tomando los valores no nulos $c_1,\dots,c_M$ de $\varphi$ y $F_k = \{x : \varphi(x) = c_k\}$.` },

      { t: 'def', id: 'def-integral-simple', nombre: 'Integral de una función simple', md:
        r`Si $\varphi = \sum_{k=1}^{M} c_k\,\chi_{F_k}$ está en forma canónica,
$$\int_{\R^d} \varphi(x)\,dx = \sum_{k=1}^{M} c_k\, m(F_k).$$
Si $E$ es medible de medida finita, $\varphi\chi_E$ también es simple y se define $\int_E \varphi = \int \varphi\,\chi_E$. A veces se escribe $\int \varphi\,dm$ para subrayar que se integra respecto de la medida de Lebesgue $m$; casi siempre, simplemente $\int \varphi$.` },

      { t: 'thm', id: 'prop-1.1', kind: 'proposicion', num: '1.1',
        nombre: 'Propiedades de la integral de simples',
        enunciado:
          r`La integral de funciones simples satisface:
- **(i) Independencia de la representación.** Si $\varphi = \sum_{k=1}^N a_k\chi_{E_k}$ es *cualquier* representación, entonces $\int \varphi = \sum_{k=1}^N a_k\, m(E_k)$.
- **(ii) Linealidad.** Si $\varphi,\psi$ son simples y $a,b\in\R$, entonces $\int(a\varphi + b\psi) = a\int\varphi + b\int\psi$.
- **(iii) Aditividad.** Si $E$ y $F$ son disjuntos de medida finita, $\int_{E\cup F}\varphi = \int_E\varphi + \int_F\varphi$.
- **(iv) Monotonía.** Si $\varphi\le\psi$ son simples, $\int\varphi \le \int\psi$.
- **(v) Desigualdad triangular.** $|\varphi|$ es simple y $\left|\int\varphi\right| \le \int|\varphi|$.`,
        idea:
          r`Todo sale de (i): una vez que el valor no depende de cómo se escriba $\varphi$, lo demás es álgebra de sumas finitas.`,
        demo: [
          r`**(i), $E_k$ disjuntos.** Para cada valor no nulo $a$ de los $a_k$ sea $E'_a = \bigcup_{a_k = a} E_k$. Son disjuntos, $m(E'_a) = \sum_{a_k=a} m(E_k)$ y $\varphi = \sum_a a\,\chi_{E'_a}$ es la forma canónica, así que $\int\varphi = \sum_a a\,m(E'_a) = \sum_k a_k\,m(E_k)$.`,
          r`**(i), caso general.** Se *refina* la familia: hay $E_1^*,\dots,E_n^*$ disjuntos con $\bigcup_k E_k = \bigcup_j E_j^*$ y cada $E_k$ unión de los $E_j^*$ que contiene (Ejercicio 1). Con $a_j^* = \sum_{E_k\supset E_j^*} a_k$ se tiene $\varphi = \sum_j a_j^*\chi_{E_j^*}$, caso ya visto: $\int\varphi = \sum_j a_j^*\,m(E_j^*) = \sum_k a_k \sum_{E_j^*\subset E_k} m(E_j^*) = \sum_k a_k\,m(E_k)$.`,
          r`**(ii)** se sigue de (i) usando cualquier representación de $\varphi$ y $\psi$. **(iii)** de $\chi_{E\cup F} = \chi_E + \chi_F$ y (ii).`,
          r`**(iv)** Si $\eta \ge 0$ es simple, su forma canónica tiene coeficientes $\ge 0$, luego $\int\eta \ge 0$; se aplica a $\eta = \psi - \varphi$.`,
          r`**(v)** Con $\varphi$ en forma canónica, $|\varphi| = \sum_k |a_k|\chi_{E_k}$, y $\left|\sum_k a_k\,m(E_k)\right| \le \sum_k |a_k|\,m(E_k) = \int|\varphi|$.`
        ] },

      { t: 'p', md:
        r`Una observación que se arrastra a todas las etapas siguientes: **si dos simples coinciden en casi todo punto, sus integrales son iguales.**` }
    ]
  },

  /* ================================================================ 1.2 */
  {
    id: '1-2',
    num: '1.2',
    corto: 'Acotadas',
    titulo: 'Etapa 2: acotadas con soporte de medida finita',
    resumen: r`El lema que define la integral por aproximación, y el teorema de convergencia acotada.`,
    bloques: [

      { t: 'def', id: 'def-soporte', nombre: 'Soporte', md:
        r`El **soporte** de una función medible $f$ es el conjunto donde no se anula,
$$\operatorname{supp}(f) = \{x : f(x) \neq 0\},$$
que es medible. Se dice que $f$ está **soportada en** $E$ si $f(x) = 0$ para todo $x\notin E$. En esta etapa interesan las $f$ medibles, acotadas y con $m(\operatorname{supp} f) < \infty$.` },

      { t: 'p', md:
        r`Del capítulo anterior (Teorema 4.2 del Cap. 1): si $f$ está acotada por $M$ y soportada en $E$, existe una sucesión de simples $\{\varphi_n\}$, todas acotadas por $M$ y soportadas en $E$, con $\varphi_n(x)\to f(x)$ para todo $x$. El lema siguiente es lo que permite **definir** la integral de $f$ como límite de las integrales de esas simples.` },

      { t: 'thm', id: 'lema-1.2', kind: 'lema', num: '1.2',
        enunciado:
          r`Sea $f$ acotada y soportada en un conjunto $E$ de medida finita. Si $\{\varphi_n\}_{n\ge1}$ es **cualquier** sucesión de simples acotadas por $M$, soportadas en $E$ y con $\varphi_n(x)\to f(x)$ para c.t.p. $x$, entonces:
- **(i)** existe el límite $\displaystyle\lim_{n\to\infty}\int\varphi_n$;
- **(ii)** si $f = 0$ c.t.p., ese límite es $0$.`,
        idea:
          r`Egorov: en un conjunto de medida finita la convergencia c.t.p. es *casi* uniforme. En la parte buena, la uniformidad controla; en la mala, el tamaño $\varepsilon$ por la cota $2M$.`,
        demo: [
          r`Como $m(E)<\infty$, dado $\varepsilon>0$ el **teorema de Egorov** da un cerrado $A_\varepsilon\subset E$ con $m(E - A_\varepsilon)\le\varepsilon$ y $\varphi_n\to f$ uniformemente en $A_\varepsilon$.`,
          r`Con $I_n = \int\varphi_n$:
$$|I_n - I_m| \le \int_{A_\varepsilon}|\varphi_n - \varphi_m| + \int_{E-A_\varepsilon}|\varphi_n - \varphi_m| \le \int_{A_\varepsilon}|\varphi_n - \varphi_m| + 2M\varepsilon.$$`,
          r`Por la convergencia uniforme, $|\varphi_n(x) - \varphi_m(x)|<\varepsilon$ en $A_\varepsilon$ para $n,m$ grandes, así que $|I_n - I_m| \le m(E)\,\varepsilon + 2M\varepsilon$. Como $\varepsilon$ es arbitrario, $\{I_n\}$ es de Cauchy y converge.`,
          r`Para (ii), si $f=0$ el mismo argumento da $|I_n| \le m(E)\,\varepsilon + M\varepsilon$, luego $I_n\to0$.`
        ],
        usa: ['def-integral-simple'] },

      { t: 'def', id: 'def-integral-acotada', nombre: 'Integral de una acotada con soporte de medida finita', md:
        r`Si $f$ es acotada con $m(\operatorname{supp} f)<\infty$, se define
$$\int f(x)\,dx = \lim_{n\to\infty}\int \varphi_n(x)\,dx,$$
donde $\{\varphi_n\}$ es cualquier sucesión de simples con $|\varphi_n|\le M$, soportadas en $\operatorname{supp}(f)$ y con $\varphi_n\to f$ c.t.p. El límite existe por [[lema-1.2|el Lema 1.2 (i)]] y **no depende de la sucesión**: si $\{\psi_n\}$ es otra, $\eta_n = \varphi_n - \psi_n$ son simples acotadas por $2M$ que tienden a $0$ c.t.p., y por el Lema 1.2 (ii) $\int\eta_n\to0$. Para $E$ medible, $\int_E f = \int f\chi_E$. Si $f$ ya era simple, esta integral coincide con la de la etapa 1.` },

      { t: 'thm', id: 'prop-1.3', kind: 'proposicion', num: '1.3',
        enunciado:
          r`Si $f$ y $g$ son acotadas y soportadas en conjuntos de medida finita:
- **(i) Linealidad.** $\int(af+bg) = a\int f + b\int g$ para $a,b\in\R$.
- **(ii) Aditividad.** Si $E,F\subset\R^d$ son disjuntos, $\int_{E\cup F} f = \int_E f + \int_F f$.
- **(iii) Monotonía.** Si $f\le g$, $\int f\le\int g$.
- **(iv) Desigualdad triangular.** $|f|$ también es acotada con soporte de medida finita, y $\left|\int f\right|\le\int|f|$.`,
        idea: r`Se aproxima por simples y se pasa al límite en [[prop-1.1|la Proposición 1.1]].`,
        usa: ['prop-1.1'] },

      { t: 'thm', id: 'teo-1.4', kind: 'teorema', num: '1.4', sigla: 'TCA', nombre: 'Convergencia acotada',
        enunciado:
          r`Sea $\{f_n\}$ una sucesión de funciones medibles, **todas acotadas por $M$**, **soportadas en un mismo $E$ de medida finita**, con $f_n(x)\to f(x)$ c.t.p. Entonces $f$ es medible, acotada, soportada en $E$ (c.t.p.) y
$$\int|f_n - f|\to0 \quad\text{cuando } n\to\infty.$$
En consecuencia, $\displaystyle\int f_n\to\int f$.`,
        idea:
          r`Es la demostración del Lema 1.2 otra vez: Egorov parte $E$ en un trozo donde la convergencia es uniforme y otro de medida $\le\varepsilon$ donde basta la cota $2M$.`,
        demo: [
          r`De las hipótesis, $|f|\le M$ c.t.p. y $f$ se anula fuera de $E$ salvo en un conjunto nulo. Por la desigualdad triangular basta ver que $\int|f_n - f|\to0$.`,
          r`Dado $\varepsilon>0$, Egorov da $A_\varepsilon\subset E$ medible con $m(E - A_\varepsilon)\le\varepsilon$ y $f_n\to f$ uniformemente en $A_\varepsilon$: para $n$ grande, $|f_n(x) - f(x)|\le\varepsilon$ en $A_\varepsilon$.`,
          r`Entonces, para $n$ grande,
$$\int|f_n - f| \le \int_{A_\varepsilon}|f_n - f| + \int_{E-A_\varepsilon}|f_n - f| \le \varepsilon\,m(E) + 2M\,m(E - A_\varepsilon) \le \varepsilon\,(m(E) + 2M).$$
Como $\varepsilon$ es arbitrario, se concluye.`
        ],
        trampa:
          r`Las **dos** hipótesis son necesarias: una cota **uniforme** $M$ y un soporte **común** de medida finita. $f_n = n\chi_{(0,1/n)}$ rompe la primera; $f_n = \chi_{[n,n+1]}$ rompe la segunda. En ambos casos $f_n\to0$ pero $\int f_n = 1$.`,
        usa: ['lema-1.2', 'def-integral-acotada'] },

      { t: 'p', md:
        r`El teorema es un enunciado sobre **intercambiar límite e integral**: dice exactamente que $\lim_n\int f_n = \int\lim_n f_n$.` },

      { t: 'thm', id: 'obs-integral-nula', kind: 'observacion', num: '',
        nombre: 'Integral nula de una función no negativa',
        enunciado:
          r`Si $f\ge0$ es acotada, soportada en un $E$ de medida finita, y $\int f = 0$, entonces $f = 0$ c.t.p.`,
        demo: [
          r`Sea $E_k = \{x\in E : f(x)\ge 1/k\}$. Como $k^{-1}\chi_{E_k}\le f$, por monotonía $k^{-1}\,m(E_k)\le\int f = 0$, así que $m(E_k) = 0$ para todo $k$.`,
          r`Como $\{x : f(x)>0\} = \bigcup_{k\ge1}E_k$, se tiene $f = 0$ c.t.p.`
        ],
        usa: ['prop-1.3'] }
    ]
  },

  /* ================================================================ 1.3 */
  {
    id: '1-3',
    num: '1.3',
    corto: 'Riemann',
    titulo: 'Riemann y Lebesgue',
    resumen: r`Toda función Riemann integrable es Lebesgue integrable, con la misma integral.`,
    bloques: [

      { t: 'p', md:
        r`Ahora se muestra que las funciones integrables en el sentido de Riemann también lo son en el de Lebesgue. Junto con el teorema de convergencia acotada, esto resuelve uno de los problemas que motivan la teoría: en Riemann el límite de integrables acotadas no tiene por qué ser integrable; en Lebesgue sí lo es, y la integral pasa al límite.` },

      { t: 'thm', id: 'teo-1.5', kind: 'teorema', num: '1.5', nombre: 'Riemann ⇒ Lebesgue',
        enunciado:
          r`Si $f$ es Riemann integrable en el intervalo cerrado $[a,b]$, entonces $f$ es medible y
$$\int_{[a,b]}^{\mathcal R} f(x)\,dx = \int_{[a,b]}^{\mathcal L} f(x)\,dx,$$
donde a la izquierda está la integral de Riemann y a la derecha la de Lebesgue.`,
        idea:
          r`Encerrar $f$ entre escalonadas $\varphi_k\uparrow$ y $\psi_k\downarrow$ cuyas integrales de Riemann convergen a la de $f$; en escalonadas las dos integrales coinciden, y el TCA lleva la igualdad al límite.`,
        demo: [
          r`Por definición, una $f$ Riemann integrable es acotada, $|f|\le M$. Por la definición de integrabilidad de Riemann hay escalonadas $\{\varphi_k\}$, $\{\psi_k\}$ con $|\varphi_k|,|\psi_k|\le M$,
$$\varphi_1\le\varphi_2\le\cdots\le f\le\cdots\le\psi_2\le\psi_1,$$
$$\lim_k\int^{\mathcal R}_{[a,b]}\varphi_k = \lim_k\int^{\mathcal R}_{[a,b]}\psi_k = \int^{\mathcal R}_{[a,b]} f. \tag{2}$$`,
          r`Para escalonadas las dos integrales coinciden directamente de la definición:
$$\int^{\mathcal R}_{[a,b]}\varphi_k = \int^{\mathcal L}_{[a,b]}\varphi_k,\qquad \int^{\mathcal R}_{[a,b]}\psi_k = \int^{\mathcal L}_{[a,b]}\psi_k. \tag{3}$$`,
          r`Sean $\tilde\varphi = \lim_k\varphi_k$ y $\tilde\psi = \lim_k\psi_k$ (límites de sucesiones monótonas). Son medibles, $\tilde\varphi\le f\le\tilde\psi$, y por el [[teo-1.4|TCA]], $\int^{\mathcal L}\varphi_k\to\int^{\mathcal L}\tilde\varphi$ y $\int^{\mathcal L}\psi_k\to\int^{\mathcal L}\tilde\psi$.`,
          r`Con (2) y (3): $\int^{\mathcal L}_{[a,b]}(\tilde\psi - \tilde\varphi) = 0$. Como $\tilde\psi - \tilde\varphi\ge0$, por [[obs-integral-nula|la observación tras el TCA]] $\tilde\psi = \tilde\varphi$ c.t.p., luego $\tilde\varphi = \tilde\psi = f$ c.t.p. y **$f$ es medible**.`,
          r`Finalmente $\varphi_k\to f$ c.t.p., así que por definición $\int^{\mathcal L}\varphi_k\to\int^{\mathcal L} f$, y por (2) y (3) las dos integrales de $f$ coinciden.`
        ],
        usa: ['teo-1.4', 'obs-integral-nula'] },

      { t: 'nota', tono: 'metodo', titulo: 'Integrales superior e inferior de Riemann', md:
        r`Para $f$ acotada en $I=[a,b]$, la **integral superior de Darboux** es el ínfimo de las sumas superiores, o —lo mismo— el ínfimo de $\int_I\psi$ sobre las **escalonadas** $\psi\ge f$:
$$\overline{\int_I} f = \inf\Big\{\int_I\psi : \psi\ \text{escalonada},\ \psi\ge f\Big\},\qquad \underline{\int_I} f = \sup\Big\{\int_I\varphi : \varphi\ \text{escalonada},\ \varphi\le f\Big\}.$$
$f$ es Riemann integrable si y solo si ambas coinciden. La demostración del Teorema 1.5 vive exactamente de estas dos sucesiones de escalonadas. El [[ej:1|Ejercicio 1]] pide ver que en la superior se pueden usar **continuas** en vez de escalonadas.` },

      { t: 'nota', tono: 'idea', titulo: 'El criterio de Lebesgue (no está en este capítulo)', md:
        r`Una $f$ acotada en $[a,b]$ es Riemann integrable **si y solo si** su conjunto de discontinuidades tiene medida cero. No se demuestra en el Cap. 2, pero es la forma más rápida de decidir si una función concreta cae dentro del Teorema 1.5.` }
    ]
  },

  /* ================================================================ 1.4 */
  {
    id: '1-4',
    num: '1.4',
    corto: 'No negativas',
    titulo: 'Etapa 3: funciones no negativas',
    resumen: r`La integral como supremo, Fatou, convergencia monótona y series.`,
    bloques: [

      { t: 'p', md:
        r`Se integran ahora funciones medibles **no negativas, no necesariamente acotadas**, y se permite que tomen el valor $+\infty$ (en un conjunto medible). Se usa la convención de que el supremo de un conjunto no acotado de números positivos es $+\infty$.` },

      { t: 'def', id: 'def-integral-positiva', nombre: 'Integral de una función no negativa', md:
        r`Si $f\ge0$ es medible, su integral (extendida) de Lebesgue es
$$\int f(x)\,dx = \sup_g \int g(x)\,dx,$$
donde el supremo recorre las $g$ medibles con $0\le g\le f$, **acotadas y soportadas en un conjunto de medida finita**. Hay dos casos: si el supremo es finito, $\int f<\infty$, se dice que $f$ es **Lebesgue integrable** (o **integrable**). Para $E$ medible, $\int_E f = \int f\chi_E$.` },

      { t: 'ejemplo', id: 'ej-potencias', titulo: 'Las potencias de $|x|$', md:
        r`En $\R^d$ sean
$$f_a(x) = \begin{cases}|x|^{-a} & |x|\le1\\ 0 & |x|>1\end{cases}\qquad\qquad F_a(x) = \frac{1}{1+|x|^a}.$$
Entonces **$f_a$ es integrable exactamente cuando $a<d$** y **$F_a$ es integrable exactamente cuando $a>d$**. Cerca del origen manda que el exponente sea menor que la dimensión; en el infinito, que sea mayor. (Ver [[ej-cola-potencia|el ejemplo tras el Corolario 1.10]] y el [[ej:2|Ejercicio 2]].)` },

      { t: 'thm', id: 'prop-1.6', kind: 'proposicion', num: '1.6',
        enunciado:
          r`La integral de funciones medibles no negativas cumple:
- **(i) Linealidad.** Si $f,g\ge0$ y $a,b>0$, $\int(af+bg) = a\int f + b\int g$.
- **(ii) Aditividad.** Si $E,F$ son disjuntos y $f\ge0$, $\int_{E\cup F}f = \int_E f + \int_F f$.
- **(iii) Monotonía.** Si $0\le f\le g$, $\int f\le\int g$.
- **(iv)** Si $g$ es integrable y $0\le f\le g$, entonces $f$ es integrable.
- **(v)** Si $f$ es integrable, $f(x)<\infty$ para c.t.p. $x$.
- **(vi)** Si $\int f = 0$, entonces $f(x) = 0$ para c.t.p. $x$.`,
        demo: [
          r`De (i)–(iv) solo (i) no es inmediato. Con $a=b=1$: si $\varphi\le f$ y $\psi\le g$ son acotadas de soporte finito, $\varphi+\psi\le f+g$ también lo es, así que $\int f + \int g\le\int(f+g)$.`,
          r`Recíproco: si $\eta\le f+g$ es acotada de soporte finito, sean $\eta_1 = \min(f,\eta)$ y $\eta_2 = \eta - \eta_1$. Entonces $\eta_1\le f$, $\eta_2\le g$, ambas acotadas de soporte finito, y $\int\eta = \int\eta_1 + \int\eta_2\le\int f + \int g$. Supremo en $\eta$.`,
          r`**(v)** Sean $E_k = \{f\ge k\}$ y $E_\infty = \{f=\infty\}$. Como $\int f\ge\int\chi_{E_k}f\ge k\,m(E_k)$, se tiene $m(E_k)\to0$; y $E_k\searrow E_\infty$, así que $m(E_\infty) = 0$ (Corolario 3.3 del Cap. 1).`,
          r`**(vi)** es la misma cuenta que [[obs-integral-nula|la observación tras el TCA]].`
        ],
        usa: ['def-integral-positiva', 'obs-integral-nula'] },

      { t: 'ejemplo', id: 'ej-fuga', titulo: 'La masa que se escapa', md:
        r`¿Si $f_n\ge0$ y $f_n\to f$ c.t.p., vale $\int f_n\to\int f$? **No.** Con
$$f_n(x) = \begin{cases} n & 0<x<1/n\\ 0 & \text{si no,}\end{cases}$$
se tiene $f_n(x)\to0$ para todo $x$, pero $\int f_n = 1$ para todo $n$. Aquí el límite de las integrales es **mayor** que la integral del límite, y eso es lo que pasa en general.` },

      { t: 'thm', id: 'lema-1.7', kind: 'lema', num: '1.7', sigla: 'Fatou', nombre: 'Fatou',
        enunciado:
          r`Si $\{f_n\}$ son medibles con $f_n\ge0$ y $\lim_{n}f_n(x) = f(x)$ para c.t.p. $x$, entonces
$$\int f\le\liminf_{n\to\infty}\int f_n.$$
No se excluyen los casos $\int f = \infty$ ni $\liminf\int f_n = \infty$.`,
        idea:
          r`Se prueba contra cada «testigo» $g\le f$ acotado de soporte finito: truncar las $f_n$ a $\min(g,f_n)$ las deja en el mundo del TCA.`,
        demo: [
          r`Sea $0\le g\le f$ acotada y soportada en un $E$ de medida finita. Con $g_n = \min(g,f_n)$: $g_n$ es medible, soportada en $E$, acotada por la cota de $g$, y $g_n\to g$ c.t.p.`,
          r`Por el [[teo-1.4|TCA]], $\int g_n\to\int g$. Como $g_n\le f_n$, $\int g_n\le\int f_n$, luego $\int g\le\liminf_n\int f_n$.`,
          r`Tomando supremo sobre todas esas $g$ se obtiene $\int f\le\liminf_n\int f_n$ por [[def-integral-positiva|la definición]].`
        ],
        trampa:
          r`La desigualdad puede ser estricta (el [[ej-fuga|ejemplo de la masa que se escapa]]), y la hipótesis $f_n\ge0$ no se puede quitar: con $f_n = -n\chi_{(0,1/n)}$ falla.`,
        usa: ['teo-1.4', 'def-integral-positiva'] },

      { t: 'thm', id: 'cor-1.8', kind: 'corolario', num: '1.8',
        enunciado:
          r`Si $f\ge0$ es medible y $\{f_n\}$ son medibles no negativas con $f_n(x)\le f(x)$ y $f_n(x)\to f(x)$ c.t.p., entonces
$$\lim_{n\to\infty}\int f_n = \int f.$$`,
        demo: [
          r`Como $f_n\le f$ c.t.p., $\int f_n\le\int f$ para todo $n$, así que $\limsup_n\int f_n\le\int f$.`,
          r`Con [[lema-1.7|Fatou]], $\int f\le\liminf_n\int f_n$. Las dos desigualdades dan el límite.`
        ],
        usa: ['lema-1.7'] },

      { t: 'def', id: 'def-monotona', nombre: r`Notación $f_n\nearrow f$ y $f_n\searrow f$`, md:
        r`Se escribe $f_n\nearrow f$ si $f_n(x)\le f_{n+1}(x)$ c.t.p. para todo $n\ge1$ y $\lim_n f_n(x) = f(x)$ c.t.p. Análogamente, $f_n\searrow f$ si $f_n(x)\ge f_{n+1}(x)$ c.t.p. y $f_n\to f$ c.t.p.` },

      { t: 'thm', id: 'cor-1.9', kind: 'corolario', num: '1.9', sigla: 'TCM', nombre: 'Convergencia monótona',
        enunciado:
          r`Si $\{f_n\}$ son medibles no negativas con $f_n\nearrow f$, entonces
$$\lim_{n\to\infty}\int f_n = \int f.$$`,
        idea:
          r`Es el [[cor-1.8|Corolario 1.8]] con $f_n\le f$ garantizado por la monotonía. Vale aunque $\int f = \infty$.`,
        trampa:
          r`Hacia **abajo** no funciona sin más: $f_n = \chi_{[n,\infty)}\searrow0$ y $\int f_n = \infty$ para todo $n$. Para sucesiones decrecientes hace falta que $\int f_1<\infty$ (y entonces es convergencia dominada).`,
        usa: ['cor-1.8', 'def-monotona'] },

      { t: 'thm', id: 'cor-1.10', kind: 'corolario', num: '1.10', nombre: 'Series de funciones no negativas',
        enunciado:
          r`Si $a_k(x)\ge0$ es medible para cada $k\ge1$, entonces
$$\int\sum_{k=1}^\infty a_k(x)\,dx = \sum_{k=1}^\infty\int a_k(x)\,dx.$$
Si $\sum_k\int a_k$ es finita, la serie $\sum_k a_k(x)$ converge para c.t.p. $x$.`,
        demo: [
          r`Sean $f_n = \sum_{k=1}^n a_k$ y $f = \sum_{k=1}^\infty a_k$. Las $f_n$ son medibles, $f_n\le f_{n+1}$ y $f_n\to f$. Como $\int f_n = \sum_{k=1}^n\int a_k$, el [[cor-1.9|TCM]] da la igualdad.`,
          r`Si $\sum\int a_k<\infty$, $\sum a_k$ es integrable y por [[prop-1.6|la Proposición 1.6 (v)]] es finita c.t.p.`
        ],
        usa: ['cor-1.9', 'prop-1.6'] },

      { t: 'ejemplo', id: 'ej-borel-cantelli', titulo: 'Borel–Cantelli, otra vez', md:
        r`Si $E_1,E_2,\dots$ son medibles con $\sum_k m(E_k)<\infty$, el conjunto de puntos que están en **infinitos** $E_k$ tiene medida cero. Basta tomar $a_k = \chi_{E_k}$: un punto está en infinitos $E_k$ si y solo si $\sum_k a_k(x) = \infty$; la hipótesis dice que $\sum_k\int a_k<\infty$, y el [[cor-1.10|Corolario 1.10]] dice que la serie es finita c.t.p.` },

      { t: 'ejemplo', id: 'ej-cola-potencia', titulo: 'La cola de $1/|x|^{d+1}$, por anillos diádicos', md:
        r`Sea $f(x) = |x|^{-d-1}$ para $x\neq0$. Entonces $f$ es integrable fuera de cualquier bola $|x|\ge\varepsilon$ y
$$\int_{|x|\ge\varepsilon} f(x)\,dx\le\frac{C}{\varepsilon}.$$
Con los anillos $A_k = \{2^k\varepsilon<|x|\le2^{k+1}\varepsilon\}$ y $g = \sum_{k\ge0}(2^k\varepsilon)^{-d-1}\chi_{A_k}$ se tiene $f\le g$ en $|x|\ge\varepsilon$. Cada $A_k$ es una dilatación de factor $2^k\varepsilon$ de $A = \{1<|x|\le2\}$, así que $m(A_k) = (2^k\varepsilon)^d m(A)$, y por el [[cor-1.10|Corolario 1.10]]
$$\int g = \sum_{k\ge0}\frac{m(A_k)}{(2^k\varepsilon)^{d+1}} = \frac{m(A)}{\varepsilon}\sum_{k\ge0}2^{-k} = \frac{C}{\varepsilon},\qquad C = 2m(A).$$
Por invariancia bajo dilataciones, además, $\int_{|x|\ge\varepsilon}\frac{dx}{|x|^{d+1}} = \frac1\varepsilon\int_{|x|\ge1}\frac{dx}{|x|^{d+1}}$.` },

      { t: 'nota', tono: 'metodo', titulo: 'La técnica de los anillos diádicos', md:
        r`Partir $\R^d$ en capas $\{2^k<|x|\le2^{k+1}\}$ donde $|x|$ es «casi constante» convierte una integral en una **serie geométrica** que se decide a ojo. Es exactamente lo que piden el [[ej:2|Ejercicio 2]] (vía los conjuntos $\{2^k<f\le2^{k+1}\}$) y el [[ej:3|Ejercicio 3]] (sin cambio de variables).` }
    ]
  },

  /* ================================================================ 1.5 */
  {
    id: '1-5',
    num: '1.5',
    corto: 'Caso general',
    titulo: 'Etapa 4: el caso general',
    resumen: r`Integrables con signo, continuidad absoluta, convergencia dominada y funciones complejas.`,
    bloques: [

      { t: 'def', id: 'def-integrable', nombre: 'Función integrable y su integral', md:
        r`Una $f$ medible a valores reales es **(Lebesgue) integrable** si la función no negativa $|f|$ es integrable en el sentido de la etapa 3. Con
$$f^+(x) = \max(f(x),0),\qquad f^-(x) = \max(-f(x),0),$$
se tiene $f^\pm\ge0$, $f = f^+ - f^-$ y $f^\pm\le|f|$, así que ambas son integrables y se define
$$\int f = \int f^+ - \int f^-.$$` },

      { t: 'p', md:
        r`**No depende de la descomposición.** Si $f = f_1 - f_2 = g_1 - g_2$ con $f_i,g_i\ge0$ integrables, entonces $f_1 + g_2 = g_1 + f_2$; por linealidad para no negativas $\int f_1 + \int g_2 = \int g_1 + \int f_2$, y como todo es finito, $\int f_1 - \int f_2 = \int g_1 - \int g_2$.` },

      { t: 'p', md:
        r`**Convención c.t.p.** La integrabilidad y el valor de la integral no cambian si se modifica $f$ en un conjunto de medida cero. Por eso se admite que las funciones estén indefinidas en conjuntos nulos; una integrable es finita c.t.p. ([[prop-1.6|Proposición 1.6 (v)]]), así que $f+g$ tiene sentido para integrables $f,g$. Hablar de «una función» es, en realidad, hablar de la clase de todas las que coinciden con ella c.t.p.` },

      { t: 'thm', id: 'prop-1.11', kind: 'proposicion', num: '1.11',
        enunciado:
          r`La integral de funciones Lebesgue integrables es **lineal, aditiva, monótona** y satisface la **desigualdad triangular** $\left|\int f\right|\le\int|f|$.`,
        idea: r`Se aplica a $f^+$ y $f^-$ lo ya probado para no negativas.`,
        usa: ['def-integrable', 'prop-1.6'] },

      { t: 'thm', id: 'prop-1.12', kind: 'proposicion', num: '1.12', nombre: 'Colas pequeñas y continuidad absoluta',
        enunciado:
          r`Si $f$ es integrable en $\R^d$, para todo $\varepsilon>0$:
- **(i)** existe un conjunto de medida finita $B$ (por ejemplo una bola) con $\displaystyle\int_{B^c}|f|<\varepsilon$;
- **(ii)** existe $\delta>0$ tal que $\displaystyle\int_E|f|<\varepsilon$ siempre que $m(E)<\delta$.

La condición (ii) se llama **continuidad absoluta**.`,
        idea:
          r`Dos truncaciones monótonas —en el espacio ($f\chi_{B_N}$) y en la altura ($f\chi_{\{f\le N\}}$)— y el TCM se encarga del resto.`,
        demo: [
          r`Cambiando $f$ por $|f|$, sea $f\ge0$.`,
          r`**(i)** Con $B_N$ la bola de radio $N$ centrada en $0$ y $f_N = f\chi_{B_N}$: $f_N\ge0$, $f_N\le f_{N+1}$ y $f_N\to f$. Por el [[cor-1.9|TCM]], $\int f_N\to\int f$, así que para algún $N$, $0\le\int f - \int f\chi_{B_N}<\varepsilon$. Como $1 - \chi_{B_N} = \chi_{B_N^c}$, eso es $\int_{B_N^c}f<\varepsilon$.`,
          r`**(ii)** Sea $f_N = f\chi_{E_N}$ con $E_N = \{f\le N\}$. De nuevo $f_N\nearrow f$ y por el TCM hay $N$ con $\int(f - f_N)<\varepsilon/2$. Se elige $\delta$ con $N\delta<\varepsilon/2$. Si $m(E)<\delta$,
$$\int_E f = \int_E(f - f_N) + \int_E f_N\le\int(f - f_N) + N\,m(E)<\frac\varepsilon2 + \frac\varepsilon2 = \varepsilon.$$`
        ],
        trampa:
          r`(i) **no** dice que $f(x)\to0$ cuando $|x|\to\infty$. Una integrable puede tener picos cada vez más altos hacia el infinito ([[ej:9|Ejercicio 9]]).`,
        usa: ['cor-1.9'] },

      { t: 'thm', id: 'teo-1.13', kind: 'teorema', num: '1.13', sigla: 'TCD', nombre: 'Convergencia dominada',
        enunciado:
          r`Sea $\{f_n\}$ una sucesión de funciones medibles con $f_n(x)\to f(x)$ c.t.p. Si $|f_n(x)|\le g(x)$ con **$g$ integrable**, entonces
$$\int|f_n - f|\to0\quad\text{cuando } n\to\infty,$$
y en consecuencia $\displaystyle\int f_n\to\int f$.`,
        idea:
          r`Cortar donde $g$ es grande o $|x|$ es grande: fuera, $g$ se come todo (Prop. 1.12); dentro, las $f_n$ están acotadas en un conjunto de medida finita y manda el TCA.`,
        demo: [
          r`Para $N\ge0$ sea $E_N = \{x : |x|\le N,\ g(x)\le N\}$. Dado $\varepsilon>0$, argumentando como en [[prop-1.12|la Proposición 1.12 (i)]], hay $N$ con $\int_{E_N^c}g<\varepsilon$.`,
          r`Las $f_n\chi_{E_N}$ están acotadas por $N$ y soportadas en un conjunto de medida finita, así que por el [[teo-1.4|TCA]] $\int_{E_N}|f_n - f|<\varepsilon$ para todo $n$ grande.`,
          r`Como $|f_n - f|\le 2g$ c.t.p.,
$$\int|f_n - f| = \int_{E_N}|f_n - f| + \int_{E_N^c}|f_n - f|\le\int_{E_N}|f_n - f| + 2\int_{E_N^c}g\le\varepsilon + 2\varepsilon = 3\varepsilon$$
para todo $n$ grande.`
        ],
        trampa:
          r`La dominante tiene que ser **una sola** $g$ para todas las $f_n$, e **integrable**. Que cada $f_n$ sea integrable no basta: el [[ej:7|Ejercicio 7]] es una sucesión con $\int f_n\to0$ que no admite dominante integrable.`,
        usa: ['teo-1.4', 'prop-1.12'] },

      { t: 'nota', tono: 'metodo', titulo: 'Los cuatro teoremas de un vistazo', md:
        r`Todos responden a la misma pregunta —¿cuándo $\lim\int f_n = \int\lim f_n$?— con hipótesis distintas. Elegir cuál usar es mirar qué se sabe de las $f_n$.` },

      { t: 'tabla', estudio: true,
        cols: ['Teorema', 'Hipótesis', 'Conclusión'],
        filas: [
          [r`[[teo-1.4|TCA 1.4]]`, r`$|f_n|\le M$, todas soportadas en un $E$ con $m(E)<\infty$, $f_n\to f$ c.t.p.`, r`$\int|f_n - f|\to0$`],
          [r`[[lema-1.7|Fatou 1.7]]`, r`$f_n\ge0$, $f_n\to f$ c.t.p.`, r`$\int f\le\liminf\int f_n$`],
          [r`[[cor-1.9|TCM 1.9]]`, r`$f_n\ge0$, $f_n\nearrow f$`, r`$\int f_n\to\int f$ (aunque sea $\infty$)`],
          [r`[[teo-1.13|TCD 1.13]]`, r`$f_n\to f$ c.t.p., $|f_n|\le g$ con $g$ integrable`, r`$\int|f_n - f|\to0$`]
        ] },

      { t: 'h', txt: 'Funciones a valores complejos' },

      { t: 'def', id: 'def-compleja', nombre: 'Integral de una función compleja', md:
        r`Si $f = u + iv$ con $u,v$ reales, $f$ es medible si y solo si $u$ y $v$ lo son, y es **integrable** si $|f| = (u^2+v^2)^{1/2}$ lo es. Como $|u|,|v|\le|f|\le|u|+|v|$, $f$ es integrable si y solo si $u$ y $v$ lo son, y se define
$$\int f = \int u + i\int v.$$
Para $E$ medible, $f$ es integrable en $E$ si $f\chi_E$ lo es en $\R^d$, y $\int_E f = \int f\chi_E$. Las funciones complejas integrables en $E$ forman un **espacio vectorial sobre $\C$** (por $|f+g|\le|f|+|g|$), y la integral es $\C$-lineal.` }
    ]
  }

  ]
};
