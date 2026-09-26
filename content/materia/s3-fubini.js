/* §3 — El teorema de Fubini
   (Stein & Shakarchi, Real Analysis, Cap. 2, §3, pp. 75–86)
   Misma convención que s1: lo del libro en p/def/thm/ejemplo; lo propio
   en idea/trampa/nota, que se pinta como «Nota de estudio». */
const r = String.raw;

export default {
  id: 's3',
  num: '3',
  corto: 'Fubini',
  titulo: 'El teorema de Fubini',
  bajada: 'Integrales iteradas, Tonelli y medibilidad de productos',
  temas: ['IV'],
  dibujo: 'rejilla',
  resumen: r`Una integral en $\R^{d_1}\times\R^{d_2}$ se calcula iterando integrales de menor dimensión, en cualquier orden, siempre que $f$ sea integrable (Fubini) o no negativa (Tonelli). En el camino: cortes de conjuntos, productos de medibles y el área bajo la gráfica.`,
  partes: [

  /* ================================================================ 3.1 */
  {
    id: '3-1',
    num: '3.1',
    corto: 'Fubini',
    titulo: 'Cortes y el teorema de Fubini',
    resumen: r`Cortes de funciones y conjuntos, el enunciado, y la demostración en seis pasos.`,
    bloques: [

      { t: 'p', md:
        r`Se escribe $\R^d = \R^{d_1}\times\R^{d_2}$ con $d = d_1 + d_2$ y $d_1,d_2\ge1$; un punto de $\R^d$ es $(x,y)$ con $x\in\R^{d_1}$, $y\in\R^{d_2}$.` },

      { t: 'def', id: 'def-cortes', nombre: 'Cortes', md:
        r`Si $f$ es una función en $\R^{d_1}\times\R^{d_2}$, el **corte** de $f$ en $y\in\R^{d_2}$ es la función de $x$
$$f^y(x) = f(x,y),$$
y análogamente $f_x(y) = f(x,y)$ para $x$ fijo. Para un conjunto $E\subset\R^{d_1}\times\R^{d_2}$:
$$E^y = \{x\in\R^{d_1} : (x,y)\in E\},\qquad E_x = \{y\in\R^{d_2} : (x,y)\in E\}.$$` },

      { t: 'p', md:
        r`La primera dificultad es de **medibilidad**: aunque $f$ sea medible en $\R^d$, el corte $f^y$ **no** tiene por qué ser medible para cada $y$, ni $E^y$ para un $E$ medible. Ejemplo: en $\R^2$, un conjunto no medible de la recta colocado sobre el eje $x$ forma un $E$ de medida cero, pero $E^0$ no es medible. Lo que salva la situación es que la medibilidad vale para **casi todo** corte.` },

      { t: 'thm', id: 'teo-3.1', kind: 'teorema', num: '3.1', sigla: 'Fubini', nombre: 'Fubini',
        enunciado:
          r`Sea $f(x,y)$ integrable en $\R^{d_1}\times\R^{d_2}$. Entonces para casi todo $y\in\R^{d_2}$:
- **(i)** el corte $f^y$ es integrable en $\R^{d_1}$;
- **(ii)** la función $y\mapsto\int_{\R^{d_1}}f^y(x)\,dx$ es integrable en $\R^{d_2}$;

y además

- **(iii)** $$\int_{\R^{d_2}}\Big(\int_{\R^{d_1}}f(x,y)\,dx\Big)dy = \int_{\R^d}f.$$

Por simetría, lo mismo vale intercambiando $x$ e $y$, y por tanto
$$\int_{\R^{d_2}}\Big(\int_{\R^{d_1}}f(x,y)\,dx\Big)dy = \int_{\R^{d_1}}\Big(\int_{\R^{d_2}}f(x,y)\,dy\Big)dx = \int_{\R^d}f.$$`,
        idea:
          r`Sea $\mathcal F$ la clase de integrables que cumplen (i)–(iii). Es cerrada por combinaciones lineales y por límites monótonos; contiene los indicadores de cubos, y de ahí sube a abiertos, $G_\delta$, nulos, medibles de medida finita, simples y finalmente todo $L^1$.`,
        demo: [
          r`Basta $f$ real (se aplica a parte real e imaginaria). Sea $\mathcal F$ el conjunto de integrables en $\R^d$ que cumplen (i), (ii) y (iii). Hay que ver que $L^1(\R^d)\subset\mathcal F$.`,
          r`**Paso 1. $\mathcal F$ es cerrado por combinaciones lineales finitas.** Si $f_1,\dots,f_N\in\mathcal F$, para cada $k$ hay $A_k\subset\R^{d_2}$ nulo tal que $f_k^y$ es integrable si $y\notin A_k$. Fuera de $A = \bigcup_kA_k$ (nulo), los cortes de cualquier combinación lineal son integrables, y la linealidad de la integral da (ii) y (iii).`,
          r`**Paso 2. Si $f_k\in\mathcal F$ y $f_k\nearrow f$ o $f_k\searrow f$ con $f$ integrable, entonces $f\in\mathcal F$.** Cambiando $f_k$ por $-f_k$ basta el caso creciente, y cambiando $f_k$ por $f_k - f_1$ se puede suponer $f_k\ge0$. Por el [[cor-1.9|TCM]],
$$\lim_k\int_{\R^d}f_k = \int_{\R^d}f. \tag{9}$$
Fuera del nulo $A = \bigcup_kA_k$, cada $f_k^y$ es integrable y por el TCM $g_k(y) = \int f_k^y(x)\,dx$ crece a $g(y) = \int f^y(x)\,dx$. Cada $g_k$ es integrable y otra vez el TCM da
$$\int_{\R^{d_2}}g_k\to\int_{\R^{d_2}}g. \tag{10}$$
Como $f_k\in\mathcal F$, $\int g_k = \int f_k$; con (9) y (10), $\int g = \int f<\infty$. Luego $g$ es integrable, $g(y)<\infty$ c.t.p. (así que $f^y$ es integrable c.t.p.) y vale (iii).`,
          r`**Paso 3. Si $E$ es un $G_\delta$ de medida finita, $\chi_E\in\mathcal F$.**
- **(a)** $E = Q_1\times Q_2$ cubo abierto acotado: para cada $y$, $\chi_E(x,y)$ es integrable en $x$ con $g(y) = |Q_1|\chi_{Q_2}(y)$, y $\int g = |Q_1|\,|Q_2| = |E|$.
- **(b)** $E$ contenido en el borde de un cubo cerrado: el borde tiene medida $0$, así que $\int\chi_E = 0$; revisando los casos, $E^y$ tiene medida $0$ para c.t.p. $y$, luego $g(y) = 0$ c.t.p. e $\int g = 0$.
- **(c)** $E = \bigcup_{k=1}^KQ_k$ unión finita de cubos cerrados de interiores disjuntos: $\chi_E$ es combinación lineal de los $\chi_{\tilde Q_k}$ (interiores) y de indicadores de subconjuntos de bordes; se aplica el Paso 1.
- **(d)** $E$ abierto de medida finita: por el Teorema 1.4 del Cap. 1, $E = \bigcup_{j}Q_j$ con cubos cerrados casi disjuntos; $f_k = \sum_{j\le k}\chi_{Q_j}\nearrow\chi_E$ y se aplica el Paso 2.
- **(e)** $E = \bigcap_k\tilde{\mathcal O}_k$ un $G_\delta$ de medida finita: hay un abierto $\mathcal O_0\supset E$ de medida finita; los abiertos $\mathcal O_k = \mathcal O_0\cap\bigcap_{j\le k}\tilde{\mathcal O}_j$ decrecen a $E$, así que $\chi_{\mathcal O_k}\searrow\chi_E$ y se aplica el Paso 2 con (d).`,
          r`**Paso 4. Si $m(E) = 0$, $\chi_E\in\mathcal F$.** Se toma $G\supset E$ de tipo $G_\delta$ con $m(G) = 0$. Por el Paso 3, $\int\big(\int\chi_G(x,y)\,dx\big)dy = \int\chi_G = 0$, así que $m(G^y) = 0$ para c.t.p. $y$. Como $E^y\subset G^y$, también $m(E^y) = 0$ c.t.p., y $\int\big(\int\chi_E\,dx\big)dy = 0 = \int\chi_E$.`,
          r`**Paso 5. Si $E$ es medible de medida finita, $\chi_E\in\mathcal F$.** Hay $G\supset E$ de tipo $G_\delta$ y medida finita con $m(G - E) = 0$. Como $\chi_E = \chi_G - \chi_{G-E}$, los Pasos 3, 4 y 1 lo dan.`,
          r`**Paso 6. Si $f$ es integrable, $f\in\mathcal F$.** Con $f = f^+ - f^-$ y el Paso 1 basta $f\ge0$. Hay simples $\varphi_k\nearrow f$ (Teorema 4.1 del Cap. 1); cada una es combinación lineal de indicadores de conjuntos de medida finita, así que $\varphi_k\in\mathcal F$ por los Pasos 5 y 1, y $f\in\mathcal F$ por el Paso 2.`
        ],
        trampa:
          r`La hipótesis es que $f$ sea **integrable en el producto**. Que las dos integrales iteradas existan (incluso finitas) no basta: pueden dar valores distintos. Por eso en la práctica se pasa antes por Tonelli con $|f|$.`,
        usa: ['def-cortes', 'cor-1.9', 'def-integrable'] }
    ]
  },

  /* ================================================================ 3.2 */
  {
    id: '3-2',
    num: '3.2',
    corto: 'Tonelli',
    titulo: 'Tonelli y los cortes de conjuntos',
    resumen: r`La versión para no negativas, cómo se usa junto a Fubini, y la medida por cortes.`,
    bloques: [

      { t: 'thm', id: 'teo-3.2', kind: 'teorema', num: '3.2', sigla: 'Tonelli', nombre: 'Tonelli',
        enunciado:
          r`Sea $f(x,y)$ **medible y no negativa** en $\R^{d_1}\times\R^{d_2}$. Entonces para casi todo $y\in\R^{d_2}$:
- **(i)** el corte $f^y$ es medible en $\R^{d_1}$;
- **(ii)** la función $y\mapsto\int_{\R^{d_1}}f^y(x)\,dx$ es medible en $\R^{d_2}$;

y además

- **(iii)** $$\int_{\R^{d_2}}\Big(\int_{\R^{d_1}}f(x,y)\,dx\Big)dy = \int_{\R^d}f(x,y)\,dx\,dy$$ en sentido extendido (ambos lados pueden ser $+\infty$).`,
        idea:
          r`Truncar $f$ para hacerla integrable, aplicar Fubini a las truncadas, y subir con el TCM tres veces.`,
        demo: [
          r`Sean las truncaciones $f_k(x,y) = f(x,y)$ si $|(x,y)|<k$ y $f(x,y)<k$, y $f_k = 0$ en otro caso. Cada $f_k$ es integrable.`,
          r`Por [[teo-3.1|Fubini (i)]] hay $E_k\subset\R^{d_2}$ nulo con $f_k^y$ medible para $y\notin E_k$. Con $E = \bigcup_kE_k$ (nulo), $f_k^y$ es medible para todo $k$ si $y\notin E$, y como $f_k^y\nearrow f^y$, también $f^y$ es medible. El [[cor-1.9|TCM]] da $\int f_k(x,y)\,dx\nearrow\int f(x,y)\,dx$ para $y\notin E$.`,
          r`Por Fubini, $\int f_k(x,y)\,dx$ es medible en $y$, y por tanto también su límite $\int f(x,y)\,dx$. El TCM otra vez da
$$\int_{\R^{d_2}}\Big(\int_{\R^{d_1}}f_k\,dx\Big)dy\to\int_{\R^{d_2}}\Big(\int_{\R^{d_1}}f\,dx\Big)dy. \tag{11}$$`,
          r`Por Fubini (iii), $\int\big(\int f_k\,dx\big)dy = \int_{\R^d}f_k$ (12), y por el TCM aplicado a las $f_k$, $\int_{\R^d}f_k\to\int_{\R^d}f$ (13). Juntando (11), (12) y (13) se concluye.`
        ],
        usa: ['teo-3.1', 'cor-1.9'] },

      { t: 'nota', tono: 'metodo', titulo: 'Cómo se usan juntos', md:
        r`Para calcular $\int_{\R^d}f$ iterando, con $f$ medible de signo cualquiera:
1. Aplicar **Tonelli a $|f|$**: calcular o acotar $\int\big(\int|f|\,dx\big)dy$ en el orden que convenga.
2. Si sale finito, $f$ es **integrable** en el producto.
3. Ahora **Fubini** permite iterar $f$ misma, en cualquier orden.

El libro llama «teorema de Fubini» indistintamente a los Teoremas 3.1, 3.2 y al Corolario 3.3 (el 3.2 lo formuló Tonelli).` },

      { t: 'thm', id: 'cor-3.3', kind: 'corolario', num: '3.3', nombre: 'Medida por cortes',
        enunciado:
          r`Si $E$ es medible en $\R^{d_1}\times\R^{d_2}$, para casi todo $y\in\R^{d_2}$ el corte
$$E^y = \{x\in\R^{d_1} : (x,y)\in E\}$$
es medible en $\R^{d_1}$. Además $y\mapsto m(E^y)$ es medible y
$$m(E) = \int_{\R^{d_2}}m(E^y)\,dy.$$
Vale lo simétrico para los cortes $E_x$.`,
        idea: r`[[teo-3.2|Tonelli]] aplicado a $f = \chi_E$.`,
        usa: ['teo-3.2'] },

      { t: 'ejemplo', id: 'ej-cortes-no-bastan', titulo: 'Cortes medibles no bastan', md:
        r`El recíproco del corolario es falso. Si $\mathcal N\subset\R$ no es medible y $E = [0,1]\times\mathcal N\subset\R\times\R$, entonces $E^y = [0,1]$ si $y\in\mathcal N$ y $E^y = \varnothing$ si no: **todo** corte $E^y$ es medible. Pero si $E$ fuera medible, el corolario diría que $E_x$ es medible para c.t.p. $x$, y $E_x = \mathcal N$ para todo $x\in[0,1]$.

Un ejemplo más llamativo: con un orden $\prec$ de $\R$ tal que $\{x : x\prec y\}$ es numerable para cada $y$, el conjunto $E = \{(x,y)\in[0,1]^2 : x\prec y\}$ tiene $m(E^y) = 0$ y $m(E_x) = 1$ para cada $x,y\in[0,1]$. Si fuera medible, contradiría la fórmula del corolario.` }
    ]
  },

  /* ================================================================ 3.3 */
  {
    id: '3-3',
    num: '3.3',
    corto: 'Productos',
    titulo: 'Productos, gráficas y medibilidad',
    resumen: r`Cuándo un producto de conjuntos es medible, funciones que no dependen de una variable, área bajo la gráfica y $f(x-y)$.`,
    bloques: [

      { t: 'thm', id: 'prop-3.4', kind: 'proposicion', num: '3.4',
        enunciado:
          r`Si $E = E_1\times E_2$ es un subconjunto medible de $\R^d$ y $m_*(E_2)>0$, entonces $E_1$ es medible.`,
        demo: [
          r`Por el [[cor-3.3|Corolario 3.3]], para c.t.p. $y$ el corte $(\chi_{E_1\times E_2})^y(x) = \chi_{E_1}(x)\chi_{E_2}(y)$ es medible en $x$. Basta encontrar **un** $y\in E_2$ con ese corte medible: para él, el corte es $\chi_{E_1}$.`,
          r`Sea $F$ el conjunto de $y$ con $E^y$ medible; $m(F^c) = 0$. Entonces
$$0<m_*(E_2)\le m_*(E_2\cap F) + m_*(E_2\cap F^c) = m_*(E_2\cap F),$$
porque $E_2\cap F^c$ está contenido en un nulo. Así $E_2\cap F\neq\varnothing$.`
        ],
        usa: ['cor-3.3'] },

      { t: 'thm', id: 'lema-3.5', kind: 'lema', num: '3.5',
        enunciado:
          r`Si $E_1\subset\R^{d_1}$ y $E_2\subset\R^{d_2}$, entonces
$$m_*(E_1\times E_2)\le m_*(E_1)\,m_*(E_2),$$
entendiendo que si uno de los $E_j$ tiene medida exterior cero, entonces $m_*(E_1\times E_2) = 0$.`,
        demo: [
          r`Dado $\varepsilon>0$, hay cubos $\{Q_k\}$ en $\R^{d_1}$ y $\{Q'_\ell\}$ en $\R^{d_2}$ con $E_1\subset\bigcup_kQ_k$, $E_2\subset\bigcup_\ell Q'_\ell$, $\sum_k|Q_k|\le m_*(E_1) + \varepsilon$ y $\sum_\ell|Q'_\ell|\le m_*(E_2) + \varepsilon$.`,
          r`Como $E_1\times E_2\subset\bigcup_{k,\ell}Q_k\times Q'_\ell$, por subaditividad
$$m_*(E_1\times E_2)\le\sum_{k,\ell}|Q_k\times Q'_\ell| = \Big(\sum_k|Q_k|\Big)\Big(\sum_\ell|Q'_\ell|\Big)\le(m_*(E_1)+\varepsilon)(m_*(E_2)+\varepsilon).$$
Si ninguna medida exterior es $0$, haciendo $\varepsilon\to0$ se concluye.`,
          r`Si $m_*(E_1) = 0$, sea $E_2^j = E_2\cap\{|y|\le j\}$ (medida exterior finita). Lo anterior da $m_*(E_1\times E_2^j) = 0$, y como $E_1\times E_2^j\nearrow E_1\times E_2$, se concluye $m_*(E_1\times E_2) = 0$.`
        ] },

      { t: 'thm', id: 'prop-3.6', kind: 'proposicion', num: '3.6', nombre: 'Producto de medibles',
        enunciado:
          r`Si $E_1\subset\R^{d_1}$ y $E_2\subset\R^{d_2}$ son medibles, entonces $E = E_1\times E_2$ es medible en $\R^d$ y
$$m(E) = m(E_1)\,m(E_2),$$
entendiendo que si uno de los $E_j$ tiene medida cero, $m(E) = 0$.`,
        demo: [
          r`Basta ver que $E$ es medible: la fórmula sale entonces del [[cor-3.3|Corolario 3.3]].`,
          r`Hay $G_j\supset E_j$ de tipo $G_\delta$ con $m_*(G_j - E_j) = 0$. $G = G_1\times G_2$ es medible y
$$(G_1\times G_2) - (E_1\times E_2)\subset\big((G_1 - E_1)\times G_2\big)\cup\big(G_1\times(G_2 - E_2)\big).$$
Por el [[lema-3.5|Lema 3.5]], $m_*(G - E) = 0$, así que $E$ es medible.`
        ],
        usa: ['lema-3.5', 'cor-3.3'] },

      { t: 'thm', id: 'cor-3.7', kind: 'corolario', num: '3.7',
        enunciado:
          r`Si $f$ es medible en $\R^{d_1}$, la función $\tilde f(x,y) = f(x)$ es medible en $\R^{d_1}\times\R^{d_2}$.`,
        demo: [
          r`Basta $f$ real. Para $a\in\R$, $E_1 = \{x : f(x)<a\}$ es medible, y
$$\{(x,y) : \tilde f(x,y)<a\} = E_1\times\R^{d_2},$$
que es medible por la [[prop-3.6|Proposición 3.6]].`
        ],
        trampa:
          r`Es lo que hace falta **antes** de aplicar Fubini a un producto $f(x)g(y)$: cada factor, visto como función de $(x,y)$, es medible por este corolario, y el producto de medibles es medible ([[ej:12|Ejercicio 12]]).`,
        usa: ['prop-3.6'] },

      { t: 'p', md:
        r`**El área bajo la gráfica.** La idea del cálculo de que $\int f$ es «el área bajo la gráfica de $f$» se vuelve un teorema:` },

      { t: 'thm', id: 'cor-3.8', kind: 'corolario', num: '3.8', nombre: 'Área bajo la gráfica',
        enunciado:
          r`Sea $f\ge0$ en $\R^d$ y
$$\mathcal A = \{(x,y)\in\R^d\times\R : 0\le y\le f(x)\}.$$
Entonces:
- **(i)** $f$ es medible en $\R^d$ si y solo si $\mathcal A$ es medible en $\R^{d+1}$;
- **(ii)** en ese caso, $\displaystyle\int_{\R^d}f(x)\,dx = m(\mathcal A)$.`,
        demo: [
          r`Si $f$ es medible, por el [[cor-3.7|Corolario 3.7]] $F(x,y) = y - f(x)$ es medible en $\R^{d+1}$, y $\mathcal A = \{y\ge0\}\cap\{F\le0\}$ es medible.`,
          r`Si $\mathcal A$ es medible: para cada $x$, el corte $\mathcal A_x = \{y : (x,y)\in\mathcal A\} = [0,f(x)]$. El [[cor-3.3|Corolario 3.3]] (con $x$ e $y$ intercambiados) da que $m(\mathcal A_x) = f(x)$ es medible, y
$$m(\mathcal A) = \int\chi_{\mathcal A}(x,y)\,dx\,dy = \int_{\R^d}m(\mathcal A_x)\,dx = \int_{\R^d}f(x)\,dx.$$`
        ],
        usa: ['cor-3.7', 'cor-3.3'] },

      { t: 'nota', tono: 'metodo', titulo: 'La «fórmula de la capa»', md:
        r`Escribir $f(x) = \int_0^\infty\chi_{\{f>t\}}(x)\,dt$ y aplicar Tonelli en $(x,t)$ da $\int f = \int_0^\infty m(\{f>t\})\,dt$ — es el Corolario 3.8 leído por cortes horizontales. El [[ej:14|Ejercicio 14]] hace lo mismo con **dos** funciones y dos parámetros $(t,s)$.` },

      { t: 'thm', id: 'prop-3.9', kind: 'proposicion', num: '3.9',
        enunciado:
          r`Si $f$ es medible en $\R^d$, la función $\tilde f(x,y) = f(x - y)$ es medible en $\R^d\times\R^d$.`,
        demo: [
          r`Con $E = \{z : f(z)<a\}$, basta probar: si $E\subset\R^d$ es medible, entonces $\tilde E = \{(x,y) : x - y\in E\}$ es medible en $\R^d\times\R^d$.`,
          r`Si $\mathcal O$ es abierto, $\tilde{\mathcal O}$ es abierto; tomando intersecciones numerables, si $E$ es $G_\delta$ también lo es $\tilde E$.`,
          r`Sea $B_k = \{|y|<k\}$. Para $\mathcal O$ abierto, $\chi_{\tilde{\mathcal O}\cap B_k} = \chi_{\mathcal O}(x - y)\chi_{B_k}(y)$, y por invariancia por traslación
$$m(\tilde{\mathcal O}\cap B_k) = \int\Big(\int\chi_{\mathcal O}(x - y)\,dx\Big)\chi_{B_k}(y)\,dy = m(\mathcal O)\,m(B_k).$$`,
          r`Si $m(E) = 0$, hay abiertos $\mathcal O_n\supset E$ con $m(\mathcal O_n)\to0$; entonces $\tilde E\cap B_k\subset\tilde{\mathcal O}_n\cap B_k$ con medida $\to0$, así que $m(\tilde E\cap B_k) = 0$ para cada $k$ y $m(\tilde E) = 0$.`,
          r`Todo medible es un $G_\delta$ menos un conjunto nulo, lo que concluye.`
        ],
        usa: ['obs-invariancia', 'teo-3.2'] }
    ]
  }

  ]
};
