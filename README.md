# I2 · Integración

Página de estudio para la **Interrogación 2** de Teoría de Integración
(MAT 2534): el **Capítulo 2 de Stein–Shakarchi** en español y el **temario
con los 15 ejercicios** de práctica. Hermana de `../casino-medida/`: misma
arquitectura, otra piel (póster retro-espacial en naranja) y solo dos
secciones.

```
./start.command              # sirve en localhost y abre el navegador
./pruebas/probar.command     # las tres suites, en JavaScriptCore
bash build.sh                # deja en dist/ exactamente lo que se publica
```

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
