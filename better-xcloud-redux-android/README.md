# Better xCloud Redux — Android

App mínima (Expo / React Native) que abre `play.xbox.com` en un WebView e inyecta
tu script **antes** de que cargue la página (como `@run-at document-start`).

## Cambios v1.2 (script 1.2 / app 1.2.0)

- Opción Liquid Glass (iOS 26) en Ajustes > UI: cápsulas, avisos, panel de ajustes, botones, listas y diálogos de teclado y ratón.
- **Modo ahorro** (Ajustes > Global, bajo "Sugerir ajustes"): un botón que baja a 720p, perfil de códec más bajo, sin Clarity Boost ni filtros de color, sin vidrio/cursor/animaciones, sin arte ni cohete en la carga y sin blur en las stats. Muestra la lista de cambios antes de aplicar y tiene "Deshacer modo ahorro".
- Corregido: con Liquid Glass activado las listas desplegables no respondían al toque.
- Barra de estadísticas con 7 diseños, orientación, etiquetas, bordes, color de acento, señal de ping y desenfoque configurables.
- La barra de estadísticas se mueve al instante al arrastrarla.
- Videos propios para la pantalla de carga (botón +), con aviso de duración y de peso.
- Corregida la recarga automática en las páginas /stream/.
- Con Liquid Glass activado, la pantalla de carga de la sesión se ve en una tarjeta de vidrio y la barra de progreso tiene degradado verde.
- Liquid Glass: pantalla de carga rediseñada (texto centrado, botón de tiempo extra y barra debajo), mismo material que el panel de ajustes en la tarjeta y las cápsulas, y el botón Xbox del sitio ya no se ve bajo la cápsula.
- Liquid Glass: la cápsula superior se oculta al abrir la guía sobre la pantalla de carga, se quita el recuadro cuadrado que se veía detrás del panel, la tarjeta de carga y la cápsula son más transparentes y el degradado oscuro del arte de fondo es mucho más suave.
- El aviso "¡Juego listo!" se prepara durante la carga y sale en cuanto el servidor responde (sin desenfoque, mucho más ligero).
- Nuevo: aviso con sonido (y notificación si la página está en segundo plano) cuando termina la cola, con volumen ajustable en Ajustes > Pantalla de carga.
- La batería de la barra de estadísticas ahora muestra ⚡ al cargar (reloj y batería se activan en Ajustes > Estadísticas).
- Liquid Glass (inicio): ahora también cubre el menú de Estado, el panel de ayuda, el selector de planes de Game Pass, los diálogos, las páginas de la guía (Saltar, Amigos, Chat, Perfil) y la cabecera del perfil.

## Variantes
- **Normal** — `com.rubybrz.betterxcloudredux` (script ~1 MB).
- **Lite** — `com.rubybrz.betterxcloudredux.lite` (script ~0,75 MB, sin videos de arranque, sin blur, sin
  animación del cohete ni arte del juego en la pantalla de carga). Se pueden instalar las dos a la vez.

Cambiar de variante: `npm run variant:normal` o `npm run variant:lite`
(ajusta nombre/paquete en `app.json` y regenera `src/bxScript.js`).

## Subir a Newly
Sube la carpeta completa (sin `node_modules`; incluye `bun.lock`). Entrada: `index.js` → `App.js`.

## Qué hace
- Horizontal, pantalla completa inmersiva, pantalla siempre encendida.
- User-Agent de Chrome móvil (sin `wv`) → `src/config.js`.
- El script solo se inyecta en `xbox.com`.
- Ajustes por defecto (720p, imágenes 50 %, sin control de volumen, sin analytics…): se aplican **una vez por
  versión** y solo a lo que no hayas tocado → `DEFAULTS` en `src/config.js`.
- Si el botón BX no aparece o el script no se inyectó, recarga solo (máx. 2 veces) → `App.js`.
- Botón atrás: en un juego pide pulsar dos veces; en el inicio sale de la app.
- Si Android mata el WebView por poca RAM, se recarga solo.

## Parches al script (`scripts/patches.js`)
Se aplican al construir; el original en `userscript/` no se modifica. Si algún parche no encuentra su texto
(porque cambiaste el script), el build lo avisa.
- Control táctil: se vuelve a mostrar al cargar el juego (después de los anuncios).
- Barra de stats: arrastre con `transform` + `requestAnimationFrame`, sin blur mientras se mueve.

## Actualizar el script
1. Reemplaza `userscript/better-xcloud-redux.user.js`.
2. `npm run variant:normal` (o `:lite`).

## Control táctil propio (v1.1 del script)
Botones normales de la página (no el canvas de xCloud), conectados a un mando virtual. Todo está dentro del userscript.
- Ajustes › Control táctil: **Control táctil personalizado**, **Control de la cámara sin stick derecho** (desliza el dedo
  en cualquier parte libre de la pantalla) y **Sensibilidad de la cámara**.
- Mover/redimensionar: Ajustes › Control táctil › Editar controles táctiles (o en el menú de juego, botón del mando) → arrastra cada botón; toca uno para cambiar su tamaño con
  el control deslizante (sin selección = todos). El diseño se guarda en `BetterXcloud.TouchLayout.v1`.
- Con el control propio activo se apaga el renderizador táctil de xCloud (menos GPU).
- Se quitó la opción "Interfaz para mando" (`ui.controllerFriendly`) de ajustes y traducciones.

## Cambios v1.1.1 (arreglos)
- **Eludir restricción regional (web nueva)**: antes no hacía nada porque `play.xbox.com` decide el país en el servidor.
  Ahora el script pone la cookie `territory` con el país elegido (BR/JP/KR/PL/US) y recarga una vez.
- **Evitar bajadas de resolución (Remote Play y nube)**: en la web nueva los parches al código de xCloud no se aplican,
  por eso la opción no hacía nada. Ahora limita el *decode time* visible para la página a 8 ms
  (`requestVideoFrameCallback` + `getStats`). Es opcional: Ajustes › Stream › Evitar bajadas de resolución (y recargar).
- El botón atrás también protege las sesiones de Remote Play (`/launch/`).
- `versionCode` 3 para poder instalar encima de la versión anterior.
