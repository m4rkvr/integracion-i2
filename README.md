# I2 · Integración

Página de estudio para la **Interrogación 2** de Teoría de Integración
(MAT 2534): el **Capítulo 2 de Stein–Shakarchi** en español, el **temario
con los 15 ejercicios** de práctica, cada uno **desarrollado por partes**,
los **12 problemas de pruebas pasadas** (I2 y examen de 2020 y 2021) que
caen en esta I2, resueltos, y una sección de **memoria** que agrupa los 27
ejercicios por jugada, con formularios y una tarjeta de «gol» por ejercicio.
Hermana de `../casino-medida/`: misma arquitectura, otra piel (póster
retro-espacial en naranja).

```
./start.command              # sirve en localhost y abre el navegador (Duna: /duna/)
./pruebas/probar.command     # las seis suites, en JavaScriptCore
bash build.sh                # deja en dist/ exactamente lo que se publica
python3 imprimir/desarrollos.py   # el PDF para imprimir (no se publica)
python3 imprimir/memoria.py       # el PDF de la memoria: formulario y compactos (no se publica)
python3 imprimir/formulario.py    # el formulario: los resultados por número, y para anotar (no se publica)
```

Hay **dos versiones** del mismo contenido, con los mismos hashes (el enlace
«Duna ✦» / «Clásica» de cada barra lleva al mismo sitio en la otra):

- **la clásica** (`/`): póster naranja, barra lateral y columna de lectura;
- **Duna** (`/duna/`): la misma materia como una travesía por el desierto,
  con arena animada, transiciones y sonido ambiente. Ver más abajo.

Hace falta servirla por HTTP: con `file://` los módulos ES fallan por CORS.

## Qué hay

| Pantalla | Hash | |
|---|---|---|
| Portada | `#/` | La tapa: dos puertas |
| Materia | `#/materia` | Índice: 4 secciones, 13 partes, 31 resultados numerados |
| Una parte | `#/materia/1-5` | El lector; `#/materia/1-5/teo-1.13` baja a un resultado |
| Un resultado | `#/ref/teo-1.13` | Redirige a su parte, esté donde esté |
| Ejercicios | `#/ejercicios` | Temario (I)–(V), los 15 enunciados y sus desarrollos |
| Un ejercicio / tema | `#/ejercicios/7`, `#/ejercicios/III` | Baja a él |
| Pasadas | `#/pasadas` | Qué entra de cada prueba (en puntos) y sus problemas, resueltos |
| Una prueba / un problema | `#/pasadas/ex-2020`, `#/pasadas/i2-2021-p1a` | Baja a ella o a él |
| Memoria | `#/memoria` | Método, los 6 grupos, el mapa de relaciones, parentescos, hoja de fórmulas |
| Un grupo | `#/memoria/B`, `#/memoria/B/pp-ex-2020-p5` | Lo que hay que tener del grupo y el gol de cada ejercicio; el ancla baja a una tarjeta |
| Anki | `#/anki`, `#/anki/propuestos`, `#/anki/pasadas` | Un enunciado por tarjeta: ¿de dónde es? Se da vuelta y se responde |

Pasadas, Memoria y Anki existen solo en la clásica: en ellas el enlace
«Duna ✦» lleva a los campamentos de Duna.

## Cómo está hecho

- **Sin build, sin dependencias, sin backend.** HTML + CSS + módulos ES.
  MathJax y las tres fuentes (Righteous, Space Grotesk, Space Mono, OFL)
  van dentro de `vendor/`: nada se pide a un CDN.
- **Nada se guarda.** Ni cuentas, ni `localStorage`, ni cookies. Lo único que
  sobrevive a una recarga es el hash. `probar_modulos.py` lo vigila.
- **El contenido son datos.** `content/materia/s1…s4.js` (la materia en
  bloques `p`, `def`, `thm`, `ejemplo`, `nota`, `tabla`…), `content/ejercicios.js`,
  `content/desarrollos.js`, `content/temario.js`, `content/pasadas.js`,
  `content/memoria.js` y `content/compactos.js`. Se escribe en markdown mínimo con `$…$`/`$$…$$`;
  `[[teo-1.13|texto]]` enlaza a un resultado, `[[ej:7|texto]]` a un ejercicio
  y `[[pp:i2-2020-p1|texto]]` a un problema de una prueba pasada (este último
  solo en el contenido que pinta la clásica).
- `js/router.js` y `js/math.js` son **copias** de los de casino-medida (este
  es otro repo). `math.js` trae dos cambios, documentados en su cabecera.

### Lo que es del libro y lo que no

La materia no es una traducción literal: es **lo importante del capítulo
según el temario y los ejercicios**. Todos los resultados numerados están con
su enunciado completo y su número del libro, casi todos con la demostración
(plegable). Lo que **no** es del libro —la idea en una frase, dónde se falla,
las notas de método, la tabla de los cuatro teoremas— va en azul con la
etiqueta **«Nota de estudio»**. Esa separación es un requisito, no un
adorno: nadie debería citar en una prueba algo nuestro creyendo que es de
Stein–Shakarchi.

Los ejercicios que el temario solo cita («Stein-Shakarchi, pp. 91, ej. 10»)
están traducidos enteros, con la indicación del libro, y conservan la cita.

### Los desarrollos

`content/desarrollos.js` desarrolla los 15 ejercicios **por partes**. Si el
enunciado trae partes, (a), (b)…, son esas; si no, la división numerada es
nuestra y la página lo dice. Cada parte lleva:

- la **pregunta** de esa parte (qué hay que probar);
- **«Lo que se usa»**: el mini resumen de los teoremas y hechos que
  intervienen, en una o dos líneas cada uno, con chip a la materia cuando
  el resultado está en ella;
- el **desarrollo** paso a paso, y a veces una nota (otra vía, dónde se
  falla).

Cada ejercicio abre con la **estrategia** en una frase y algunos cierran con
«para llevarse». Nada de esto es del libro ni del profesor, así que va
entero en azul y con la advertencia a la vista. Lo pinta
`js/views/desarrollo.js` (compartido por las dos versiones, como
`bloques.js`) como un `<details>` **plegado** al pie de cada ficha: primero
se intenta, después se mira. En Duna, al abrirlo la tarjeta ocupa toda la
fila.

### Las pruebas pasadas

`content/pasadas.js` trae, de la I2 y del examen de los primeros semestres de
2020 y 2021 (las pautas están en `../integracion-i3/contenidos_tipo_prueba/`,
fuera de git), **solo los problemas cuyo contenido evalúa esta I2**: 12 de
los 4 PDF. Lo demás va en `FUERA` con su motivo (Cap. 3 → I3; Cap. 6 →
medidas abstractas) y se lista al pie de cada prueba. Los puntos cuadran: lo
que entra más lo que no suma los 60 de cada pauta, y la prueba de contenido
lo exige.

Los **enunciados** son los de las pruebas; los **desarrollos** (`des`, con la
forma de `desarrollos.js`) son nuestros, no la pauta, y se pintan igual que
los del temario: plegados y en azul. Tres problemas son el mismo enunciado
que un ejercicio del temario (`gemelo`: el 8, el 11 y el 12). En un «cierto o
falso» el veredicto **no** sale en la cabecera de la ficha —sería la
respuesta—: abre el desarrollo plegado («**Cierto.**», «**Falso.**»), y la
prueba de contenido comprueba que coincide con `veredicto`.

### La memoria

`content/memoria.js` junta los 27 ejercicios (15 del temario y 12 pasados)
en **6 grupos, uno por jugada**: A Capas, B Dominar, C Sin techo, D Modos,
E Densidad y F Fubini. Cada ejercicio está en un solo grupo; los parecidos
entre grupos van en `PARENTESCOS` (gemelos: mismo enunciado; primos: misma
jugada). Cada grupo trae, en este orden, lo que hay que memorizar: mantra,
cómo reconocerlo en un enunciado, una imagen, el esqueleto de la solución,
el **formulario** (lo que conviene tener anotado, con «cuándo» se usa cada
fórmula), cómo se encadenan esas fórmulas, trampas y parentesco. Después,
cada ejercicio por separado en una **tarjeta de gol** (`GOLES`): qué tener,
la jugada, la línea que lo resuelve y el «ojo».

La página de la memoria (`js/views/memoria.js`) suma el método de estudio,
el **mapa de relaciones** (ejercicio × herramienta: los grupos se ven como
bloques de puntos) y la hoja de fórmulas completa. «**Tapar**» deja en cada
tarjeta solo el título, para recitar antes de mirar; es una clase en el DOM
y no se guarda nada, así que la promesa del sitio sigue en pie.

Las fórmulas de display del formulario y de los goles van partidas en líneas
(`\begin{gathered}…\end{gathered}`) y en el móvil se achican un poco: así
caben en 390 px sin deslizar. En 320 px algunas todavía se deslizan dentro
de su caja, nunca la página.

Las tarjetas y los problemas se enlazan con todo lo demás: cada ficha de
Ejercicios lleva un pie «Repaso» hacia su tarjeta de gol (y hacia la prueba
en que salió, si es gemelo), y cada parte de la materia lista también los
problemas pasados que la usan.

### El Anki

`js/views/anki.js` baraja los 27 enunciados como tarjetas: al frente, solo
el enunciado; al dorso, **de dónde es** —«Propuestos del profesor · P12»,
«I2 2020 · P1», «Examen 2021 · P1 (a)»—, con su título, su gemelo si lo
tiene y los enlaces a su desarrollo y a su gol. Tres mazos, con ruta propia:
todos, los propuestos del temario y los de pruebas pasadas.

Como en Anki: «La sabía» saca la tarjeta del mazo y «Otra vez» la devuelve
tres cartas más atrás; al final, cuántas salieron a la primera y un botón
para repasar solo las que costaron. Teclas: espacio da vuelta, ← otra vez,
→ la sabía. **Sin memoria**: la ronda vive en el módulo mientras la pestaña
está abierta (se puede ir a un desarrollo y volver sin perderla) y no se
guarda nada; al recargar, el mazo se baraja desde cero.

Si el gemelo dice lo mismo palabra por palabra (Ej 12 e I2 2021 · P3), el
dorso avisa que valen las dos respuestas; si es otra redacción del mismo
problema (Ej 8 e I2 2020 · P1; Ej 11 e I2 2020 · P2), lo nombra. La prueba de
vistas pinta las 27 tarjetas y exige que ningún frente delate la respuesta
(ni pruebas, ni años, ni «propuesto», ni «P3»).

### El desarrollo compacto

`content/compactos.js` trae, para cada uno de los 27 ejercicios, el
desarrollo **como se escribe en la prueba**: riguroso pero corto, cada paso
con su justificación y nada más (el más largo ronda los 1060 caracteres de
fuente; la prueba de contenido corta en 1200). Lo pinta `js/views/compacto.js`
en una caja chica que imita la hoja: papel crema cuadriculado, tinta, el
filete azul de las notas de estudio y el «∎» al pie, que pone el CSS. Va
**plegada** en las fichas de Ejercicios y Pasadas (primero se intenta) y **a
la vista** al final de cada tarjeta de gol, donde «Tapar» también la
esconde. En un «cierto o falso» abre con el veredicto, como el desarrollo
largo. Las fórmulas que no cabían en 390 px van partidas en líneas.

### El PDF para imprimir

`python3 imprimir/desarrollos.py` lee el mismo `content/` con el motor de
las pruebas, lo pasa a LaTeX y lo compila con `tectonic`
(`brew install tectonic`). Deja `I2_desarrollos.pdf` (tamaño carta, ~32
páginas: portada con índice, un tema por página nueva) en la raíz, **fuera
de git** (`*.pdf` en `.gitignore`) y **fuera del sitio** (`build.sh` no lo
copia). Con `--tex` deja también el `.tex` para revisarlo. Si se corrige un
desarrollo, se vuelve a generar.

Un detalle del motor que el PDF sí nota: `osascript` lee el bundle como
Mac Roman, así que los acentos llegan rotos («Teor√≠a»). Las pruebas solo
comparan ASCII y no les afecta; el generador lo deshace al leer.

### El PDF de la memoria

`python3 imprimir/memoria.py` deja `I2_memoria.pdf` (18 páginas, también
fuera de git y del sitio). Reusa de `desarrollos.py` el conversor, el
preámbulo y la compilación, y de `formulario.py` el formulario entero.
Trae dos partes:

- **El formulario abreviado** —el mismo de `I2_formulario.pdf`, con su
  leyenda—, solo que en «Úsalo en» cada ejercicio es un enlace a su
  desarrollo, más abajo en el mismo PDF.
- **Los 27 desarrollos compactos**, en orden: Ej 1…15 y después las pruebas
  pasadas, como los cita «Úsalo en». De cada uno, solo el nombre, el
  enunciado y el compacto, en una hoja cuadriculada con «∎». Cada ejercicio
  se arma en una caja y, si cabe en una página, va entero; si no, el
  enunciado sigue pegado a su encabezado y solo la hoja puede pasar a la
  página siguiente.

La hoja de fórmulas por grupo sigue en la web (`#/memoria`). `CITAS`
(`memoria.js`) ya no se imprime aparte, pero alimenta «Úsalo en», y la
prueba de contenido lo sigue cruzando con el texto de los compactos en las
dos direcciones (`busca`): ninguna cita queda sin explicar.

### El formulario

`python3 imprimir/formulario.py` deja `I2_formulario.pdf` (7 páginas, fuera
de git y del sitio), con los datos de `content/formulario.js`: los 31
resultados numerados del capítulo, en el orden del libro, más las dos
observaciones que más se usan (integral nula; invariancias (4)–(5)).

Va **abreviado**, para ahorrar tinta al copiarlo: «$\int$ lin., ad., mon.»,
«$f_n$ med.», «c.t.p.», y símbolos en vez de palabras (∃, ∀, ⇒, ⇔,
$\in L^1$, $C_c$, $\mathcal R[a,b]$…), sin perder ninguna hipótesis. Los
rótulos también: «Teo. 1.13 (TCD)», «Prop. 1.12 (colas y cont. abs.)».

- **El formulario**, en dos columnas y por sección (§1–§4), con la leyenda
  de abreviaturas arriba (`ABREVIATURAS`, que define también lin., ad. y
  mon. con su fórmula). Cada resultado lleva su rótulo, el enunciado y
  «Úsalo en»: los ejercicios del temario y de las pruebas pasadas que lo
  usan. Eso se calcula de los datos (`usa` de cada ejercicio, herramientas
  de cada desarrollo, `CITAS` de los compactos), no se escribe a mano.
- **Para anotar**: los mismos rótulos con renglones a 9 mm, tantos como pide
  cada enunciado escrito a mano (unos 45 símbolos por renglón), para
  escribirlos de memoria antes de hacer los ejercicios. Los resultados sin
  nombre llevan en gris una `pista` («Lema 1.2 — $\int f$ bien def., $f$
  acot.»): es ayuda de estudio, no del libro.

La prueba de contenido exige que estén todos los numerados, una vez cada
uno y en orden, y que la pista esté justo donde falta el nombre. Y vigila
la abreviatura: toda «palabra.» de un enunciado, pista o rótulo está en la
leyenda (por eso los enunciados no llevan punto final), toda la leyenda se
usa, y no queda escrita entera ninguna palabra que tenga abreviatura o
símbolo («medible», «entonces», «existe», «cuando»…).

## Pruebas

`./pruebas/probar.command` corre seis suites (no hay `node` en este Mac: el
motor es JavaScriptCore vía `osascript`). Estas tres son de la clásica; las
de Duna, más abajo:

- **probar_modulos.py** — estática: nada guarda estado, todo import existe,
  no hay `${` en los textos ni `\` en una cadena entre comillas (fuera de
  `String.raw` JavaScript se come la barra: `'$L^1(\R^d)$'` pintaba R^d),
  toda clase que pinta el JS tiene CSS, todo lo enlazado desde `index.html`
  y el CSS existe.
- **probar_contenido.py** — los 31 resultados numerados del capítulo están
  (lista sacada del PDF); todo `[[id]]` y todo `usa` resuelve; los 15
  ejercicios están, una vez, en el tema que dice el temario; **cada uno
  tiene su desarrollo completo** (estrategia, y en cada parte pregunta,
  «lo que se usa» con referencias que existen, y pasos); `$` y llaves
  cerradas; y **todo comando de TeX está en una lista revisada** — uno nuevo
  hace fallar la prueba hasta que alguien lo mire (así se cazan `\infy`).
  Y de pasadas y memoria: cada problema pasado con su desarrollo completo, el
  id que cuadra con su prueba y número, los **puntos de cada prueba suman la
  pauta**, el veredicto coincide con su desarrollo, cada ejercicio está en
  **un** grupo con su tarjeta de gol, toda herramienta del mapa existe y se
  usa, y los gemelos de los parentescos son exactamente los `gemelo`. Cada
  ejercicio tiene su desarrollo compacto, corto de verdad y, si es un
  «cierto o falso», con el veredicto correcto.
- **probar_vistas.py** — arranca `js/app.js` entero contra un DOM de mentira
  y recorre **todas** las rutas (149 pantallas): nada revienta, no aparece
  `undefined`/`NaN`, no hay titulares vacíos, **todo enlace interno lleva a
  algo que existe** (en la memoria, hasta el ancla de cada tarjeta), cada
  ejercicio y cada problema pasado pinta su desarrollo, cada grupo pinta una
  tarjeta por ejercicio y cada ficha del temario enlaza a la suya; y hay una
  caja de desarrollo compacto por ficha y por tarjeta.

Las tres se han saboteado a propósito para comprobar que fallan; las
comprobaciones de pasadas y memoria, con diez sabotajes (puntos, veredicto,
grupos, gemelos, una errata de TeX, enlaces y anclas rotos).

`pruebas/motor.py` ordena los módulos solo, siguiendo los imports desde
`js/app.js`: no hay una lista a mano que actualizar.

Publicar: ver `DESPLIEGUE.md`.


---

## La versión Duna (`/duna/`)

La misma materia y los mismos ejercicios —lee `content/` tal cual, y pinta
cada bloque con `js/views/bloques.js`, el mismo HTML que la clásica— en un
desierto vivo:

| Pantalla | Hash | |
|---|---|---|
| Portada | `#/` | El planeta de arena y «INTEGRAL» formándose con granos; **Entrar ♪** arranca el sonido |
| La travesía | `#/materia` | El mapa: 13 hitos sobre una ruta de caravana y los 5 campamentos (temas) junto a las etapas que piden sus ejercicios |
| Una etapa | `#/materia/1-5` | Riel con scroll-spy · bloques que emergen · demostraciones paso a paso · columna de contexto · enunciados flotantes |
| Los campamentos | `#/ejercicios[/II]` | Pestañas por tema; los chips de materia abren el teorema en un cajón lateral |

**El mundo** (`duna/js/escena/`): un `<canvas>` de fondo con cielo, lunas,
planeta (textura de bandas generada una vez, proyección precalculada), cuatro
franjas de dunas con sombra en la cara de avalancha y 1200 granos. Cada
pantalla pide un modo y la escena **interpola** hacia él: la cámara se mueve
sobre el mismo desierto. Reglas de `casino-medida/js/viz/lienzo.js`: primer
fotograma síncrono, vectores de longitud fija, nada de `performance.now()`.

**Un solo viento** (`duna/js/viento.js`): la arena que se ve y el viento que
se oye leen la misma `intensidad(t)`. La ráfaga que suena es la que se ve.

**Transiciones** (`duna/js/transiciones.js`): tormenta de polvo entre
secciones (con gusano al entrar), viaje entre etapas y metamorfosis
mapa→etapa con la API de View Transitions (sin ella, tormenta ligera),
fundido con movimiento reducido. Dos invariantes que prueban las suites:
la vista nueva se pinta **una sola vez** y al terminar **nada atrapa clics**.
Un vigía con `setTimeout` remata cualquier transición atascada.

**Sonido** (`duna/js/sonido/`), todo sintetizado: viento, dron grave en Re con
formantes, arena, golpeadores lejanos cada 1–2 min, gusano al entrar; la
interfaz toca en **Re frigio dominante**. Tres buses, reverb con impulso
sintético, limitador, límite de voces. Nada suena antes del primer gesto.
Niveles medidos con `OfflineAudioContext` (ver `duna/js/sonido/medir.js`).

**Calma** (botón del HUD) y `prefers-reduced-motion`: escena estática,
fundidos cortos, sin temblores.

**Depurar y fotografiar**: con `?depurar` en la URL se expone
`window.__duna` (`avanzar(ms)`, `tormenta(p, dir)`, `estado()`,
`medirSonido(seg)`). `pruebas/captura.swift` saca capturas reales con WebKit:

```
swiftc -O pruebas/captura.swift -o pruebas/captura
pruebas/captura "http://127.0.0.1:8790/duna/?depurar#/materia" mapa.png 1440 900 3 0 \
  "document.documentElement.classList.add('calma'); __duna.avanzar(2500); return 1;" anim
```

En una ventana fuera de pantalla WebKit no avanza transiciones ni animaciones
CSS (y frena requestAnimationFrame): por eso la clase `calma` para ver los
estados finales, y `__duna.avanzar` para mover la escena.

Para capturar (en cualquiera de las dos versiones), sirve con el servidor de
`./start.command`, que manda `no-store`. Con `python3 -m http.server` la
captura reutiliza módulos ES de su caché entre ejecuciones y pinta un
`content/` viejo aunque el archivo ya esté corregido: un arreglo de la
materia pareció no funcionar por eso. Para revisar el móvil basta medir el
ancho de la página; si sale mayor que el de la pantalla, algo desborda (con
la columna automática de una rejilla, una sola fórmula ancha basta):

```
pruebas/captura "http://127.0.0.1:8790/#/ejercicios/1" x.png 390 900 6 0 \
  "document.querySelectorAll('details.des').forEach(d => d.open = true);
   await new Promise(r => setTimeout(r, 1500));
   return document.documentElement.scrollWidth;"
```

**Pruebas de Duna**: `probar_duna_vistas.py` (arranca la app y recorre las
95 rutas con sus transiciones), `probar_duna_escena.py` (lo que se DIBUJA:
granos repartidos, planeta con bandas y sin costura, la tormenta tapa todo
solo en el pico, el mapa sin solapes ni etiquetas sobre la ruta a 390–1920
px) y `probar_duna_sonido.py` (el grafo de audio con un AudioContext falso).
Las tres se sabotearon a propósito y fallan cuando deben.


## Pendiente

- **Repaso espaciado de verdad.** La memoria ya tiene tarjetas de gol con
  «Tapar», y el Anki repite en la misma ronda las que costaron, los dos sin
  guardar nada. Lo que falta es que el repaso **recuerde** entre visitas qué
  tarjetas costaron, y eso choca con la promesa de que **nada se guarda**
  (`probar_modulos.py` falla con `localStorage`): o se relaja esa regla, o el
  repaso dura lo que dure la pestaña abierta.
- **Las pasadas en el PDF.** `imprimir/memoria.py` imprime el formulario y
  los compactos; los desarrollos largos de las pruebas pasadas todavía solo
  están en la web.
