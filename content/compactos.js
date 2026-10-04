/* ============================================================
   content/compactos.js — cada ejercicio, como se escribe en la prueba

   El desarrollo ULTRA COMPACTO de los 27 ejercicios (los 15 del temario y
   los 12 de pruebas pasadas): lo que cabe en la hoja, riguroso pero corto.
   Cada paso lleva su justificación —qué teorema y por qué se cumplen sus
   hipótesis— y nada más; las explicaciones largas viven en
   desarrollos.js y pasadas.js, y la memoria en memoria.js.

   Se pinta en una caja chica que imita la hoja de la prueba
   (js/views/compacto.js): plegada en Ejercicios y Pasadas, a la vista en
   las tarjetas de gol. El «∎» lo pone el CSS. Como todo lo que no es del
   libro ni del profesor, es una nota de estudio.

   Clave: la referencia del ejercicio, como en memoria.js ('ej:8',
   'pp:i2-2020-p1'). En un «cierto o falso» abre con el veredicto.
   ============================================================ */

const r = String.raw;

export const COMPACTOS = {

  /* ============================================================ temario */

  'ej:1': r`Sea $|f|\le M$ en $I = [a,b]$ y $J = \inf\{\int_Ig : g\ge f,\ g\in C(I)\}$.

**($\le$)** Si $g\in C(I)$ y $g\ge f$, en cada subintervalo $\sup f\le\sup g$, así que $U(f,P)\le U(g,P)$ para toda partición $P$ y $\overline{\int_I}f\le\overline{\int_I}g = \int_Ig$ ($g$ continua es Riemann integrable; Teo. 1.5). Tomando ínfimo en $g$: $\overline{\int_I}f\le J$.

**($\ge$)** Dado $\varepsilon>0$, sea $P = \{x_0<\dots<x_n\}$ con $U(f,P)<\overline{\int_I}f + \frac\varepsilon2$ y $M_i = \sup_{[x_{i-1},x_i]}f$. Sea $\psi = M_i$ en $(x_{i-1},x_i)$, $\psi(x_i) = c_i := \max(M_i,M_{i+1})$, $\psi(a) = M_1$, $\psi(b) = M_n$: $\psi\ge f$ e $\int_I\psi = U(f,P)$. Con $0<\delta<\frac12\min_i(x_i - x_{i-1})$, sea $g = \psi$ fuera de $\bigcup_{i<n}(x_i - \delta,x_i + \delta)$, lineal de $M_i$ a $c_i$ en $[x_i - \delta,x_i]$ y de $c_i$ a $M_{i+1}$ en $[x_i,x_i + \delta]$. Entonces $g$ es continua, $g\ge\psi\ge f$ y $\int_I(g - \psi)\le4M(n - 1)\delta<\frac\varepsilon2$ si $\delta$ es chico. Luego $J\le\int_Ig<\overline{\int_I}f + \varepsilon$ para todo $\varepsilon$.`,

  'ej:2': r`Sea $f\ge0$ medible y finita c.t.p. Los $F_k = f^{-1}\big((2^k,2^{k+1}]\big)$ son medibles, disjuntos y $\bigcup_kF_k = \{0<f<\infty\}$, que difiere de $\{f>0\}$ en un nulo. C.t.p.
$$\sum_k2^k\chi_{F_k}\le f\le2\sum_k2^k\chi_{F_k},$$
y por el Cor. 1.10, $\sum_k2^km(F_k)\le\int f\le2\sum_k2^km(F_k)$: $f\in L^1\iff\sum_k2^km(F_k)<\infty$. Como $E_{2^k} = \bigcup_{j\ge k}F_j$ salvo un nulo, intercambiando sumas de términos $\ge0$,
$$\begin{gathered}\sum_k2^km(E_{2^k}) = \sum_jm(F_j)\sum_{k\le j}2^k\\ = \sum_j2^{j+1}m(F_j),\end{gathered}$$
y las dos series son finitas a la vez.

**Potencias.** Si $a>0$: $\{f>2^k\}$ es $\{|x|<2^{-k/a}\}$ para $k\ge0$ y $\{|x|\le1\}$ para $k<0$, y la serie es $v_d + v_d\sum_{k\ge0}(2^{1 - d/a})^k$, finita $\iff a<d$ (si $a\le0$, $f\le\chi_{\{|x|\le1\}}$ es integrable). Si $b>0$: $\{g>2^k\} = \varnothing$ para $k\ge0$ y $\{1<|x|<2^{-k/b}\}$ para $k<0$, de medida $v_d(2^{-kd/b} - 1)$; con $j = -k$ la serie es $v_d\sum_{j\ge1}\big((2^{d/b - 1})^j - 2^{-j}\big)$, finita $\iff b>d$ (si $b\le0$, $g\ge1$ en un conjunto de medida infinita).`,

  'ej:3': r`$f$ es continua y $>0$ en $\R^d\setminus\{0\}$, luego medible. Sean $A_k = \{2^k<|x|\le2^{k+1}\}$, $k\in\Z$: disjuntos, cubren $\R^d\setminus\{0\}$ y $m(A_k) = 2^{kd}m(A_0)$ con $0<m(A_0)<\infty$ (dilatación). Escribiendo $|x| = 2^k\theta$ con $1<\theta\le2$, hay constantes $0<c\le C$ que solo dependen de $p,q$ tales que en $A_k$:
- si $k<0$, $1<1+|x|\le2$ y $c\,2^{-kp}\le f\le C\,2^{-kp}$;
- si $k\ge0$, $2^k<1+|x|\le2^{k+2}$ y $c\,2^{-k(p+q)}\le f\le C\,2^{-k(p+q)}$.

Por el Cor. 1.10, $\int f = \sum_k\int_{A_k}f$, y por las cotas
$$\begin{gathered}\int f<\infty\ \iff\ \sum_{k<0}2^{k(d-p)}<\infty\\ \text{y}\ \sum_{k\ge0}2^{k(d-p-q)}<\infty\\ \iff\ p<d\ \text{y}\ p+q>d.\end{gathered}$$`,

  'ej:4': r`**(a)** $f_n(0) = f_n(1) = 0$ y, si $0<x<1$, $f_n(x) = x\,n^2(1-x)^n\to0$ porque $n^2r^n\to0$ para $0\le r<1$: $f\equiv0$. Por el Teo. 1.5 y $u = 1 - x$:
$$\begin{gathered}\int_0^1f_n = n^2\Big(\frac1{n+1} - \frac1{n+2}\Big)\\ = \frac{n^2}{(n+1)(n+2)}\to1\neq0 = \int_0^1f.\end{gathered}$$
No se puede intercambiar el límite con la integral.

**(b)** Sea $h_n = e^{-x}\cos^n(x + r_n)$, $I_n = \int_0^\infty h_n$, y $s_n\in[0,2\pi)$ con $r_n - s_n\in2\pi\Z$ ($h_n$ no cambia). Dada una subsucesión, por Bolzano–Weierstrass hay otra con $s_{n_k}\to s$. Fuera del conjunto numerable (nulo) $\{x\ge0 : x + s\in\pi\Z\}$ se tiene $|\cos(x + s)|<1$, y para $k$ grande $|\cos(x + s_{n_k})|\le\rho_x := \frac{1 + |\cos(x + s)|}2<1$, así que $|h_{n_k}(x)|\le e^{-x}\rho_x^{\,n_k}\to0$. Como $|h_{n_k}|\le e^{-x}\in L^1([0,\infty))$, el TCD da $I_{n_k}\to0$. Toda subsucesión de $(I_n)$ tiene otra que tiende a $0$: $I_n\to0$.`,

  'ej:5': r`Como $\varepsilon\chi_{\{|h|>\varepsilon\}}\le|h|$, por monotonía $m(\{|h|>\varepsilon\})\le\frac1\varepsilon\int|h|$. Con $h = f_k - f$:
$$m(\{|f_k - f|>\varepsilon\})\le\frac{\norm{f_k - f}_{L^1}}\varepsilon\to0,$$
es decir, $f_k\to f$ en medida.

El recíproco es **falso**: $f_k = k\chi_{(0,1/k)}$ cumple $m(\{|f_k|>\varepsilon\})\le\frac1k\to0$, pero $\norm{f_k}_{L^1} = 1$ para todo $k$. Y no converge en $L^1$ a ninguna $g$: lo haría también en medida, y como $\{|g|>2\varepsilon\}\subset\{|f_k - g|>\varepsilon\}\cup\{|f_k|>\varepsilon\}$, sería $g = 0$ c.t.p., contradicción.`,

  'ej:6': r`$f$ es medible (límite c.t.p. de medibles) y $g\ge0$ c.t.p. (una subsucesión de las $g_n\ge0$ converge a $g$ c.t.p.; Cor. 2.3). Por Fatou, $\int|f|\le\liminf\int|f_n|\le\liminf\int g_n = \int g<\infty$, pues $|\int g_n - \int g|\le\norm{g_n - g}\to0$. Sea $G = g + |f|\in L^1$ y $\varphi_n = \min(|f_n - f|,G)$. Si $|f_n - f|>G$,
$$\begin{gathered}|f_n - f| - G\le|f_n| + |f| - g - |f|\\ = |f_n| - g\le g_n - g,\end{gathered}$$
así que $|f_n - f|\le\varphi_n + |g_n - g|$ c.t.p. Como $0\le\varphi_n\le G\in L^1$ y $\varphi_n\to0$ c.t.p., el TCD da $\int\varphi_n\to0$, y $\norm{f_n - f}\le\int\varphi_n + \norm{g_n - g}\to0$.`,

  'ej:7': r`Sea $n\ge2$. Si $x>0$, $f_n(x) = 0$ para $n>1/x$, y $f_n(0) = 0$: $f_n\to0$ en todo punto. Además $\int_{[0,1]}f_n = \frac n{\log n}\cdot\frac1n = \frac1{\log n}\to0$.

Si hubiera $g\in L^1([0,1])$ con $f_n\le g$ c.t.p. para todo $n$, fuera de una unión numerable de nulos sería $F := \sup_nf_n\le g$, e $\int F<\infty$. Pero en los intervalos disjuntos $\big[\frac1{n+1},\frac1n\big)$ vale $F\ge f_n = \frac n{\log n}$, y por el Cor. 1.10
$$\begin{gathered}\int_{[0,1]}F\ge\sum_{n\ge2}\frac n{\log n}\cdot\frac1{n(n+1)}\\ \ge\frac12\sum_{n\ge2}\frac1{n\log n} = \infty\end{gathered}$$
(criterio de la integral: $\int_2^N\frac{dt}{t\log t} = \log\log N - \log\log2\to\infty$). Contradicción.`,

  'ej:8': r`Sea $\varepsilon>0$ y $g$ continua, nula fuera de $B_R$, con $\norm{f - g}<\varepsilon$ (Teo. 2.4). Por (5), $\norm{f(\delta\,\cdot) - g(\delta\,\cdot)} = \delta^{-d}\norm{f - g}\le2^d\varepsilon$ si $\delta\ge\frac12$. Para $\frac12\le\delta\le2$, $g(\delta x) - g(x) = 0$ si $|x|\ge2R$; y como $g$ es uniformemente continua, dado $\eta>0$ hay $\rho>0$ con $|g(\delta x) - g(x)|<\eta$ si $|x|\le2R$ y $2R|\delta - 1|<\rho$. Entonces $\norm{g(\delta\,\cdot) - g}\le\eta\,m(B_{2R})$ y
$$\norm{f(\delta\,\cdot) - f}\le2^d\varepsilon + \eta\,m(B_{2R}) + \varepsilon.$$
Luego $\limsup_{\delta\to1}\norm{f(\delta\,\cdot) - f}\le(2^d + 1)\varepsilon$ para todo $\varepsilon>0$: el límite es $0$.`,

  'ej:9': r`**(a)** Para $n\ge2$ sea $T_n(x) = n\max(0,1 - n^3|x - n|)$: continua, de altura $n$, nula fuera de $[n - n^{-3},n + n^{-3}]$ (intervalos disjuntos) y con $\int T_n = n^{-2}$. Sea $f = \frac1{1+x^2} + \sum_{n\ge2}T_n$: es $>0$, continua (en cada acotado es una suma finita) y, por el Cor. 1.10, $\int f = \pi + \sum_{n\ge2}n^{-2}<\infty$. Como $f(n)\ge n$, $\limsup_{x\to\infty}f(x) = \infty$.

**(b)** Si no, hay $\varepsilon>0$ y puntos $x_k$ con $|x_k|\to\infty$, $|f(x_k)|\ge\varepsilon$ y $|x_j - x_k|\ge2$ si $j\neq k$. Por continuidad uniforme hay $\delta\in(0,1)$ con $|f(x) - f(y)|<\frac\varepsilon2$ si $|x - y|<\delta$; luego $|f|>\frac\varepsilon2$ en $J_k = (x_k - \delta,x_k + \delta)$, que son disjuntos, e $\int|f|\ge\sum_k\int_{J_k}|f|\ge\sum_k\delta\varepsilon = \infty$. Contradicción.`,

  'ej:10': r`Para $k\ge1$ sea $\mathcal Q_k$ la familia, finita, de cubos diádicos cerrados de lado $2^{-k}$ contenidos en $[-k,k]^d$; su unión es $[-k,k]^d$. Se listan $\mathcal Q_1,\mathcal Q_2,\dots$ uno tras otro: $Q_1,Q_2,\dots$; sean $f_n = \chi_{Q_n}$ y $f = 0$. Si $Q_n\in\mathcal Q_{k(n)}$, como cada bloque es finito, $k(n)\to\infty$, y
$$\norm{f_n - f}_{L^1} = m(Q_n) = 2^{-k(n)d}\to0.$$
Dado $x\in\R^d$, para cada $k\ge|x|_\infty$ algún cubo de $\mathcal Q_k$ contiene a $x$: $f_n(x) = 1$ para infinitos $n$, así que $f_n(x)\not\to0 = f(x)$.`,

  'ej:11': r`Extendiendo $f$ por $0$, $(x,y)\mapsto f(x)$ y $(x,y)\mapsto f(y)$ son medibles (Cor. 3.7) y finitas, así que $h(x,y) = |f(x) - f(y)|$ es medible. Como $h\in L^1([0,1]^2)$, por Fubini el corte $x\mapsto h(x,y)$ es integrable en $[0,1]$ para c.t.p. $y\in[0,1]$; ese conjunto tiene medida $1$, y se elige $y_0$ en él. Como $f$ es finita,
$$\begin{gathered}\int_0^1|f(x)|\,dx\le\int_0^1|f(x) - f(y_0)|\,dx\\ + |f(y_0)|<\infty.\end{gathered}$$`,

  'ej:12': r`$f$ y $g$ son finitas c.t.p.; cambiándolas en nulos $N_1,N_2$ se suponen finitas, y $F(x,y) = f(x)g(y)$ solo cambia en $(N_1\times\R^{d_2})\cup(\R^{d_1}\times N_2)$, nulo por la Prop. 3.6. Por el Cor. 3.7, $f(x)$ y $g(y)$ son medibles en $\R^{d_1}\times\R^{d_2}$, y su producto $F$ también. Por Tonelli,
$$\begin{gathered}\int|F| = \int_{\R^{d_2}}|g(y)|\Big(\int_{\R^{d_1}}|f(x)|\,dx\Big)dy\\ = \norm f_{L^1}\norm g_{L^1}<\infty,\end{gathered}$$
así que $F\in L^1$, y por Fubini $\int F = \int_{\R^{d_2}}g(y)\big(\int_{\R^{d_1}}f\big)dy = \int f\int g$.`,

  'ej:13': r`**(a)** $L^{-1}(x,y) = (x - ay,y)$, así que $(L(E))^y = E^y + ay$. Como $L(E)$ es medible, por el Cor. 3.3 y la invariancia por traslación,
$$\begin{gathered}m(L(E)) = \int m(E^y + ay)\,dy\\ = \int m(E^y)\,dy = m(E).\end{gathered}$$

**(b)** Igual con cortes verticales para $(x,y)\mapsto(x,y + bx)$. Si $L = \begin{pmatrix}\alpha&\beta\\\gamma&\delta\end{pmatrix}$ con $\alpha\neq0$,
$$\begin{gathered}L = \begin{pmatrix}1&0\\\gamma/\alpha&1\end{pmatrix}\begin{pmatrix}\alpha&0\\0&\det L/\alpha\end{pmatrix}\\ \cdot\begin{pmatrix}1&\beta/\alpha\\0&1\end{pmatrix};\end{gathered}$$
si $\alpha = 0$, se factoriza $L' = \begin{pmatrix}1&1\\0&1\end{pmatrix}L$, cuya entrada $(1,1)$ es $\gamma\neq0$, y $L = \begin{pmatrix}1&-1\\0&1\end{pmatrix}L'$. Las cizallas preservan $m$ y la diagonal la multiplica por $|\det L|$ (Ej. 7 del Cap. 1; las reflexiones preservan $m$): $m(L(E)) = |\det L|\,m(E)$. Si $\det L = 0$, $L(E)$ cabe en una recta $M(\R\times\{0\})$ con $M$ invertible, de medida $|\det M|\cdot0 = 0$.`,

  'ej:14': r`Sea
$$\begin{gathered}A = \{(x,t,s)\in\R^d\times[0,\infty)^2 :\\ f(x)>t,\ g(x)>s\}.\end{gathered}$$
Por el Cor. 3.7, $(x,t,s)\mapsto f(x) - t$ y $(x,t,s)\mapsto g(x) - s$ son medibles (y finitas), así que $A$ es medible. Tonelli para $\chi_A\ge0$, en los dos órdenes:
- fijado $x$, el corte es $[0,f(x))\times[0,g(x))$, de medida $f(x)g(x)$ (Prop. 3.6), así que $m(A) = \int_{\R^d}fg\,dx$;
- fijado $(t,s)$, el corte es $F_t\cap G_s$: $(t,s)\mapsto m(F_t\cap G_s)$ es medible y $m(A) = \int_{[0,\infty)^2}m(F_t\cap G_s)\,dt\,ds$.

Igualando, en $[0,\infty]$:
$$\int_{\R^d}fg\,dx = \int_{[0,\infty)^2}m(F_t\cap G_s)\,dt\,ds.$$`,

  'ej:15': r`Sea $\xi\neq0$ y $\xi' = \frac\xi{2|\xi|^2}$: $\xi'\cdot\xi = \frac12$, así que $e^{2\pi i\xi'\cdot\xi} = -1$. Por la invariancia por traslación (4), aplicada a $f(x)e^{-2\pi ix\cdot\xi}\in L^1$,
$$\begin{gathered}\hat f(\xi) = \int f(x - \xi')\,e^{-2\pi i(x - \xi')\cdot\xi}\,dx\\ = -\int f(x - \xi')\,e^{-2\pi ix\cdot\xi}\,dx.\end{gathered}$$
Promediando con la definición, $\hat f(\xi) = \frac12\int[f(x) - f(x - \xi')]\,e^{-2\pi ix\cdot\xi}\,dx$, y $|\hat f(\xi)|\le\frac12\norm{f - f_{\xi'}}_{L^1}$. Si $|\xi|\to\infty$, $|\xi'| = \frac1{2|\xi|}\to0$ y la Prop. 2.5 da $\hat f(\xi)\to0$.`,

  /* ============================================================ pruebas pasadas */

  'pp:i2-2020-p1': r`Sea $\varepsilon>0$ y $g$ continua, nula fuera de $B_R$, con $\norm{f - g}<\varepsilon$ (Teo. 2.4). Por (5), $\norm{g_\delta - f_\delta} = \delta^{-d}\norm{g - f}\le2^d\varepsilon$ si $\delta\ge\frac12$, así que
$$\begin{gathered}\norm{f - f_\delta}\le\norm{f - g} + \norm{g - g_\delta}\\ + \norm{g_\delta - f_\delta}\le(1 + 2^d)\varepsilon + \norm{g - g_\delta}.\end{gathered}$$
Para $\delta\ge\frac12$ las $g_\delta$ se anulan fuera de $B_{2R}$ (si $|x|\ge2R$, $|\delta x|\ge R$), $|g_\delta|\le\max|g|$ y $g_\delta\to g$ en todo punto cuando $\delta\to1$, porque $g$ es continua. Por el TCA, $\norm{g_{\delta_n} - g}\to0$ para toda sucesión $\delta_n\to1$, es decir, $\norm{g_\delta - g}\to0$. Luego $\norm{f - f_\delta}<(2 + 2^d)\varepsilon$ para $\delta$ cerca de $1$, y como $\varepsilon$ es arbitrario, $f_\delta\to f$ en $L^1$.`,

  'pp:i2-2020-p2': r`Como $F(x,y) = |f(x) - f(y)|$ es integrable en $[0,1]^2$, por Fubini el corte $F^y$ es integrable en $[0,1]$ para c.t.p. $y\in[0,1]$; ese conjunto tiene medida $1$, así que existe $c\in[0,1]$ con $F^c\in L^1([0,1])$. Como $f$ es de valor finito, $|f(c)|<\infty$ y
$$\begin{gathered}\int_{[0,1]}|f|\le\int_{[0,1]}|f(x) - f(c)|\,dx + |f(c)|\\ = \norm{F^c}_{L^1([0,1])} + |f(c)|<\infty.\end{gathered}$$
Luego $f\in L^1([0,1])$.`,

  'pp:i2-2021-p1a': r`**Cierto.** $g(x) = e^{-x}$ es continua y $\ge0$, y $g\chi_{[0,n]}\nearrow g$. Por el TCM y el Teo. 1.5,
$$\begin{gathered}\int_{[0,\infty)}g = \lim_n\int_0^ne^{-x}\,dx\\ = \lim_n(1 - e^{-n}) = 1<\infty.\end{gathered}$$
Como $|f_n| = f_n\le g\in L^1([0,\infty))$ y $f_n\to0$ c.t.p., el TCD da $\int_{[0,\infty)}f_n\to\int0 = 0$.`,

  'pp:i2-2021-p1b': r`**Cierto.** Las $f_n$ y $f$ son integrables, luego finitas c.t.p. Sea $g_n = f_1 - f_n$: como $f_n\searrow f$, $0 = g_1\le g_n\nearrow f_1 - f$ c.t.p. Por el TCM,
$$\begin{gathered}\lim_n\int(f_1 - f_n) = \int(f_1 - f)\\ = \int f_1 - \int f.\end{gathered}$$
Como $\int(f_1 - f_n) = \int f_1 - \int f_n$ y todo es finito, se cancela $\int f_1$: $\int f_n\to\int f$.`,

  'pp:i2-2021-p1c': r`**Falso.** Sea $f_n = n\chi_{(0,1/n)}\in L^1([0,1])$. $f_n(0) = 0$ y, si $0<x\le1$, $f_n(x) = 0$ para $n\ge1/x$: $f_n\to0$ en todo punto. Pero
$$\begin{gathered}\norm{f_n}_{L^1([0,1])} = n\cdot m\big((0,1/n)\big) = 1\\ \text{para todo }n.\end{gathered}$$`,

  'pp:i2-2021-p2': r`En $\{|x|\ge2\}$, $\log|x|\ge\log2>0$: $f$ es continua y $>0$, luego medible. Sean $A_k = \{2^k\le|x|<2^{k+1}\}$, $k\ge1$: disjuntos, cubren $\R^d\setminus B_2(0)$ y $m(A_k) = 2^{kd}m(A_0)$, pues $A_k = 2^kA_0$. En $A_k$: $|x|^d\ge2^{kd}$ y, como $a>0$, $(\log|x|)^a\ge(k\log2)^a$; así $f\le(\log2)^{-a}k^{-a}2^{-kd}$. Por el Cor. 1.10,
$$\begin{gathered}\int_{|x|\ge2}f\le(\log2)^{-a}\sum_{k\ge1}k^{-a}\,2^{-kd}\,m(A_k)\\ = \frac{m(A_0)}{(\log2)^a}\sum_{k\ge1}k^{-a}<\infty,\end{gathered}$$
porque $a>1$. Luego $f$ es integrable en $\R^d\setminus B_2(0)$.`,

  'pp:i2-2021-p3': r`Por el Cor. 3.7, $F(x,y) = f(x)$ y $G(x,y) = g(y)$ son medibles en $\R^{d_1}\times\R^{d_2}$; toman valores reales, así que $H = FG$ es medible. Por Tonelli,
$$\begin{gathered}\int|H| = \int_{\R^{d_2}}|g(y)|\Big(\int_{\R^{d_1}}|f(x)|\,dx\Big)dy\\ = \norm f_{L^1}\norm g_{L^1}<\infty,\end{gathered}$$
así que $H$ es integrable, y por Fubini $\int H = \int_{\R^{d_2}}g(y)\big(\int_{\R^{d_1}}f(x)\,dx\big)dy = \int_{\R^{d_1}}f\int_{\R^{d_2}}g$.`,

  'pp:ex-2020-p1a': r`**Cierto.** Sean $A_k = \{2^k\le|x|<2^{k+1}\}$, $k\ge0$: cubren $A$, $m(A_k) = 2^{kd}m(A_0)$ y $|x|^{-d-1}\le2^{-k(d+1)}$ en $A_k$. Por el Cor. 1.10,
$$\begin{gathered}\int_A|x|^{-d-1}\,dx\le\sum_{k\ge0}2^{-k(d+1)}\,2^{kd}\,m(A_0)\\ = 2\,m(A_0)<\infty.\end{gathered}$$
Como $f_n\to0$ c.t.p. y $|f_n|\le|x|^{-d-1}\in L^1(A)$, el TCD da $\int_A|f_n - 0|\to0$.`,

  'pp:ex-2020-p1b': r`**Falso.** $f_n = n\chi_{(0,1/n)}$ es medible y $\ge0$; para cada $x>0$, $f_n(x) = 0$ si $n\ge1/x$, así que $f_n\to0$ en todo punto de $(0,\infty)$. Pero $\int_{(0,\infty)}f_n = n\cdot\frac1n = 1$ para todo $n$. (También sirve $\chi_{[n,n+1]}$.)`,

  'pp:ex-2020-p5': r`$f\ge0$ c.t.p., por ser límite de las $f_n\ge0$. Por Fatou con $f_n\chi_E\to f\chi_E$: $\int_Ef\le\liminf_n\int_Ef_n$. Por Fatou con $f_n\chi_{E^c}$: $\int_{E^c}f\le\liminf_n\int_{E^c}f_n$. Como $\int f_n\to\int f<\infty$, para $n$ grande todo es finito y $\int_Ef_n = \int f_n - \int_{E^c}f_n$, así que
$$\begin{gathered}\limsup_n\int_Ef_n = \int f - \liminf_n\int_{E^c}f_n\\ \le\int f - \int_{E^c}f = \int_Ef.\end{gathered}$$
Luego $\limsup_n\int_Ef_n\le\int_Ef\le\liminf_n\int_Ef_n$, y $\int_Ef_n\to\int_Ef$.`,

  'pp:ex-2021-p1a': r`**Falso.** Por el Lema 3.5, $m_*(E\times\mathcal N)\le m_*(E)\,m_*(\mathcal N) = 0$, con la convención de que un factor de medida exterior $0$ anula el producto aunque $m_*(\mathcal N) = \infty$. Todo conjunto de medida exterior $0$ es medible (Cap. 1), así que $E\times\mathcal N$ es medible, y nulo. Por ejemplo, $\{0\}\times\mathcal N\subset\R\times\R$.`,

  'pp:ex-2021-p1b': r`**Cierto.** Como $f_n\to f$ en $L^1$, el Cor. 2.3 da una subsucesión $f_{n_k}\to f$ c.t.p. en $[0,1]$, fija de una vez. Las $f_{n_k}$ y $f$ son integrables, luego finitas c.t.p., y $m([0,1])<\infty$. Por Egorov, para cada $\varepsilon>0$ hay un cerrado $F_\varepsilon\subset[0,1]$ con $m([0,1]\setminus F_\varepsilon)\le\frac\varepsilon2<\varepsilon$ en el que $f_{n_k}\to f$ uniformemente.`
};

export function compacto(ref) {
  return COMPACTOS[ref] || null;
}
