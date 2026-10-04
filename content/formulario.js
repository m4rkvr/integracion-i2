/* ============================================================
   content/formulario.js — el formulario: los resultados del capítulo
   por número (1.1, 1.2…), para tener a mano y para copiar a mano

   Los 31 resultados numerados del Cap. 2 de Stein–Shakarchi, en el orden
   del libro, más las dos observaciones sin número que más se usan (la
   integral nula y las invariancias (4)–(5)). El enunciado largo, con su
   demostración, está en la materia (content/materia/).

   Escrito ABREVIADO, para ahorrar tinta al copiarlo: «lin., ad., mon.» en
   vez de «lineal, aditiva y monótona», y símbolos en vez de palabras
   (∃, ∀, ⇒, ⇔, $\in L^1$, $C_c$…). Completo en sus hipótesis, eso sí. Cada
   abreviatura está en ABREVIATURAS, que el PDF imprime como leyenda; la
   prueba de contenido exige que toda «palabra.» de un enunciado esté en
   la leyenda (por eso los enunciados no llevan punto final), que no quede
   ninguna palabra que tenga abreviatura, y que toda la leyenda se use.

   Por resultado:
     ref     el bloque de la materia (de ahí el número y, si no hay otro,
             el nombre o la sigla: «TCD», «Fatou»…)
     nombre  el nombre abreviado, cuando el de la materia es largo
     pista   solo en los que no tienen nombre, y solo para la versión «para
             anotar» —«Lema 1.2» a secas no dice qué escribir—. Es una
             ayuda de estudio, no del libro.

   Lo usa imprimir/formulario.py: el formulario en dos columnas y una
   versión «para anotar», con los rótulos y renglones en blanco.
   ============================================================ */

const r = String.raw;

/* «Teo. 1.4», «Prop. 1.1»…: la clase del resultado, abreviada. */
export const ESPECIES = {
  teorema: 'Teo.', proposicion: 'Prop.', lema: 'Lema', corolario: 'Cor.', observacion: 'Obs.'
};

/* La leyenda. `abr`: lo que se escribe (varias, separadas por coma);
   las de símbolos llevan en `busca` el TeX que las delata. */
export const ABREVIATURAS = [
  { abr: 'lin.', dice: r`lineal: $\int(af + bg) = a\int f + b\int g$` },
  { abr: 'ad.', dice: r`aditiva: $\int_{E\cup F} = \int_E + \int_F$ si $E\cap F = \emptyset$` },
  { abr: 'mon.', dice: r`monótona: $f\le g$ $\Rightarrow$ $\int f\le\int g$` },
  { abr: 'med.', dice: r`medible(s)` },
  { abr: 'acot.', dice: r`acotada(s)` },
  { abr: 'sop.', dice: r`soporte, soportada en; $m(\text{sop})<\infty$: soporte de medida finita` },
  { abr: 'c.t.p.', dice: r`en casi todo punto` },
  { abr: 'cont., abs.', dice: r`continua, continuidad; absoluta` },
  { abr: 'def., indep., repr.', dice: r`definida; independiente; representación` },
  { abr: 'props., prod.', dice: r`propiedades; producto` },
  { abr: 'escal., subsuc.', dice: r`escalonadas; subsucesión` },
  { abr: 'trasl., dilat., refl.', dice: r`traslación, dilatación, reflexión` },
  { abr: 'Teo., Prop., Cor., Obs.', dice: r`teorema, proposición, corolario, observación` },
  { abr: 'TCA, TCM, TCD', dice: r`teoremas de convergencia acotada, monótona, dominada` },
  { abr: r`$\mathcal R[a,b]$`, busca: [r`\mathcal R`],
    dice: r`Riemann integrables en $[a,b]$; $\int_{\mathcal R}$, $\int_{\mathcal L}$: integral de Riemann, de Lebesgue` },
  { abr: r`$C_c$`, busca: [r`C_c`], dice: r`continuas de soporte compacto` },
  { abr: r`$m_*$`, busca: [r`m_*`], dice: r`medida exterior` },
  { abr: r`$f^y$, $E^y$`, busca: [r`f^y`, r`E^y`], dice: r`cortes: $f^y(x) = f(x,y)$, $E^y = \{x : (x,y)\in E\}$` },
  { abr: r`$\nearrow$`, busca: [r`\nearrow`], dice: r`crece hacia` },
  { abr: r`$\therefore$`, busca: [r`\therefore`], dice: r`en particular` }
];

export const FORMULARIO = [

  /* ------------------------------------------------------------ §1 La integral de Lebesgue */
  { ref: 'prop-1.1', nombre: r`$\int$ de simples`,
    md: r`$\varphi = \sum a_k\chi_{E_k}$ simple: $\int\varphi = \sum a_km(E_k)$ indep. de la repr.; $\int$ lin., ad., mon.; $\big|\int\varphi\big|\le\int|\varphi|$` },
  { ref: 'lema-1.2', pista: r`$\int f$ bien def., $f$ acot.`,
    md: r`$f$ acot., sop. en $E$, $m(E)<\infty$; $\varphi_n$ simples, $|\varphi_n|\le M$, sop. en $E$, $\varphi_n\to f$ c.t.p. $\Rightarrow$ $\exists\lim_n\int\varphi_n$ ($= 0$ si $f = 0$ c.t.p.); $\int f := \lim_n\int\varphi_n$ bien def.` },
  { ref: 'prop-1.3', pista: r`props.: acot., $m(\text{sop})<\infty$`,
    md: r`$f,g$ med., acot., $m(\text{sop})<\infty$: $\int$ lin., ad., mon.; $\big|\int f\big|\le\int|f|$` },
  { ref: 'teo-1.4',
    md: r`$f_n$ med., $|f_n|\le M$, sop. en $E$, $m(E)<\infty$, $f_n\to f$ c.t.p. $\Rightarrow$ $f$ med., acot., sop. en $E$ c.t.p.; $\int|f_n - f|\to0$ ($\therefore\int f_n\to\int f$)` },
  { ref: 'obs-integral-nula', nombre: r`$\int f = 0$`,
    md: r`$f\ge0$ med., acot., $m(\text{sop})<\infty$, $\int f = 0$ $\Rightarrow$ $f = 0$ c.t.p.` },
  { ref: 'teo-1.5',
    md: r`$f\in\mathcal R[a,b]$ $\Rightarrow$ $f$ med. y $\int_{\mathcal L}f = \int_{\mathcal R}f$` },
  { ref: 'prop-1.6', pista: r`props.: $f\ge0$ med.`,
    md: r`$f,g\ge0$ med.: $\int$ lin. ($a,b>0$), ad., mon.; $0\le f\le g\in L^1$ $\Rightarrow$ $f\in L^1$; $f\in L^1$ $\Rightarrow$ $f<\infty$ c.t.p.; $\int f = 0$ $\Rightarrow$ $f = 0$ c.t.p.` },
  { ref: 'lema-1.7',
    md: r`$f_n\ge0$ med., $f_n\to f$ c.t.p. $\Rightarrow$ $\int f\le\liminf_n\int f_n$ (vale con $\infty$)` },
  { ref: 'cor-1.8', pista: r`Fatou con $f_n\le f$`,
    md: r`$f,f_n$ med., $0\le f_n\le f$, $f_n\to f$ c.t.p. $\Rightarrow$ $\int f_n\to\int f$` },
  { ref: 'cor-1.9',
    md: r`$f_n$ med., $0\le f_n\nearrow f$ $\Rightarrow$ $\int f_n\nearrow\int f$ (vale con $\infty$)` },
  { ref: 'cor-1.10', nombre: r`series $\ge0$`,
    md: r`$a_k\ge0$ med. $\Rightarrow$ $\int\sum_ka_k = \sum_k\int a_k$; $\sum_k\int a_k<\infty$ $\Rightarrow$ $\sum_ka_k<\infty$ c.t.p.` },
  { ref: 'prop-1.11', pista: r`props.: $f\in L^1$`,
    md: r`$f\in L^1$ ($\int|f|<\infty$), $\int f := \int f^+ - \int f^-$: $\int$ lin., ad., mon.; $\big|\int f\big|\le\int|f|$` },
  { ref: 'prop-1.12', nombre: r`colas y cont. abs.`,
    md: r`$f\in L^1$, $\forall\varepsilon>0$: (i) $\exists$ bola $B$: $\int_{B^c}|f|<\varepsilon$; (ii) $\exists\delta>0$: $m(E)<\delta$ $\Rightarrow$ $\int_E|f|<\varepsilon$` },
  { ref: 'teo-1.13',
    md: r`$f_n$ med., $f_n\to f$ c.t.p., $|f_n|\le g\in L^1$ $\Rightarrow$ $\int|f_n - f|\to0$ ($\therefore\int f_n\to\int f$)` },

  /* ------------------------------------------------------------ §2 El espacio L¹ */
  { ref: 'prop-2.1', pista: r`$L^1$ normado`,
    md: r`$f,g\in L^1$: $\norm{af} = |a|\norm f$; $\norm{f + g}\le\norm f + \norm g$; $\norm f = 0\iff f = 0$ c.t.p.; $d(f,g) = \norm{f - g}$ métrica` },
  { ref: 'teo-2.2',
    md: r`$L^1$ completo: $(f_n)$ Cauchy en $\norm{\cdot}_{L^1}$ $\Rightarrow$ $\exists f\in L^1$: $\norm{f_n - f}\to0$` },
  { ref: 'cor-2.3', pista: r`subsuc. c.t.p.`,
    md: r`$f_n\to f$ en $L^1$ $\Rightarrow$ $\exists f_{n_k}\to f$ c.t.p.` },
  { ref: 'teo-2.4',
    md: r`Densas en $L^1(\R^d)$: simples, escal., $C_c(\R^d)$` },
  { ref: 'obs-invariancia', nombre: r`trasl., dilat., refl.`,
    md: r`$f\in L^1$: (4) $\int f(x - h)\,dx = \int f$; (5) $\delta^d\int f(\delta x)\,dx = \int f$ ($\delta>0$), $\int f(-x)\,dx = \int f$` },
  { ref: 'prop-2.5', nombre: r`cont. de las trasl.`,
    md: r`$f\in L^1(\R^d)$ $\Rightarrow$ $\norm{f_h - f}_{L^1}\to0$ si $h\to0$; $f_h(x) = f(x - h)$` },

  /* ------------------------------------------------------------ §3 Fubini */
  { ref: 'teo-3.1',
    md: r`$f\in L^1(\R^{d_1}\times\R^{d_2})$ $\Rightarrow$ (i) $f^y\in L^1(\R^{d_1})$ c.t.p. $y$; (ii) $y\mapsto\int f^y\in L^1(\R^{d_2})$; (iii) $\int\big(\int f\,dx\big)dy = \int f$; ídem con $x\leftrightarrow y$` },
  { ref: 'teo-3.2',
    md: r`$f\ge0$ med. en $\R^{d_1}\times\R^{d_2}$ $\Rightarrow$ (i) $f^y$ med. c.t.p. $y$; (ii) $y\mapsto\int f^y$ med.; (iii) $\int\big(\int f\,dx\big)dy = \int f$ en $[0,\infty]$` },
  { ref: 'cor-3.3',
    md: r`$E\subset\R^{d_1}\times\R^{d_2}$ med. $\Rightarrow$ $E^y$ med. c.t.p. $y$; $y\mapsto m(E^y)$ med.; $m(E) = \int m(E^y)\,dy$` },
  { ref: 'prop-3.4', pista: r`prod. med. $\Rightarrow$ factor med.`,
    md: r`$E_1\times E_2$ med., $m_*(E_2)>0$ $\Rightarrow$ $E_1$ med.` },
  { ref: 'lema-3.5', pista: r`$m_*$ del prod.`,
    md: r`$\forall E_1,E_2$: $m_*(E_1\times E_2)\le m_*(E_1)\,m_*(E_2)$; algún $m_*(E_j) = 0$ $\Rightarrow$ $m_*(E_1\times E_2) = 0$` },
  { ref: 'prop-3.6', nombre: r`prod. de med.`,
    md: r`$E_1,E_2$ med. $\Rightarrow$ $E_1\times E_2$ med. y $m(E_1\times E_2) = m(E_1)\,m(E_2)$ ($0\cdot\infty = 0$)` },
  { ref: 'cor-3.7', pista: r`$f(x)$ med. en el prod.`,
    md: r`$f$ med. en $\R^{d_1}$ $\Rightarrow$ $\tilde f(x,y) = f(x)$ med. en $\R^{d_1}\times\R^{d_2}$` },
  { ref: 'cor-3.8',
    md: r`$f\ge0$, $\mathcal A = \{(x,y) : 0\le y\le f(x)\}$: $f$ med. $\iff$ $\mathcal A$ med.; en tal caso $\int f = m(\mathcal A)$` },
  { ref: 'prop-3.9', pista: r`$f(x - y)$ med.`,
    md: r`$f$ med. en $\R^d$ $\Rightarrow$ $(x,y)\mapsto f(x - y)$ med. en $\R^d\times\R^d$` },

  /* ------------------------------------------------------------ §4 Fourier */
  { ref: 'prop-4.1', pista: r`$\hat f$ cont. y acot.`,
    md: r`$f\in L^1$ $\Rightarrow$ $\hat f(\xi) = \int f(x)e^{-2\pi ix\cdot\xi}\,dx$ cont. y acot.; $\sup_\xi|\hat f(\xi)|\le\norm f_{L^1}$` },
  { ref: 'teo-4.2',
    md: r`$f,\hat f\in L^1$ $\Rightarrow$ $f(x) = \int\hat f(\xi)e^{2\pi ix\cdot\xi}\,d\xi$ c.t.p. $x$` },
  { ref: 'cor-4.3',
    md: r`$f\in L^1$, $\hat f\equiv0$ $\Rightarrow$ $f = 0$ c.t.p.` },
  { ref: 'lema-4.4',
    md: r`$f,g\in L^1$ $\Rightarrow$ $\int\hat f\,g = \int f\,\hat g$` }
];
