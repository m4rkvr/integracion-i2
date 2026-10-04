/* ============================================================
   content/memoria.js — la sección de memoria: grupos, fórmulas y goles

   Junta los 15 ejercicios del temario y los 12 de pruebas pasadas
   (content/pasadas.js) en SEIS GRUPOS, uno por jugada. Cada grupo trae lo
   que hay que memorizar: el mantra, cómo reconocerlo en un enunciado (el
   detector), una imagen, el esqueleto de la solución, el FORMULARIO (lo
   que conviene tener anotado), cómo se encadenan esas fórmulas y las
   trampas. Después, cada ejercicio por separado, en una tarjeta de
   «gol»: qué tener, la jugada y la línea que lo resuelve.

   Todo esto es nuestro, no del libro ni del profesor: se pinta en azul,
   como las notas de estudio.

   Un ejercicio se nombra con una referencia: 'ej:8' (temario) o
   'pp:i2-2020-p1' (prueba pasada). Cada uno está en UN grupo; los
   parecidos con otros grupos van en PARENTESCOS y en `parentesco`.

   Cada fórmula del formulario lleva `en`: los ejercicios cuyo desarrollo
   compacto la usa. CITAS, al final, da el enunciado corto de lo que citan
   esos compactos. Los dos alimentan el PDF (imprimir/memoria.py).
   ============================================================ */

const r = String.raw;

/* Las columnas del mapa de relaciones: qué herramienta usa cada ejercicio.
   `tema` es el del temario (I–IV) en el que vive la herramienta. Los
   nombres van sin TeX: salen también en el `title` de las celdas. */
export const HERRAMIENTAS = [
  { id: 'riemann',  tema: 'I',   corto: 'Riemann', nombre: 'Riemann = Lebesgue: calcular con el cálculo', ref: 'teo-1.5' },
  { id: 'capas',    tema: 'I',   corto: 'Capas',   nombre: 'Anillos o capas diádicas y una serie', ref: 'ej-cola-potencia' },
  { id: 'series',   tema: 'I',   corto: 'TCM',     nombre: 'TCM y series: integrar término a término', ref: 'cor-1.10' },
  { id: 'tcd',      tema: 'II',  corto: 'TCD',     nombre: 'Convergencia dominada (o acotada)', ref: 'teo-1.13' },
  { id: 'fatou',    tema: 'II',  corto: 'Fatou',   nombre: 'Lema de Fatou', ref: 'lema-1.7' },
  { id: 'fuga',     tema: 'II',  corto: 'Fuga',    nombre: 'La masa que se escapa', ref: 'ej-fuga' },
  { id: 'sub',      tema: 'III', corto: 'Subs.',   nombre: 'Subsucesiones', ref: 'cor-2.3' },
  { id: 'cheb',     tema: 'III', corto: 'Cheb.',   nombre: 'Desigualdad de Chebyshev' },
  { id: 'egorov',   tema: 'III', corto: 'Egorov',  nombre: 'Teorema de Egorov (Cap. 1)' },
  { id: 'densidad', tema: 'III', corto: 'Dens.',   nombre: 'Densidad en L¹ y el argumento ε/3', ref: 'teo-2.4' },
  { id: 'invar',    tema: 'III', corto: 'Invar.',  nombre: 'Invariancia por traslación y dilatación', ref: 'obs-invariancia' },
  { id: 'unif',     tema: 'III', corto: 'Unif.',   nombre: 'Continuidad uniforme' },
  { id: 'medprod',  tema: 'IV',  corto: 'Prod.',   nombre: 'Medibilidad en productos (Cor. 3.7, Lema 3.5)', ref: 'cor-3.7' },
  { id: 'tonelli',  tema: 'IV',  corto: 'Tonelli', nombre: 'Tonelli y medida por cortes', ref: 'teo-3.2' },
  { id: 'fubini',   tema: 'IV',  corto: 'Fubini',  nombre: 'Fubini', ref: 'teo-3.1' }
];

/* Cómo usar la sección: el método, en cinco pasos. */
export const METODO = [
  { titulo: 'Un grupo por sesión',
    md: r`Lee el mantra, el detector y el formulario del grupo. Después, en un papel en blanco, **escribe el formulario de memoria** y compáralo. Lo que no salió es lo que hay que estudiar.` },
  { titulo: 'Tapa y recita',
    md: r`En la página del grupo, pulsa **Tapar**: de cada tarjeta queda solo el título. Di en voz alta lo que hay que tener, la jugada y el gol; destápala y corrige. Una tarjeta que sale entera dos veces seguidas está aprendida.` },
  { titulo: 'Ancla cada ejercicio a un pariente',
    md: r`Nada se aprende suelto: cada ejercicio es gemelo o primo de otro (ver el mapa). Recuerda «es el X, pero con Y»: la diferencia es lo único nuevo.` },
  { titulo: 'El gol primero',
    md: r`El gol es la línea que escribirías primero en la prueba. Si la recuerdas, la jugada sale hacia atrás: ¿qué necesito para poder escribir esa desigualdad?` },
  { titulo: 'Repaso espaciado',
    md: r`Día 0, el grupo completo. Día 1, solo tapar y recitar. Día 3, los formularios de memoria. La víspera, solo el **detector** y las **trampas** de cada grupo.` }
];

export const GRUPOS = [

  /* ------------------------------------------------------------ A */
  { id: 'A', nombre: 'Capas',
    titulo: r`¿Es integrable? Partir en capas y sumar una serie`,
    mantra: r`En cada anillo $2^k\le|x|<2^{k+1}$, $|x|$ es casi constante: la integral se vuelve una serie (geométrica, o serie $p$ si hay un logaritmo).`,
    detector: [
      r`«Pruebe que … es integrable» con potencias de $|x|$ o de $\log|x|$.`,
      r`«**Sin usar cambio de variables**»: nada de polares; solo medir anillos.`,
      r`Conjuntos de nivel $\{2^k<f\le2^{k+1}\}$ o $\{f>2^k\}$.`,
      r`Construir una integrable rara (picos, colas): se integra pieza a pieza.`
    ],
    imagen: r`Una **cebolla**: anillos concéntricos $A_k$ cuyos radios se doblan. El anillo $k$ pesa $m(A_k) = 2^{kd}m(A_0)$, y en él la función vale casi lo mismo que en el radio $2^k$. Se suma peso por valor, capa por capa.`,
    esqueleto: [
      r`Partir el dominio en piezas disjuntas donde $f$ es casi constante: anillos $A_k = 2^kA_0$ (en el espacio) o capas $F_k = \{2^k<f\le2^{k+1}\}$ (en la altura).`,
      r`Acotar $f$ en cada pieza: por arriba para probar que es integrable, por abajo para probar que no.`,
      r`Integrar término a término (Corolario 1.10): $\int f\approx\sum_k(\text{valor en }A_k)\cdot m(A_k)$.`,
      r`Decidir la serie: geométrica $\sum2^{k\alpha}$ o serie $p$, $\sum k^{-a}$.`
    ],
    formulas: [
      { nombre: 'Dilatar mide', en: ['ej:2', 'ej:3', 'pp:i2-2021-p2', 'pp:ex-2020-p1a'],
        tex: r`$$\begin{gathered}m(\delta E) = \delta^d\,m(E)\\ A_k = 2^kA_0\ \Rightarrow\ m(A_k) = 2^{kd}\,m(A_0)\end{gathered}$$`,
        cuando: r`Siempre que haya anillos. No es un cambio de variables: es una propiedad de la medida (Cap. 1).` },
      { nombre: 'Series de no negativas', en: ['ej:2', 'ej:3', 'ej:7', 'ej:9', 'pp:i2-2021-p2', 'pp:ex-2020-p1a'], ref: 'cor-1.10',
        tex: r`$$\int\sum_ka_k = \sum_k\int a_k\qquad(a_k\ge0)$$`,
        cuando: r`Para pasar de la cota por pedazos a una serie.` },
      { nombre: 'Comparación en un anillo', en: ['ej:3', 'pp:i2-2021-p2', 'pp:ex-2020-p1a'],
        tex: r`$$\begin{gathered}2^k\le|x|<2^{k+1}\ \Rightarrow\ c_p\,2^{-kp}\le|x|^{-p}\le C_p\,2^{-kp}\\ c_p = \min(1,2^{-p}),\quad C_p = \max(1,2^{-p})\end{gathered}$$`,
        cuando: r`Para acotar potencias de $|x|$ por constantes en cada anillo; vale para cualquier signo de $p$.` },
      { nombre: r`Geométrica y serie $p$`, en: ['ej:2', 'ej:3', 'pp:i2-2021-p2', 'pp:ex-2020-p1a'],
        tex: r`$$\begin{gathered}\sum_{k\ge0}2^{k\alpha}<\infty\iff\alpha<0\\ \sum_{k\ge1}k^{-a}<\infty\iff a>1\end{gathered}$$`,
        cuando: r`El veredicto final. Con logaritmos aparece la serie $p$.` },
      { nombre: r`Potencias de $|x|$`, en: ['ej:2', 'ej:3', 'pp:ex-2020-p1a'], ref: 'ej-potencias',
        tex: r`$$\begin{gathered}|x|^{-a}\chi_{\{|x|\le1\}}\in L^1\iff a<d\\ |x|^{-b}\chi_{\{|x|>1\}}\in L^1\iff b>d\end{gathered}$$`,
        cuando: r`Atajo por comparación: cerca de $0$ manda el exponente local; en el infinito, el de la cola.` },
      { nombre: 'Criterio diádico de nivel', en: ['ej:2'],
        tex: r`$$\begin{gathered}\int f\le\sum_{k\in\Z}2^k\,m(\{f>2^k\})\\ \int f\ge\frac12\sum_{k\in\Z}2^k\,m(\{f>2^k\})\end{gathered}$$`,
        cuando: r`Si $f\ge0$, finita c.t.p., viene dada por sus conjuntos de nivel ([[ej:2|Ejercicio 2]]).` }
    ],
    cadena: r`Dilatar mide (da $m(A_k)$) → comparación en un anillo (da el valor) → Corolario 1.10 (junta las piezas) → geométrica o serie $p$ (decide). En un «si y solo si» la cuenta se hace **dos veces**: cota de arriba para «integrable», cota de abajo para «no integrable».`,
    trampas: [
      r`Usar coordenadas polares cuando dicen «sin cambio de variables».`,
      r`En un «si y solo si», olvidar los exponentes $\le0$: ahí la función no es pequeña y se trata aparte.`,
      r`Confundir los índices: cerca del origen $k<0$; en el infinito $k\ge0$.`
    ],
    parentesco: r`El [[ej:3|Ejercicio 3]] y la [[pp:i2-2021-p2|I2 2021, P2]] son la **misma jugada**: anillos sin cambio de variables. El [[ej:2|Ejercicio 2]] hace las capas en la altura y deja el atajo de las potencias. El [[ej:9|Ejercicio 9]] usa la otra cara: una integrable construida pieza a pieza, con picos de área $1/n^2$. Este grupo alimenta al B: la dominante $|x|^{-d-1}$ del [[pp:ex-2020-p1a|Examen 2020, P1 (a)]] es integrable por anillos.`,
    items: ['ej:2', 'ej:3', 'pp:i2-2021-p2', 'ej:9'] },

  /* ------------------------------------------------------------ B */
  { id: 'B', nombre: 'Dominar',
    titulo: r`¿Pasa el límite? Elegir el teorema según lo que se sabe de las $f_n$`,
    mantra: r`¿Hay techo integrable? TCD. ¿Suben? TCM. ¿Solo $f_n\ge0$? Fatou, que da la mitad de abajo.`,
    detector: [
      r`«Determine si $\lim\int f_n = \int\lim f_n$», o un «cierto o falso» sobre $\int f_n$.`,
      r`Una cota explícita: $|f_n|\le e^{-x}$, $|f_n|\le|x|^{-d-1}$, $|f_n|\le g_n$.`,
      r`Sucesiones monótonas: $f_n\nearrow$ o $f_n\searrow$.`,
      r`«Sugerencia: use Fatou», o una hipótesis del tipo $\int f_n\to\int f$.`
    ],
    imagen: r`Un **techo**: si todas las $f_n$ viven bajo un mismo techo $g$ de área finita, ninguna masa se puede escapar y el límite pasa. Sin techo, Fatou solo garantiza que **al límite no le aparece masa de la nada**: $\int f\le\liminf\int f_n$.`,
    esqueleto: [
      r`Leer las hipótesis y elegir: dominante → TCD; monótona creciente → TCM; solo $f_n\ge0$ → Fatou.`,
      r`Si hay dominante, **probar que es integrable** (TCM más Riemann, o anillos).`,
      r`Comprobar la convergencia c.t.p.; si falta, pasar a subsucesiones.`,
      r`Aplicar el teorema. Si da solo una desigualdad, buscar la otra con lo que sobra: restar de un total, o truncar.`
    ],
    formulas: [
      { nombre: 'TCD', en: ['ej:4', 'ej:6', 'pp:i2-2021-p1a', 'pp:ex-2020-p1a'], ref: 'teo-1.13',
        tex: r`$$\begin{gathered}f_n\to f\ \text{c.t.p.},\quad|f_n|\le g\in L^1\\ \Rightarrow\ \int|f_n - f|\to0\end{gathered}$$`,
        cuando: r`Hay **una sola** $g$ integrable por encima de todas las $|f_n|$.` },
      { nombre: 'TCM', en: ['pp:i2-2021-p1a', 'pp:i2-2021-p1b'], ref: 'cor-1.9',
        tex: r`$$\begin{gathered}0\le f_n\nearrow f\ \Rightarrow\ \int f_n\to\int f\\ (\text{aunque sea }\infty)\end{gathered}$$`,
        cuando: r`Sucesiones crecientes de no negativas. Hacia abajo, se aplica a $f_1 - f_n$.` },
      { nombre: 'Fatou', en: ['ej:6', 'pp:ex-2020-p5'], ref: 'lema-1.7',
        tex: r`$$f_n\ge0,\ f_n\to f\ \text{c.t.p.}\ \Rightarrow\ \int f\le\liminf_n\int f_n$$`,
        cuando: r`Siempre que $f_n\ge0$: da la mitad de abajo.` },
      { nombre: r`Integrar en $[0,n]$`, en: ['pp:i2-2021-p1a'], ref: 'teo-1.5',
        tex: r`$$\begin{gathered}\int_{[0,\infty)}g = \lim_n\int_0^ng(x)\,dx\\ (g\ge0\ \text{continua})\end{gathered}$$`,
        cuando: r`Para ver que una dominante como $e^{-x}$ es integrable: TCM con $g\chi_{[0,n]}$ y Riemann en $[0,n]$.` },
      { nombre: 'Restar un límite', en: ['pp:ex-2020-p5'],
        tex: r`$$\begin{gathered}a_n\to a\in\R\\ \Rightarrow\ \limsup_n(a_n - b_n) = a - \liminf_nb_n\end{gathered}$$`,
        cuando: r`Para sacar la mitad de arriba de Fatou aplicado al complemento.` },
      { nombre: 'Truncar a la altura de una dominante', en: ['ej:6'],
        tex: r`$$\begin{gathered}|f_n - f|\le\min\big(|f_n - f|,\,G\big) + |g_n - g|\\ G = g + |f|\end{gathered}$$`,
        cuando: r`Cuando la dominante se mueve, $|f_n|\le g_n$ ([[ej:6|Ejercicio 6]]).` }
    ],
    cadena: r`Las cuatro son una sola historia: **Fatou** se prueba con el TCA; el **TCM** es Fatou más $\int f_n\le\int f$; el **TCD** se deduce de Fatou aplicado a $2g - |f_n - f|\ge0$. En los ejercicios: dominante dada → probar que es integrable (Riemann o anillos) → TCD. Sin dominante, pero con la hipótesis $\int f_n\to\int f$ → Fatou dos veces, en $E$ y en $E^c$.`,
    trampas: [
      r`Aplicar el TCD sin probar que la dominante es integrable.`,
      r`Usar el TCM hacia abajo sin integrabilidad: $\chi_{[n,\infty)}\searrow0$ y su integral es $\infty$.`,
      r`Restar integrales que pueden valer $\infty$: primero ver que todo es finito.`
    ],
    parentesco: r`La [[pp:i2-2021-p1a|I2 2021, P1 (a)]] y el [[pp:ex-2020-p1a|Examen 2020, P1 (a)]] son gemelos de método: «cierto» por TCD, con el trabajo en la dominante ($e^{-x}$ o $|x|^{-d-1}$). La [[pp:i2-2021-p1b|I2 2021, P1 (b)]] es el TCM al revés. El [[ej:6|Ejercicio 6]] y el [[pp:ex-2020-p5|Examen 2020, P5]] comparten la idea de **controlar lo que sobra**. Su opuesto es el grupo C: allí no hay techo y la masa se escapa.`,
    items: ['pp:i2-2021-p1a', 'pp:ex-2020-p1a', 'pp:i2-2021-p1b', 'pp:ex-2020-p5', 'ej:6'] },

  /* ------------------------------------------------------------ C */
  { id: 'C', nombre: 'Sin techo',
    titulo: r`Cuando el límite no pasa: la masa que se escapa`,
    mantra: r`Alto y flaco ($n\chi_{(0,1/n)}$) o bajo y ancho ($\chi_{[n,n+1]}$): tiende a $0$ en todo punto y la integral se queda en $1$.`,
    detector: [
      r`«Cierto o falso» con solo «$f_n\ge0$» o «$f_n\in L^1$» y «$f_n\to0$ c.t.p.»: casi seguro es **falso**.`,
      r`«Decida si $\lim\int f_n = \int f$» con un pico que se angosta, como $n^2x(1-x)^n$.`,
      r`«Pruebe que no existe $g\in L^1$ con $f_n\le g$».`
    ],
    imagen: r`Un **rectángulo de área $1$** que se deforma: hacia arriba (alto y flaco, junto a $0$) o hacia el lado (bajo y ancho, rumbo al infinito). Cada punto termina viendo $0$, pero el área nunca baja. Sin techo, el área se escapa por donde no se mira.`,
    esqueleto: [
      r`Proponer el contraejemplo canónico y comprobar $f_n(x)\to0$ en **todo** punto: dar el $n$ a partir del cual $f_n(x) = 0$.`,
      r`Calcular $\int f_n$: altura por base si es simple; Riemann si es continua.`,
      r`Decir qué hipótesis falta: no hay dominante integrable.`,
      r`Para probar que no hay dominante: una dominante cumple $g\ge\sup_nf_n$ c.t.p., y $\int\sup_nf_n = \infty$ (acotarla por abajo en intervalos disjuntos).`
    ],
    formulas: [
      { nombre: 'La masa que se escapa', en: ['pp:i2-2021-p1c', 'pp:ex-2020-p1b', 'ej:5'], ref: 'ej-fuga',
        tex: r`$$\begin{gathered}f_n = n\chi_{(0,1/n)}\to0\ \text{en todo punto}\\ \int f_n = 1\ \text{para todo }n\end{gathered}$$`,
        cuando: r`El contraejemplo por defecto; en $(0,\infty)$ sirve también $\chi_{[n,n+1]}$.` },
      { nombre: 'Integral de una simple', en: ['pp:i2-2021-p1c', 'pp:ex-2020-p1b', 'ej:7', 'ej:10'], ref: 'def-integral-simple',
        tex: r`$$\int c\,\chi_E = c\,m(E)$$`,
        cuando: r`Para calcular las integrales de los contraejemplos.` },
      { nombre: 'La menor dominante', en: ['ej:7'],
        tex: r`$$\begin{gathered}f_n\le g\ \text{c.t.p. para todo }n\\ \iff\ \sup_nf_n\le g\ \text{c.t.p.}\end{gathered}$$`,
        cuando: r`Hay dominante integrable si y solo si $\sup_nf_n$ es integrable.` },
      { nombre: 'Una serie que diverge', en: ['ej:7'],
        tex: r`$$\sum_{n\ge2}\frac1{n\log n} = \infty$$`,
        cuando: r`Criterio de la integral: $\int_2^N\frac{dt}{t\log t} = \log\log N - \log\log2$ ([[ej:7|Ejercicio 7]]).` },
      { nombre: 'Polinomio contra exponencial', en: ['ej:4'],
        tex: r`$$\begin{gathered}0\le r<1\ \Rightarrow\ n^2r^n\to0\\ \int_0^1n^2x(1-x)^n\,dx = \frac{n^2}{(n+1)(n+2)}\to1\end{gathered}$$`,
        cuando: r`El pico continuo del [[ej:4|Ejercicio 4]] (a).` },
      { nombre: 'Principio de las subsucesiones', en: ['ej:4'],
        tex: r`$$\begin{gathered}I_n\to0\\ \iff\\ \text{cada subsucesión tiene una subsucesión}\to0\end{gathered}$$`,
        cuando: r`Cuando falta la convergencia c.t.p. de la sucesión entera ([[ej:4|Ejercicio 4]] (b)).` }
    ],
    cadena: r`Fatou dice que en el límite la masa solo se puede **perder**, nunca aparecer: $\int f\le\liminf\int f_n$. Los contraejemplos muestran que la pérdida ocurre de verdad, y el TCD dice que solo ocurre sin techo. Por eso, en un «cierto o falso»: **sin dominante, falso con la masa que se escapa; con dominante, cierto con el TCD** (grupo B).`,
    trampas: [
      r`No verificar el límite puntual con cuidado: hay que dar el $n$ desde el que $f_n(x) = 0$, y mirar $x = 0$ aparte.`,
      r`Creer que «$\int f_n\to0$» implica que hay dominante: el [[ej:7|Ejercicio 7]] dice que no.`,
      r`Dar un contraejemplo que no cumple todas las hipótesis (por ejemplo, que no sea $\ge0$ cuando lo piden).`
    ],
    parentesco: r`La [[pp:i2-2021-p1c|I2 2021, P1 (c)]] y el [[pp:ex-2020-p1b|Examen 2020, P1 (b)]] son el **mismo falso**, con el mismo contraejemplo. El [[ej:4|Ejercicio 4]] (a) es la versión continua del pico, y su parte (b) cruza al grupo B (TCD con subsucesiones). El [[ej:7|Ejercicio 7]] va más lejos: la integral sí tiende a $0$ y aun así no hay techo, porque la envolvente se porta como $\frac1{x\log(1/x)}$, una cuenta del grupo A.`,
    items: ['pp:i2-2021-p1c', 'pp:ex-2020-p1b', 'ej:4', 'ej:7'] },

  /* ------------------------------------------------------------ D */
  { id: 'D', nombre: 'Modos',
    titulo: r`Modos de convergencia: $L^1$, en medida, c.t.p. y casi uniforme`,
    mantra: r`$L^1$ ⇒ en medida ⇒ una **subsucesión** c.t.p. ⇒ casi uniforme (si $m(E)<\infty$). Nunca al revés.`,
    detector: [
      r`«Converge en medida», «de Cauchy en medida».`,
      r`«Converge en $L^1$ pero…», o «existe una subsucesión tal que…».`,
      r`«Uniformemente en un cerrado $F_\varepsilon$ con $m(E\setminus F_\varepsilon)<\varepsilon$»: es Egorov.`
    ],
    imagen: r`La **máquina de escribir**: un bloque que barre $[0,1]$ una y otra vez, cada pasada más angosto. Su norma tiende a $0$, pero cada punto lo ve pasar en cada barrido: no converge en ningún punto. Si se toma un solo bloque por pasada, siempre el del borde, sí converge: eso es la subsucesión.`,
    esqueleto: [
      r`Escribir la cadena de flechas y ubicar qué te dan y qué te piden.`,
      r`Para una flecha que vale, su herramienta: Chebyshev, el Corolario 2.3 o Egorov.`,
      r`Para una flecha que no vale, su contraejemplo: la masa que se escapa o la máquina de escribir.`
    ],
    formulas: [
      { nombre: 'Chebyshev', en: ['ej:5'],
        tex: r`$$m(\{|h|>\varepsilon\})\le\frac1\varepsilon\int|h|$$`,
        cuando: r`$L^1$ ⇒ en medida, con $h = f_k - f$. Sale de $\varepsilon\chi_{\{|h|>\varepsilon\}}\le|h|$.` },
      { nombre: 'Subsucesión c.t.p.', en: ['pp:ex-2021-p1b', 'ej:6'], ref: 'cor-2.3',
        tex: r`$$\begin{gathered}\norm{f_n - f}_{L^1}\to0\\ \Rightarrow\ f_{n_k}\to f\ \text{c.t.p. para alguna subsucesión}\end{gathered}$$`,
        cuando: r`Siempre que de $L^1$ haya que bajar a puntos.` },
      { nombre: 'Egorov (Cap. 1)', en: ['pp:ex-2021-p1b'],
        tex: r`$$\begin{gathered}m(E)<\infty,\quad h_k\to h\ \text{c.t.p. en }E\\ \Rightarrow\ \text{uniforme en un cerrado }A_\eta\subset E\\ \text{con }m(E\setminus A_\eta)\le\eta\end{gathered}$$`,
        cuando: r`De c.t.p. a casi uniforme; $\eta>0$ es cualquiera.` },
      { nombre: 'La máquina de escribir', en: ['ej:10'],
        tex: r`$$\begin{gathered}f_n = \chi_{Q_n},\quad m(Q_n)\to0\\ x\in Q_n\ \text{para infinitos }n\end{gathered}$$`,
        cuando: r`$L^1$ (y en medida) **sin** convergencia en ningún punto ([[ej:10|Ejercicio 10]]).` },
      { nombre: 'Unicidad del límite en medida', en: ['ej:5'],
        tex: r`$$\begin{gathered}\{|f - g|>2\varepsilon\}\subset\\ \{|f_k - f|>\varepsilon\}\cup\{|f_k - g|>\varepsilon\}\end{gathered}$$`,
        cuando: r`Para ver que un candidato a límite en $L^1$ tiene que ser el límite en medida.` }
    ],
    cadena: r`**$L^1$** → (Chebyshev) → **en medida** → (una subsucesión) → **c.t.p.** → (Egorov, si $m(E)<\infty$) → **casi uniforme**. Los contraejemplos rompen las flechas al revés: la masa que se escapa converge en medida y c.t.p. sin converger en $L^1$; la máquina de escribir converge en $L^1$ sin converger en ningún punto.`,
    trampas: [
      r`Decir que $L^1$ implica c.t.p. para **toda** la sucesión: solo para una subsucesión.`,
      r`Aplicar Egorov en un conjunto de medida infinita: en $\R$ falla con $\chi_{[n,n+1]}$.`,
      r`Elegir una subsucesión distinta para cada $\varepsilon$: tiene que ser la misma.`
    ],
    parentesco: r`El [[ej:5|Ejercicio 5]] es la primera flecha (Chebyshev) y su recíproco falso (la masa que se escapa, del grupo C). El [[ej:10|Ejercicio 10]] es el contraejemplo de la segunda flecha para la sucesión entera. El [[pp:ex-2021-p1b|Examen 2021, P1 (b)]] encadena la segunda y la tercera, y el Ejercicio 10 explica por qué ahí hace falta la subsucesión.`,
    items: ['ej:5', 'ej:10', 'pp:ex-2021-p1b'] },

  /* ------------------------------------------------------------ E */
  { id: 'E', nombre: 'Densidad',
    titulo: r`Probar para funciones buenas y pasar a todo $L^1$`,
    mantra: r`Cambio $f$ por una $g$ buena, pago $C\norm{f - g}$ con $C$ fijo, y para $g$ es un cálculo.`,
    detector: [
      r`«Para toda $f\in L^1$, … $\to0$» con un parámetro: $h\to0$, $\delta\to1$, $|\xi|\to\infty$.`,
      r`Traslaciones, dilataciones o la transformada de Fourier.`,
      r`Aproximar por escalonadas o por continuas (la integral superior de Riemann).`
    ],
    imagen: r`Un **puente de tres tramos**: de $f$ a $g$ (corto, por densidad), de $g$ a su transformada $Tg$ (corto, porque $g$ es buena) y de $Tg$ de vuelta a $Tf$ (corto, porque $T$ no agranda la norma más que un factor fijo).`,
    esqueleto: [
      r`Elegir $g$ continua de soporte compacto (o escalonada) con $\norm{f - g}<\varepsilon$.`,
      r`Escribir $Tf - f = T(f - g) + (Tg - g) + (g - f)$.`,
      r`Acotar $\norm{T(f - g)}\le C\norm{f - g}$ con $C$ **independiente del parámetro**.`,
      r`Probar $Tg\to g$ a mano: continuidad uniforme, o el TCA en un compacto fijo.`,
      r`Concluir: el $\limsup$ es $\le(C + 1)\varepsilon$ para todo $\varepsilon$.`
    ],
    formulas: [
      { nombre: 'Densidad', en: ['ej:8', 'pp:i2-2020-p1'], ref: 'teo-2.4',
        tex: r`$$\begin{gathered}\norm{f - g}_{L^1}<\varepsilon\\ \text{con }g\text{ continua de soporte compacto}\\ (\text{o escalonada, o simple})\end{gathered}$$`,
        cuando: r`El primer tramo del puente.` },
      { nombre: 'Invariancias', en: ['ej:8', 'pp:i2-2020-p1', 'ej:13', 'ej:15'], ref: 'obs-invariancia',
        tex: r`$$\begin{gathered}\int f(x - h)\,dx = \int f\\ \delta^d\int f(\delta x)\,dx = \int f\end{gathered}$$`,
        cuando: r`El precio del tercer tramo: trasladar cuesta $1$; dilatar cuesta $\delta^{-d}$.` },
      { nombre: 'Continuidad de las traslaciones', en: ['ej:15'], ref: 'prop-2.5',
        tex: r`$$\begin{gathered}\norm{f_h - f}_{L^1}\to0\quad(h\to0)\\ f_h(x) = f(x - h)\end{gathered}$$`,
        cuando: r`Es el modelo del argumento, y una herramienta directa en Riemann–Lebesgue.` },
      { nombre: 'Precio de dilatar', en: ['ej:8', 'pp:i2-2020-p1'],
        tex: r`$$\begin{gathered}\norm{f(\delta\,\cdot) - g(\delta\,\cdot)}_{L^1} = \delta^{-d}\norm{f - g}_{L^1}\\ \le2^d\norm{f - g}_{L^1}\quad\Big(\delta\ge\frac12\Big)\end{gathered}$$`,
        cuando: r`[[ej:8|Ejercicio 8]] y [[pp:i2-2020-p1|I2 2020, P1]].` },
      { nombre: 'Medio período', en: ['ej:15'],
        tex: r`$$\begin{gathered}\xi' = \frac{\xi}{2|\xi|^2}\ \Rightarrow\ e^{2\pi i\xi'\cdot\xi} = -1\\ |\hat f(\xi)|\le\frac12\norm{f - f_{\xi'}}_{L^1}\end{gathered}$$`,
        cuando: r`El lema de Riemann–Lebesgue ([[ej:15|Ejercicio 15]]).` },
      { nombre: 'Rampas', en: ['ej:1'],
        tex: r`$$0\le\int_I(g - \psi)\le4M(n - 1)\,\delta$$`,
        cuando: r`Volver continua una escalonada por encima, pagando poca área ([[ej:1|Ejercicio 1]]): $n - 1$ rampas de ancho $2\delta$ y salto $\le2M$.` }
    ],
    cadena: r`El Teorema 2.4 da el primer tramo; las invariancias dan el tercero con una constante fija ($1$ al trasladar, $\delta^{-d}\le2^d$ al dilatar); el del medio es continuidad uniforme, o el TCA en un compacto fijo. La Proposición 2.5 es el modelo, y el lema de Riemann–Lebesgue la usa ya probada.`,
    trampas: [
      r`Usar una constante que depende del parámetro: $\delta^{-d}$ sin restringir a $\delta\ge\frac12$.`,
      r`Creer que $f(\delta x)\to f(x)$ en cada punto: para una $f\in L^1$ general puede fallar en todas partes; lo que vale es la norma.`,
      r`En el Ejercicio 1, poner las rampas **por debajo**: la $g$ dejaría de estar sobre $f$.`
    ],
    parentesco: r`El [[ej:8|Ejercicio 8]] y la [[pp:i2-2020-p1|I2 2020, P1]] son gemelos: el mismo enunciado, con continuidad uniforme o con el TCA en el tramo del medio. El [[ej:15|Ejercicio 15]] usa la Proposición 2.5 ya probada: una línea después de la identidad del medio período. El [[ej:1|Ejercicio 1]] es la densidad «a mano» en Riemann: de la escalonada de Darboux a una continua con rampas.`,
    items: ['ej:8', 'pp:i2-2020-p1', 'ej:15', 'ej:1'] },

  /* ------------------------------------------------------------ F */
  { id: 'F', nombre: 'Fubini',
    titulo: r`Cortes y productos: medible, Tonelli, Fubini`,
    mantra: r`Medible (Cor. 3.7) → Tonelli con valor absoluto → Fubini sin él.`,
    detector: [
      r`Funciones de dos variables: $f(x)g(y)$, $|f(x) - f(y)|$, $f(x - y)$.`,
      r`«Integrable en $[0,1]\times[0,1]$» o en $\R^{d_1}\times\R^{d_2}$.`,
      r`Medir un conjunto por sus cortes; productos de conjuntos; conjuntos de nivel.`,
      r`Cambiar el orden de integración o de suma.`
    ],
    imagen: r`Un **pan en rebanadas**: el volumen es la suma (la integral) de las áreas de las rebanadas, cortando en el orden que se quiera. Tonelli deja cortar siempre que todo sea $\ge0$; Fubini, si el pan tiene volumen finito.`,
    esqueleto: [
      r`**Medible** en el producto: Corolario 3.7 ($f(x)$ como función de $(x,y)$), Proposición 3.6, o productos y restas de medibles.`,
      r`**Integrable**: Tonelli aplicado a $|F|$, en el orden que se pueda calcular.`,
      r`**Fórmula**: Fubini aplicado a $F$, o un corte bueno (para c.t.p. $y$).`,
      r`Con conjuntos: $m(E) = \int m(E^y)\,dy$ (Corolario 3.3).`
    ],
    formulas: [
      { nombre: 'Tonelli', en: ['ej:12', 'ej:14', 'pp:i2-2021-p3'], ref: 'teo-3.2',
        tex: r`$$\begin{gathered}F\ge0\ \text{medible}\ \Rightarrow\\ \int F = \int\Big(\int F(x,y)\,dx\Big)dy\quad\text{en }[0,\infty]\end{gathered}$$`,
        cuando: r`Siempre primero, con $|F|$: decide si $F$ es integrable.` },
      { nombre: 'Fubini', en: ['ej:11', 'ej:12', 'pp:i2-2020-p2', 'pp:i2-2021-p3'], ref: 'teo-3.1',
        tex: r`$$\begin{gathered}F\in L^1\ \Rightarrow\ F^y\in L^1\ \text{para c.t.p. }y\\ \int F = \int\Big(\int F(x,y)\,dx\Big)dy\end{gathered}$$`,
        cuando: r`Después de Tonelli: para iterar $F$ con signo, o para elegir un corte bueno.` },
      { nombre: 'Medida por cortes', en: ['ej:13'], ref: 'cor-3.3',
        tex: r`$$m(E) = \int_{\R^{d_2}}m(E^y)\,dy$$`,
        cuando: r`Conjuntos; cizallas y transformaciones lineales.` },
      { nombre: 'Productos de conjuntos', en: ['ej:14', 'pp:ex-2021-p1a'], ref: 'prop-3.6',
        tex: r`$$\begin{gathered}m(E_1\times E_2) = m(E_1)\,m(E_2)\\ m_*(E_1\times E_2)\le m_*(E_1)\,m_*(E_2)\end{gathered}$$`,
        cuando: r`La igualdad para medibles (Prop. 3.6), la desigualdad para cualesquiera (Lema 3.5). Con un factor nulo, el producto es nulo.` },
      { nombre: 'Funciones de una variable', en: ['ej:11', 'ej:12', 'ej:14', 'pp:i2-2021-p3'], ref: 'cor-3.7',
        tex: r`$$\begin{gathered}f\ \text{medible en }\R^{d_1}\ \Rightarrow\\ F(x,y) = f(x)\ \text{medible en }\R^{d_1}\times\R^{d_2}\end{gathered}$$`,
        cuando: r`El paso «medible» de casi todos los ejercicios del grupo.` },
      { nombre: 'Un número como integral', en: ['ej:14'], ref: 'cor-3.8',
        tex: r`$$\begin{gathered}a = \int_0^\infty\chi_{\{t<a\}}\,dt\\ \int f = \int_0^\infty m(\{f>t\})\,dt\end{gathered}$$`,
        cuando: r`Escribir un número como integral y cambiar el orden ([[ej:14|Ejercicio 14]]).` }
    ],
    cadena: r`El Corolario 3.7 (con la Proposición 3.6 detrás) da **medible**; Tonelli con $|F|$ da **integrable**; Fubini da la **fórmula** o el **corte bueno**. Con conjuntos, Tonelli para $\chi_E$ es el Corolario 3.3. El Lema 3.5 es la versión exterior: con él, un producto con un factor nulo es nulo, mida lo que mida el otro.`,
    trampas: [
      r`Aplicar Fubini a $F$ sin haber probado que $F\in L^1$: Tonelli con $|F|$ va primero.`,
      r`Saltarse la medibilidad en el producto: es un paso que se evalúa.`,
      r`Creer que si todos los cortes son medibles el conjunto lo es: falso (el ejemplo de los cortes de la materia).`
    ],
    parentesco: r`Dos parejas de gemelos: el [[ej:11|Ejercicio 11]] es la [[pp:i2-2020-p2|I2 2020, P2]] y el [[ej:12|Ejercicio 12]] es la [[pp:i2-2021-p3|I2 2021, P3]], con el mismo enunciado. El [[ej:14|Ejercicio 14]] es el mismo patrón con un conjunto en $\R^{d+2}$. El [[ej:13|Ejercicio 13]] y el [[pp:ex-2021-p1a|Examen 2021, P1 (a)]] son de medida de productos y cortes: en uno los cortes se trasladan; en el otro, un factor nulo anula el producto.`,
    items: ['ej:12', 'pp:i2-2021-p3', 'ej:11', 'pp:i2-2020-p2', 'ej:14', 'ej:13', 'pp:ex-2021-p1a'] }
];

/* El gol de cada ejercicio, por separado: lo mínimo para sacarlo solo.
     · tener:  lo que hay que llevar en la cabeza (fórmulas, teoremas);
     · jugada: los pasos, ultra cortos;
     · gol:    la línea que lo resuelve (la que se escribe primero);
     · ojo:    la trampa;
     · h:      las herramientas que usa (columnas del mapa). */
export const GOLES = {

  /* ------------------------------------------------------------ A · Capas */
  'ej:2': {
    tener: [
      r`Capas $F_k = \{2^k<f\le2^{k+1}\}$: disjuntas, cubren $\{f>0\}$ salvo un nulo.`,
      r`Corolario 1.10 y monotonía.`,
      r`$E_{2^k} = \bigcup_{j\ge k}F_j$ y $\sum_{k\le j}2^k = 2^{j+1}$.`
    ],
    jugada: [
      r`Sándwich: $\sum_k2^k\chi_{F_k}\le f\le2\sum_k2^k\chi_{F_k}$ c.t.p.`,
      r`Integrar: $\sum_k2^km(F_k)\le\int f\le2\sum_k2^km(F_k)$.`,
      r`Intercambiar sumas: $\sum_k2^km(E_{2^k}) = \sum_j2^{j+1}m(F_j)$.`,
      r`Potencias: $m(\{|x|^{-a}>2^k\}) = v_d2^{-kd/a}$ para $k\ge0$; geométrica de razón $2^{1 - d/a}$.`
    ],
    gol: r`$$\sum_k2^k\,m(F_k)\le\int f\le2\sum_k2^k\,m(F_k)$$`,
    ojo: r`«Finita c.t.p.» es necesaria: $f = \infty\cdot\chi_{[0,1]}$ tiene todos los $F_k$ vacíos y no es integrable.`,
    h: ['capas', 'series'] },

  'ej:3': {
    tener: [
      r`Anillos $A_k = \{2^k<|x|\le2^{k+1}\}$, $k\in\Z$, con $m(A_k) = 2^{kd}m(A_0)$.`,
      r`En $A_k$, salvo constantes que solo dependen de $p$ y $q$: $f\approx2^{-kp}$ si $k<0$ y $f\approx2^{-k(p+q)}$ si $k\ge0$.`,
      r`Geométrica: $\sum_{k\ge0}2^{k\alpha}<\infty\iff\alpha<0$.`
    ],
    jugada: [
      r`$\int f = \sum_{k<0}\int_{A_k}f + \sum_{k\ge0}\int_{A_k}f$ (Corolario 1.10).`,
      r`Cerca de $0$: $\int_{A_k}f\approx2^{k(d-p)}$; la suma es finita $\iff p<d$.`,
      r`Lejos: $\int_{A_k}f\approx2^{k(d-p-q)}$; la suma es finita $\iff p+q>d$.`
    ],
    gol: r`$$\begin{gathered}\int_{A_k}f\approx\begin{cases}2^{k(d-p)} & k<0\\ 2^{k(d-p-q)} & k\ge0\end{cases}\\ \Rightarrow\ f\in L^1\iff p<d\ \text{y}\ p+q>d\end{gathered}$$`,
    ojo: r`Las constantes de comparación tienen que ser **independientes de $k$**; si no, la serie no se puede decidir.`,
    h: ['capas', 'series'] },

  'pp:i2-2021-p2': {
    tener: [
      r`Anillos $A_k = \{2^k\le|x|<2^{k+1}\}$, $k\ge1$, que cubren $\{|x|\ge2\}$.`,
      r`$m(A_k) = 2^{kd}m(A_0)$.`,
      r`Serie $p$: $\sum k^{-a}<\infty$ si $a>1$.`
    ],
    jugada: [
      r`En $A_k$: $|x|^d\ge2^{kd}$ y $\log|x|\ge k\log2$.`,
      r`Luego $f\le(\log2)^{-a}k^{-a}2^{-kd}$ en $A_k$.`,
      r`Integrar con el Corolario 1.10: las potencias de $2$ se cancelan.`
    ],
    gol: r`$$\begin{gathered}\int_{|x|\ge2}f\le\sum_{k\ge1}\frac{m(A_k)}{2^{kd}\,(k\log2)^a}\\ = \frac{m(A_0)}{(\log2)^a}\sum_{k\ge1}k^{-a}<\infty\end{gathered}$$`,
    ojo: r`«Sin cambio de variables»: nada de polares. Que $m(A_k) = 2^{kd}m(A_0)$ es una propiedad de la medida, y eso sí se puede usar.`,
    h: ['capas', 'series'] },

  'ej:9': {
    tener: [
      r`Carpas $T_n$ de altura $n$ y base $2n^{-3}$: área $n^{-2}$.`,
      r`Corolario 1.10 para sumar áreas; $\sum n^{-2}<\infty$.`,
      r`Continuidad uniforme: **un mismo** $\delta$ para todos los puntos.`
    ],
    jugada: [
      r`(a) $f = \frac1{1+x^2} + \sum_{n\ge2}T_n$: positiva, continua, $\int f<\infty$ y $f(n)\ge n$.`,
      r`(b) Si $|f(x_k)|\ge\varepsilon$ con $x_k\to\infty$ separados, entonces $|f|>\varepsilon/2$ en $(x_k - \delta,x_k + \delta)$.`,
      r`Intervalos disjuntos de largo fijo $2\delta$: $\int|f| = \infty$. Contradicción.`
    ],
    gol: r`$$\int_\R|f|\ \ge\ \sum_k\int_{x_k - \delta}^{x_k + \delta}|f|\ \ge\ \sum_k2\delta\cdot\frac\varepsilon2 = \infty$$`,
    ojo: r`Integrable **no** implica $f(x)\to0$: los picos pueden crecer si se angostan. En (b) lo impide que $\delta$ no dependa del punto.`,
    h: ['riemann', 'capas', 'series', 'unif'] },

  /* ------------------------------------------------------------ B · Dominar */
  'pp:i2-2021-p1a': {
    tener: [
      r`TCD.`,
      r`TCM con $e^{-x}\chi_{[0,n]}\nearrow e^{-x}$.`,
      r`Riemann en $[0,n]$: $\int_0^ne^{-x}dx = 1 - e^{-n}$.`
    ],
    jugada: [
      r`**Cierto.**`,
      r`$e^{-x}$ es integrable en $[0,\infty)$, con integral $1$ (TCM más Riemann).`,
      r`$|f_n|\le e^{-x}$ y $f_n\to0$ c.t.p.: TCD.`
    ],
    gol: r`$$\begin{gathered}\int_{[0,\infty)}e^{-x}\,dx = \lim_n(1 - e^{-n}) = 1<\infty\\ \Rightarrow\ \int f_n\to0\ \text{(TCD)}\end{gathered}$$`,
    ojo: r`Lo que se evalúa es la integrabilidad de la dominante, no el TCD.`,
    h: ['riemann', 'series', 'tcd'] },

  'pp:ex-2020-p1a': {
    tener: [
      r`TCD.`,
      r`Anillos: $\int_{|x|\ge1}|x|^{-d-1}\le\sum_k2^{-k(d+1)}2^{kd}m(A_0)$.`
    ],
    jugada: [
      r`**Cierto.**`,
      r`$|x|^{-d-1}$ es integrable en $\{|x|\ge1\}$ porque $d+1>d$.`,
      r`TCD con esa dominante.`
    ],
    gol: r`$$\begin{gathered}\int_{|x|\ge1}\frac{dx}{|x|^{d+1}}\le m(A_0)\sum_{k\ge0}2^{-k}\\ = 2\,m(A_0)<\infty\end{gathered}$$`,
    ojo: r`Fuera de la bola manda la cola: $|x|^{-b}$ es integrable en el infinito si y solo si $b>d$.`,
    h: ['capas', 'series', 'tcd'] },

  'pp:i2-2021-p1b': {
    tener: [
      r`TCM.`,
      r`$g_n = f_1 - f_n\ge0$ y $g_n\nearrow f_1 - f$.`,
      r`Todo es finito: se puede restar.`
    ],
    jugada: [
      r`**Cierto.**`,
      r`Darle la vuelta: $g_n = f_1 - f_n$ crece.`,
      r`TCM y cancelar $\int f_1$.`
    ],
    gol: r`$$\begin{gathered}\int f_1 - \int f = \lim_n\int(f_1 - f_n)\\ = \int f_1 - \lim_n\int f_n\end{gathered}$$`,
    ojo: r`Sin $f_1\in L^1$ es falso: $\chi_{[n,\infty)}\searrow0$. Otra vía: TCD con $|f_n|\le|f| + |f_1|$.`,
    h: ['series', 'tcd'] },

  'pp:ex-2020-p5': {
    tener: [
      r`Fatou en $E$ y en $E^c$.`,
      r`$\int_Ef_n = \int f_n - \int_{E^c}f_n$, con todo finito para $n$ grande.`,
      r`$\limsup(a_n - b_n) = a - \liminf b_n$ si $a_n\to a$.`
    ],
    jugada: [
      r`Fatou en $E$: $\int_Ef\le\liminf\int_Ef_n$.`,
      r`Fatou en $E^c$, y restar del total que converge.`,
      r`$\limsup\le\int_Ef\le\liminf$.`
    ],
    gol: r`$$\begin{gathered}\limsup_n\int_Ef_n = \int f - \liminf_n\int_{E^c}f_n\\ \le\int f - \int_{E^c}f = \int_Ef\end{gathered}$$`,
    ojo: r`Antes de restar, ver que $\int f_n<\infty$ para $n$ grande. Atajo: Scheffé da $\int|f_n - f|\to0$.`,
    h: ['fatou', 'tcd'] },

  'ej:6': {
    tener: [
      r`Fatou, para ver que $f\in L^1$.`,
      r`Una dominante fija: $G = g + |f|$.`,
      r`$|f_n - f|\le\min(|f_n - f|,G) + |g_n - g|$.`
    ],
    jugada: [
      r`$\int|f|\le\liminf\int|f_n|\le\liminf\int g_n = \int g$.`,
      r`Desigualdad clave: lo que sobresale de $G$ lo paga $|g_n - g|$.`,
      r`TCD para $\varphi_n = \min(|f_n - f|,G)$.`
    ],
    gol: r`$$\begin{gathered}\norm{f_n - f}_{L^1}\le\int\varphi_n + \norm{g_n - g}_{L^1}\longrightarrow0 + 0\\ \varphi_n = \min\big(|f_n - f|,G\big)\end{gathered}$$`,
    ojo: r`El TCD pide **una** dominante: aquí se fabrica una fija, $G$, y el resto lo controla la convergencia de las $g_n$ en $L^1$.`,
    h: ['tcd', 'fatou', 'sub'] },

  /* ------------------------------------------------------------ C · Sin techo */
  'pp:i2-2021-p1c': {
    tener: [
      r`$f_n = n\chi_{(0,1/n)}$.`,
      r`$\int c\chi_E = c\,m(E)$.`
    ],
    jugada: [
      r`**Falso.**`,
      r`$f_n(0) = 0$, y $f_n(x) = 0$ si $n\ge1/x$: tiende a $0$ en todo punto.`,
      r`$\norm{f_n}_{L^1} = 1$ para todo $n$.`
    ],
    gol: r`$$\begin{gathered}f_n = n\chi_{(0,1/n)}\to0\ \text{en todo punto}\\ \norm{f_n}_{L^1([0,1])} = n\cdot\frac1n = 1\end{gathered}$$`,
    ojo: r`Si piden explicar: falla porque no hay dominante integrable, ya que $\sup_nf_n\approx\frac1x$.`,
    h: ['fuga'] },

  'pp:ex-2020-p1b': {
    tener: [
      r`$n\chi_{(0,1/n)}$ o $\chi_{[n,n+1]}$.`,
      r`Fatou solo da $0\le\liminf\int f_n$.`
    ],
    jugada: [
      r`**Falso.**`,
      r`El contraejemplo, verificado punto a punto.`,
      r`$\int f_n = 1$ para todo $n$.`
    ],
    gol: r`$$\begin{gathered}\chi_{[n,n+1]}\to0\ \text{en todo punto de }(0,\infty)\\ \int_{(0,\infty)}\chi_{[n,n+1]} = 1\end{gathered}$$`,
    ojo: r`En $(0,\infty)$ la masa también puede escaparse a lo ancho; cualquiera de los dos contraejemplos sirve.`,
    h: ['fuga', 'fatou'] },

  'ej:4': {
    tener: [
      r`$n^2r^n\to0$ si $0\le r<1$.`,
      r`Riemann: $\int_0^1n^2x(1-x)^n\,dx = \frac{n^2}{(n+1)(n+2)}$.`,
      r`(b) TCD con $e^{-x}$, Bolzano–Weierstrass y el principio de las subsucesiones.`
    ],
    jugada: [
      r`(a) $f_n\to0$ en todo punto e $\int f_n\to1$: el límite **no** pasa.`,
      r`(b) Llevar $r_n$ a $s_n\in[0,2\pi)$; de cada subsucesión, otra con $s_{n_k}\to s$.`,
      r`Fuera del numerable $\{x\ge0 : x + s\in\pi\Z\}$, $|\cos(x + s_{n_k})|\le\rho_x<1$ desde un $k$: el TCD da $I_{n_k}\to0$.`
    ],
    gol: r`$$\begin{gathered}\text{(a)}\ \int_0^1f_n\to1\neq0 = \int_0^1f\\ \text{(b)}\ |h_{n_k}(x)|\le e^{-x}\rho_x^{\,n_k}\to0\\ \Rightarrow\ I_{n_k}\to0\end{gathered}$$`,
    ojo: r`En (b) no se sabe si $h_n(x)\to0$ para la sucesión entera, porque $r_n$ se mueve: por eso las subsucesiones.`,
    h: ['riemann', 'tcd', 'fuga', 'sub'] },

  'ej:7': {
    tener: [
      r`$\int f_n = \frac1{\log n}\to0$.`,
      r`Una dominante cumple $\sup_nf_n\le g$ c.t.p.`,
      r`$\sum\frac1{n\log n} = \infty$.`
    ],
    jugada: [
      r`$f_n(x) = 0$ para $n>1/x$: tiende a $0$ en todo punto.`,
      r`En $\big[\frac1{n+1},\frac1n\big)$: $\sup_mf_m\ge\frac n{\log n}$.`,
      r`Sumar sobre esos intervalos disjuntos: $\int\sup_nf_n = \infty$.`
    ],
    gol: r`$$\begin{gathered}\int_{[0,1]}\sup_nf_n\ \ge\ \sum_{n\ge2}\frac n{\log n}\cdot\frac1{n(n+1)}\\ \ge\ \frac12\sum_{n\ge2}\frac1{n\log n} = \infty\end{gathered}$$`,
    ojo: r`El TCD es **suficiente**, no necesario: aquí la conclusión vale sin dominante.`,
    h: ['series', 'tcd', 'fuga'] },

  /* ------------------------------------------------------------ D · Modos */
  'ej:5': {
    tener: [
      r`Chebyshev: $\varepsilon\chi_{\{|h|>\varepsilon\}}\le|h|$.`,
      r`El contraejemplo $k\chi_{(0,1/k)}$.`,
      r`Unicidad del límite en medida.`
    ],
    jugada: [
      r`$m(\{|f_k - f|>\varepsilon\})\le\norm{f_k - f}/\varepsilon\to0$.`,
      r`El recíproco es **falso**: $k\chi_{(0,1/k)}\to0$ en medida, con norma $1$.`,
      r`Tampoco converge en $L^1$ a otra cosa: el límite en medida es único.`
    ],
    gol: r`$$m(\{|f_k - f|>\varepsilon\})\le\frac{\norm{f_k - f}_{L^1}}\varepsilon\longrightarrow0$$`,
    ojo: r`En el contraejemplo hay que descartar **cualquier** límite en $L^1$, no solo el $0$.`,
    h: ['fuga', 'cheb'] },

  'ej:10': {
    tener: [
      r`Cubos diádicos de lado $2^{-k}$ que cubren $[-k,k]^d$: el bloque $k$, que es finito.`,
      r`$\norm{\chi_Q}_{L^1} = m(Q)$.`,
      r`Corolario 2.3: solo una subsucesión converge c.t.p.`
    ],
    jugada: [
      r`Listar los cubos bloque tras bloque: $f_n = \chi_{Q_n}$.`,
      r`$\norm{f_n} = 2^{-k(n)d}\to0$.`,
      r`Cada $x$ está en algún cubo de cada bloque con $k\ge|x|_\infty$: $f_n(x) = 1$ infinitas veces.`
    ],
    gol: r`$$\begin{gathered}\norm{f_n}_{L^1} = 2^{-k(n)\,d}\to0\\ f_n(x) = 1\ \text{para infinitos }n,\ \text{para todo }x\end{gathered}$$`,
    ojo: r`Los bloques tienen que ser **finitos** para que $k(n)\to\infty$.`,
    h: ['sub'] },

  'pp:ex-2021-p1b': {
    tener: [
      r`Corolario 2.3.`,
      r`Egorov (Cap. 1), en un conjunto de medida finita.`,
      r`Las integrables son finitas c.t.p.`
    ],
    jugada: [
      r`**Cierto.**`,
      r`Una subsucesión c.t.p., fija, sin $\varepsilon$.`,
      r`Egorov en $[0,1]$ con $\eta = \varepsilon/2$.`
    ],
    gol: r`$$\begin{gathered}L^1\ \Rightarrow\ f_{n_k}\to f\ \text{c.t.p.}\\ \Rightarrow\ f_{n_k}\to f\ \text{uniforme en }F_\varepsilon\\ m([0,1]\setminus F_\varepsilon)\le\frac\varepsilon2<\varepsilon\end{gathered}$$`,
    ojo: r`Sin subsucesión es falso: la máquina de escribir no converge en ningún punto.`,
    h: ['sub', 'egorov'] },

  /* ------------------------------------------------------------ E · Densidad */
  'ej:8': {
    tener: [
      r`Teorema 2.4 (iii).`,
      r`$\norm{D_\delta h} = \delta^{-d}\norm h\le2^d\norm h$ si $\delta\ge\frac12$.`,
      r`Continuidad uniforme de $g$, y soporte dentro de $B_{2R}$.`
    ],
    jugada: [
      r`Para $g$ continua de soporte compacto: $|g(\delta x) - g(x)|<\eta$ en $B_{2R}$ si $\delta$ está cerca de $1$.`,
      r`$D_\delta f - f = D_\delta(f - g) + (D_\delta g - g) + (g - f)$.`,
      r`$\limsup\le(2^d + 1)\varepsilon$.`
    ],
    gol: r`$$\norm{D_\delta f - f}\le2^d\varepsilon + \norm{D_\delta g - g} + \varepsilon$$`,
    ojo: r`La constante $2^d$ es uniforme solo si $\delta\ge\frac12$; con traslaciones era $1$.`,
    h: ['densidad', 'invar', 'unif'] },

  'pp:i2-2020-p1': {
    tener: [
      r`Teorema 2.4 (iii).`,
      r`(5): $\norm{f_\delta - g_\delta} = \delta^{-d}\norm{f - g}$.`,
      r`TCA: $|g_\delta|\le\max|g|$, soporte en $B_{2R}$, $g_\delta\to g$ en todo punto.`
    ],
    jugada: [
      r`Tres tramos con una $g$ continua de soporte compacto.`,
      r`El tramo del medio, por TCA a lo largo de toda sucesión $\delta_n\to1$.`,
      r`En total, menos de $(2 + 2^d)\varepsilon$.`
    ],
    gol: r`$$\begin{gathered}\norm{f - f_\delta}\le(1 + 2^d)\,\varepsilon + \norm{g - g_\delta}\\ <(2 + 2^d)\,\varepsilon\end{gathered}$$`,
    ojo: r`El TCA es para sucesiones: se aplica a cada $\delta_n\to1$.`,
    h: ['tcd', 'densidad', 'invar'] },

  'ej:15': {
    tener: [
      r`Invariancia por traslación (4), también para funciones complejas.`,
      r`$\xi' = \frac\xi{2|\xi|^2}$, con $\xi'\cdot\xi = \frac12$.`,
      r`Proposición 2.5.`
    ],
    jugada: [
      r`Trasladar por $\xi'$ cambia el signo de la onda: $\hat f(\xi) = -\int f(x - \xi')e^{-2\pi ix\cdot\xi}dx$.`,
      r`Promediar: $\hat f(\xi) = \frac12\int[f(x) - f(x - \xi')]e^{-2\pi ix\cdot\xi}dx$.`,
      r`Tomar módulo y usar la Proposición 2.5, porque $|\xi'| = \frac1{2|\xi|}\to0$.`
    ],
    gol: r`$$|\hat f(\xi)|\le\frac12\norm{f - f_{\xi'}}_{L^1}\longrightarrow0\quad(|\xi|\to\infty)$$`,
    ojo: r`No da velocidad de decaimiento: por eso $\hat f$ no tiene por qué estar en $L^1$.`,
    h: ['densidad', 'invar'] },

  'ej:1': {
    tener: [
      r`$U(f,P)$ y $\overline{\int}f = \inf_PU(f,P)$.`,
      r`Las continuas son Riemann integrables (y el Teorema 1.5).`,
      r`Rampas encima de los saltos: cuestan $\le4M(n-1)\delta$.`
    ],
    jugada: [
      r`$\le$: si $g\ge f$ es continua, $U(f,P)\le U(g,P)$, luego $\overline{\int}f\le\int g$.`,
      r`$\ge$: la escalonada de Darboux $\psi\ge f$ con $\int\psi<\overline{\int}f + \frac\varepsilon2$.`,
      r`Rampas por encima: $g\ge\psi\ge f$ continua, con $\int g<\overline{\int}f + \varepsilon$.`
    ],
    gol: r`$$\begin{gathered}\int_Ig = \int_I\psi + \int_I(g - \psi)\\ <U(f,P) + \frac\varepsilon2<\overline{\int_I}f + \varepsilon\end{gathered}$$`,
    ojo: r`En cada nodo, la escalonada debe valer el **máximo** de los dos valores vecinos, para seguir por encima de $f$.`,
    h: ['riemann', 'densidad'] },

  /* ------------------------------------------------------------ F · Fubini */
  'ej:12': {
    tener: [
      r`Corolario 3.7 y producto de medibles.`,
      r`Tonelli con $|F|$.`,
      r`Fubini con $F$.`
    ],
    jugada: [
      r`$f(x)$ y $g(y)$ son medibles (Cor. 3.7) y reales: $F = f(x)g(y)$ también.`,
      r`$\int|F| = \norm f\,\norm g$.`,
      r`Iterar $F$: el corte es $F^y = g(y)f$.`
    ],
    gol: r`$$\begin{gathered}\int|f(x)g(y)| = \norm f_{L^1}\norm g_{L^1}<\infty\\ \Rightarrow\ \int f(x)g(y) = \int f\int g\end{gathered}$$`,
    ojo: r`Tonelli primero, Fubini después: ese orden es lo que se evalúa.`,
    h: ['medprod', 'tonelli', 'fubini'] },

  'pp:i2-2021-p3': {
    tener: [
      r`Corolario 3.7.`,
      r`Tonelli con $|H|$.`,
      r`Fubini con $H$.`
    ],
    jugada: [
      r`$F(x,y) = f(x)$ y $G(x,y) = g(y)$ son medibles; $H = FG$ también.`,
      r`Tonelli: $\int|H| = \norm f\,\norm g<\infty$.`,
      r`Fubini: iterar y sacar $g(y)$ como constante.`
    ],
    gol: r`$$\int H = \int_{\R^{d_2}}g(y)\Big(\int_{\R^{d_1}}f\Big)dy = \int f\int g$$`,
    ojo: r`Es el [[ej:12|Ejercicio 12]] con $f$ y $g$ a valores reales: no hay valores infinitos que corregir.`,
    h: ['medprod', 'tonelli', 'fubini'] },

  'ej:11': {
    tener: [
      r`Corolario 3.7: $f(x)$ y $f(y)$ son medibles en el cuadrado.`,
      r`Tonelli o Fubini: casi todo corte es integrable.`,
      r`$|f(x)|\le|f(x) - f(y_0)| + |f(y_0)|$.`
    ],
    jugada: [
      r`$h(x,y) = |f(x) - f(y)|$ es medible (valores finitos).`,
      r`$\int_0^1\big(\int_0^1h\,dx\big)dy<\infty$: los cortes buenos forman un $Y$ de medida $1$.`,
      r`Elegir $y_0\in Y$ y acotar.`
    ],
    gol: r`$$\begin{gathered}\int_0^1|f|\le\int_0^1|f(x) - f(y_0)|\,dx\\ + |f(y_0)|<\infty\end{gathered}$$`,
    ojo: r`«A valores finitos» se usa dos veces: para restar y para que $|f(y_0)|<\infty$.`,
    h: ['medprod', 'tonelli', 'fubini'] },

  'pp:i2-2020-p2': {
    tener: [
      r`Fubini: el corte es integrable para c.t.p. $y$.`,
      r`Desigualdad triangular.`
    ],
    jugada: [
      r`Elegir $c$ con $F^c\in L^1([0,1])$.`,
      r`$|f(x)|\le|f(x) - f(c)| + |f(c)|$, e integrar.`
    ],
    gol: r`$$\int_{[0,1]}|f|\le\norm{F^c}_{L^1([0,1])} + |f(c)|<\infty$$`,
    ojo: r`Un conjunto de medida $1$ no es vacío: eso es lo que permite **elegir** $c$.`,
    h: ['tonelli', 'fubini'] },

  'ej:14': {
    tener: [
      r`$f(x)g(x) = m\big([0,f(x))\times[0,g(x))\big)$.`,
      r`$A = \{(x,t,s) : f(x)>t,\ g(x)>s\}$ es medible (Cor. 3.7).`,
      r`Tonelli en los dos órdenes con $\chi_A$.`
    ],
    jugada: [
      r`Escribir el producto como un área en el plano $(t,s)$.`,
      r`$A$ es intersección de medibles.`,
      r`Integrar $\chi_A$ primero en $(t,s)$ y primero en $x$, e igualar.`
    ],
    gol: r`$$\begin{gathered}\int_{\R^d}fg\,dx = m(A)\\ = \int_{[0,\infty)^2}m(F_t\cap G_s)\,dt\,ds\end{gathered}$$`,
    ojo: r`El corte de $A$ en $(t,s)$ es $F_t\cap G_s$; que $(t,s)\mapsto m(F_t\cap G_s)$ sea medible también lo da Tonelli.`,
    h: ['medprod', 'tonelli'] },

  'ej:13': {
    tener: [
      r`Corolario 3.3: $m(E) = \int m(E^y)\,dy$.`,
      r`Invariancia por traslación en $\R$.`,
      r`$L = L_1\Delta L_2$ (cizallas y una diagonal), y $m(\Delta E) = |\delta_1\cdots\delta_d|\,m(E)$.`
    ],
    jugada: [
      r`Cizalla: $(L(E))^y = E^y + ay$; el corte se traslada.`,
      r`Integrar los cortes: $m(L(E)) = m(E)$.`,
      r`Factorizar y componer; si $\det L = 0$, la imagen es nula.`
    ],
    gol: r`$$\begin{gathered}m(L(E)) = \int_\R m(E^y + ay)\,dy\\ = \int_\R m(E^y)\,dy = m(E)\end{gathered}$$`,
    ojo: r`Si la entrada $(1,1)$ es $0$, se multiplica antes por una cizalla para poder factorizar.`,
    h: ['invar', 'medprod', 'tonelli'] },

  'pp:ex-2021-p1a': {
    tener: [
      r`Lema 3.5: $m_*(E_1\times E_2)\le m_*(E_1)m_*(E_2)$, y un factor nulo da un producto nulo.`,
      r`Medida exterior $0$ ⇒ medible (Cap. 1).`
    ],
    jugada: [
      r`**Falso.**`,
      r`$m_*(E\times\mathcal N) = 0$ por el Lema 3.5.`,
      r`Nulo, luego medible.`
    ],
    gol: r`$$\begin{gathered}m_*(E\times\mathcal N)\le m_*(E)\,m_*(\mathcal N) = 0\\ \Rightarrow\ E\times\mathcal N\ \text{es medible}\end{gathered}$$`,
    ojo: r`Con un factor de medida **positiva** sí sería no medible: $[0,1]\times\mathcal N$ (Proposición 3.4).`,
    h: ['medprod'] }
};

/* Los parecidos que ayudan a memorizar. Gemelos: el mismo enunciado.
   Primos: la misma jugada, aunque estén en grupos distintos. */
export const PARENTESCOS = [
  { tipo: 'gemelos', items: ['ej:8', 'pp:i2-2020-p1'],
    md: r`El mismo enunciado. El desarrollo del ejercicio hace el tramo del medio con continuidad uniforme; el de la prueba, con el TCA.` },
  { tipo: 'gemelos', items: ['ej:11', 'pp:i2-2020-p2'],
    md: r`El mismo enunciado: un corte bueno y la desigualdad triangular.` },
  { tipo: 'gemelos', items: ['ej:12', 'pp:i2-2021-p3'],
    md: r`El mismo enunciado, con los mismos 12 puntos: medible, Tonelli, Fubini.` },
  { tipo: 'primos', items: ['ej:3', 'pp:i2-2021-p2', 'ej:2'],
    md: r`Anillos diádicos sin cambio de variables: en cada anillo $|x|$ es casi constante y la integral es una serie.` },
  { tipo: 'primos', items: ['pp:i2-2021-p1a', 'pp:ex-2020-p1a', 'ej:4'],
    md: r`Dominante explícita y TCD; el trabajo está en ver que la dominante ($e^{-x}$, $|x|^{-d-1}$) es integrable. En el Ejercicio 4 (b) la dominante es la misma $e^{-x}$, pero falta la convergencia c.t.p.` },
  { tipo: 'primos', items: ['pp:i2-2021-p1c', 'pp:ex-2020-p1b', 'ej:5'],
    md: r`La masa que se escapa: $n\chi_{(0,1/n)}$ refuta «c.t.p. ⇒ $L^1$» y «en medida ⇒ $L^1$».` },
  { tipo: 'primos', items: ['ej:6', 'pp:ex-2020-p5', 'pp:i2-2021-p1b'],
    md: r`Controlar lo que sobra: truncar a la altura de una dominante fija, o restar de un total que converge.` },
  { tipo: 'primos', items: ['ej:10', 'pp:ex-2021-p1b'],
    md: r`$L^1$ solo da una subsucesión c.t.p.; la máquina de escribir muestra que la sucesión entera puede no converger en ningún punto.` },
  { tipo: 'primos', items: ['ej:8', 'ej:15', 'ej:1'],
    md: r`Funciones buenas y densidad: probar para continuas (o escalonadas) y pasar a todo $L^1$ con una constante fija.` },
  { tipo: 'primos', items: ['ej:11', 'ej:12', 'ej:14'],
    md: r`Medible, Tonelli, Fubini: el patrón de toda aplicación de Fubini.` },
  { tipo: 'primos', items: ['pp:ex-2021-p1a', 'ej:13'],
    md: r`Medida de productos y de cortes: un factor nulo anula el producto; una cizalla traslada los cortes.` },
  { tipo: 'primos', items: ['ej:9', 'ej:7'],
    md: r`Picos: en el 9, alturas que crecen con área sumable (es integrable); en el 7, una envolvente de área infinita (no hay dominante).` }
];

/* Lo que citan los desarrollos compactos (content/compactos.js), con un
   enunciado corto: así el PDF de la memoria se lee sin la materia al lado.
   `ref` es el resultado del Cap. 2 (su etiqueta sale de la materia); si no
   es del capítulo va `nombre`. `en` son los compactos que lo citan y
   `busca`, el texto que delata la cita: la prueba de contenido exige que
   cada compacto de `en` lo contenga y que ninguno más lo contenga. */
export const CITAS = [
  { ref: 'teo-1.5', busca: ['Teo. 1.5'], en: ['ej:1', 'ej:4', 'pp:i2-2021-p1a'],
    md: r`Si $f$ es Riemann integrable en $[a,b]$, es medible y su integral de Lebesgue es la de Riemann.` },
  { ref: 'teo-1.4', busca: ['TCA'], en: ['pp:i2-2020-p1'],
    md: r`$|f_n|\le M$, todas soportadas en un mismo $E$ con $m(E)<\infty$, y $f_n\to f$ c.t.p. $\Rightarrow\int|f_n - f|\to0$.` },
  { ref: 'lema-1.7', busca: ['Fatou'], en: ['ej:6', 'pp:ex-2020-p5'],
    md: r`$f_n\ge0$ medibles y $f_n\to f$ c.t.p. $\Rightarrow\int f\le\liminf_n\int f_n$.` },
  { ref: 'cor-1.9', busca: ['TCM'], en: ['pp:i2-2021-p1a', 'pp:i2-2021-p1b'],
    md: r`$0\le f_n\nearrow f$ $\Rightarrow\int f_n\to\int f$, aunque sea $\infty$.` },
  { ref: 'cor-1.10', busca: ['Cor. 1.10'], en: ['ej:2', 'ej:3', 'ej:7', 'ej:9', 'pp:i2-2021-p2', 'pp:ex-2020-p1a'],
    md: r`Si $a_k\ge0$ son medibles, $\int\sum_ka_k = \sum_k\int a_k$.` },
  { ref: 'teo-1.13', busca: ['TCD'], en: ['ej:4', 'ej:6', 'pp:i2-2021-p1a', 'pp:ex-2020-p1a'],
    md: r`$f_n\to f$ c.t.p. y $|f_n|\le g$ con $g$ integrable $\Rightarrow\int|f_n - f|\to0$.` },
  { ref: 'cor-2.3', busca: ['Cor. 2.3'], en: ['ej:6', 'pp:ex-2021-p1b'],
    md: r`Si $f_n\to f$ en $L^1$, una subsucesión converge a $f$ c.t.p.` },
  { ref: 'teo-2.4', busca: ['Teo. 2.4'], en: ['ej:8', 'pp:i2-2020-p1'],
    md: r`Las simples, las escalonadas y las continuas de soporte compacto son densas en $L^1(\R^d)$.` },
  { ref: 'obs-invariancia', busca: ['(4)', '(5)', 'invariancia por traslación'], en: ['ej:8', 'ej:13', 'ej:15', 'pp:i2-2020-p1'],
    md: r`(4) $\int f(x - h)\,dx = \int f$; (5) $\delta^d\int f(\delta x)\,dx = \int f$ si $\delta>0$, e $\int f(-x)\,dx = \int f$.` },
  { ref: 'prop-2.5', busca: ['Prop. 2.5'], en: ['ej:15'],
    md: r`Si $f\in L^1(\R^d)$, $\norm{f(\cdot - h) - f}_{L^1}\to0$ cuando $h\to0$.` },
  { ref: 'teo-3.1', busca: ['Fubini'], en: ['ej:11', 'ej:12', 'pp:i2-2020-p2', 'pp:i2-2021-p3'],
    md: r`Si $F$ es integrable en $\R^{d_1}\times\R^{d_2}$, para c.t.p. $y$ el corte $F^y$ es integrable, $y\mapsto\int F^y$ es integrable e $\int\big(\int F(x,y)\,dx\big)dy = \int F$.` },
  { ref: 'teo-3.2', busca: ['Tonelli'], en: ['ej:12', 'ej:14', 'pp:i2-2021-p3'],
    md: r`Si $F\ge0$ es medible, para c.t.p. $y$ el corte es medible, $y\mapsto\int F^y$ es medible e $\int\big(\int F(x,y)\,dx\big)dy = \int F$ en $[0,\infty]$.` },
  { ref: 'cor-3.3', busca: ['Cor. 3.3'], en: ['ej:13'],
    md: r`Si $E$ es medible en el producto, para c.t.p. $y$ el corte $E^y$ es medible y $m(E) = \int m(E^y)\,dy$.` },
  { ref: 'lema-3.5', busca: ['Lema 3.5'], en: ['pp:ex-2021-p1a'],
    md: r`$m_*(E_1\times E_2)\le m_*(E_1)\,m_*(E_2)$; si un factor tiene medida exterior $0$, el producto también.` },
  { ref: 'prop-3.6', busca: ['Prop. 3.6'], en: ['ej:14'],
    md: r`Si $E_1$ y $E_2$ son medibles, $E_1\times E_2$ es medible y $m(E_1\times E_2) = m(E_1)\,m(E_2)$.` },
  { ref: 'cor-3.7', busca: ['Cor. 3.7'], en: ['ej:11', 'ej:12', 'ej:14', 'pp:i2-2021-p3'],
    md: r`Si $f$ es medible en $\R^{d_1}$, $(x,y)\mapsto f(x)$ es medible en $\R^{d_1}\times\R^{d_2}$.` },
  /* De antes del capítulo, o del cálculo. */
  { nombre: 'Egorov (Cap. 1, Teo. 4.4)', busca: ['Egorov'], en: ['pp:ex-2021-p1b'],
    md: r`Si $m(E)<\infty$ y $f_k\to f$ c.t.p. en $E$, para cada $\eta>0$ hay un cerrado $A_\eta\subset E$ con $m(E\setminus A_\eta)\le\eta$ y $f_k\to f$ uniformemente en $A_\eta$.` },
  { nombre: 'Conjuntos nulos (Cap. 1)', busca: ['medida exterior $0$ es medible'], en: ['pp:ex-2021-p1a'],
    md: r`Todo conjunto de medida exterior $0$ es medible.` },
  { nombre: 'Dilataciones (Cap. 1)', busca: ['2^{kd}m(A_0)', 'v_d', 'Ej. 7 del Cap. 1'], en: ['ej:2', 'ej:3', 'ej:13', 'pp:i2-2021-p2', 'pp:ex-2020-p1a'],
    md: r`$m(\delta E) = \delta^dm(E)$ para $\delta>0$ (así $m(2^kA_0) = 2^{kd}m(A_0)$, y la bola de radio $r$ mide $v_dr^d$); con $\Delta = \operatorname{diag}(\delta_1,\dots,\delta_d)$, $m(\Delta E) = |\delta_1\cdots\delta_d|\,m(E)$ (Ej. 7).` },
  { nombre: 'Continuidad uniforme', busca: ['uniformemente continua', 'continuidad uniforme'], en: ['ej:8', 'ej:9'],
    md: r`Una continua en un compacto (o de soporte compacto) es uniformemente continua: un mismo $\delta$ sirve en todos los puntos.` },
  { nombre: 'Bolzano–Weierstrass', busca: ['Bolzano'], en: ['ej:4'],
    md: r`Toda sucesión acotada de números reales tiene una subsucesión convergente.` },
  { nombre: 'Criterio de la integral', busca: ['criterio de la integral'], en: ['ej:7'],
    md: r`Si $\varphi\ge0$ es decreciente, $\sum_n\varphi(n)<\infty\iff\int^\infty\varphi<\infty$; así $\sum_n\frac1{n\log n} = \infty$.` },
  { nombre: 'Chebyshev', busca: [r`\chi_{\{|h|>\varepsilon\}}`], en: ['ej:5'],
    md: r`$m(\{|h|>\varepsilon\})\le\frac1\varepsilon\int|h|$, porque $\varepsilon\chi_{\{|h|>\varepsilon\}}\le|h|$.` }
];

export function grupo(id) {
  return GRUPOS.find(g => g.id === id) || null;
}

/** El grupo al que pertenece un ejercicio ('ej:8', 'pp:…'), o null. */
export function grupoDe(ref) {
  return GRUPOS.find(g => g.items.indexOf(ref) !== -1) || null;
}

export function herramienta(id) {
  return HERRAMIENTAS.find(h => h.id === id) || null;
}
