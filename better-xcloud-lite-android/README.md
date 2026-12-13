# Better xCloud Redux — Android

App mínima (Expo / React Native) que abre `play.xbox.com` en un WebView e inyecta
tu script **antes** de que cargue la página (como `@run-at document-start`).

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
