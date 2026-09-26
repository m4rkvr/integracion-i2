# I2 · Integración

Página de estudio para la **Interrogación 2** de Teoría de Integración
(MAT 2534): el **Capítulo 2 de Stein–Shakarchi** en español y el **temario
con los 15 ejercicios** de práctica. Hermana de `../casino-medida/`: misma
arquitectura, otra piel (póster retro-espacial en naranja) y solo dos
secciones.

```
./start.command              # sirve en localhost y abre el navegador (Duna: /duna/)
./pruebas/probar.command     # las seis suites, en JavaScriptCore
bash build.sh                # deja en dist/ exactamente lo que se publica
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
| Ejercicios | `#/ejercicios` | Temario (I)–(V) y los 15 enunciados |
| Un ejercicio / tema | `#/ejercicios/7`, `#/ejercicios/III` | Baja a él |

## Cómo está hecho

- **Sin build, sin dependencias, sin backend.** HTML + CSS + módulos ES.
  MathJax y las tres fuentes (Righteous, Space Grotesk, Space Mono, OFL)
  van dentro de `vendor/`: nada se pide a un CDN.
- **Nada se guarda.** Ni cuentas, ni `localStorage`, ni cookies. Lo único que
  sobrevive a una recarga es el hash. `probar_modulos.py` lo vigila.
- **El contenido son datos.** `content/materia/s1…s4.js` (la materia en
  bloques `p`, `def`, `thm`, `ejemplo`, `nota`, `tabla`…), `content/ejercicios.js`
  y `content/temario.js`. Se escribe en markdown mínimo con `$…$`/`$$…$$`;
  `[[teo-1.13|texto]]` enlaza a un resultado y `[[ej:7|texto]]` a un ejercicio.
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
No hay soluciones.

## Pruebas

`./pruebas/probar.command` corre tres suites (no hay `node` en este Mac: el
motor es JavaScriptCore vía `osascript`):

- **probar_modulos.py** — estática: nada guarda estado, todo import existe,
  no hay `${` en los textos, toda clase que pinta el JS tiene CSS, todo lo
  enlazado desde `index.html` y el CSS existe.
- **probar_contenido.py** — los 31 resultados numerados del capítulo están
  (lista sacada del PDF); todo `[[id]]` y todo `usa` resuelve; los 15
  ejercicios están, una vez, en el tema que dice el temario; `$` y llaves
  cerradas; y **todo comando de TeX está en una lista revisada** — uno nuevo
  hace fallar la prueba hasta que alguien lo mire (así se cazan `\infy`).
- **probar_vistas.py** — arranca `js/app.js` entero contra un DOM de mentira
  y recorre **todas** las rutas (95 pantallas): nada revienta, no aparece
  `undefined`/`NaN`, no hay titulares vacíos y **todo enlace interno lleva a
  algo que existe**.

Las tres se han saboteado a propósito una vez para comprobar que fallan.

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

**Pruebas de Duna**: `probar_duna_vistas.py` (arranca la app y recorre las
95 rutas con sus transiciones), `probar_duna_escena.py` (lo que se DIBUJA:
granos repartidos, planeta con bandas y sin costura, la tormenta tapa todo
solo en el pico, el mapa sin solapes ni etiquetas sobre la ruta a 390–1920
px) y `probar_duna_sonido.py` (el grafo de audio con un AudioContext falso).
Las tres se sabotearon a propósito y fallan cuando deben.
