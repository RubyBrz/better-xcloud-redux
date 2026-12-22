# Xbox Remote Play (BX) — solo Remote Play

App mínima (Expo / React Native) que abre **xbox.com/remoteplay** en un WebView con Better xCloud Redux (Lite) inyectado.
Pensada como "acceso directo" a Remote Play: abres el icono y vas a tu consola, sin pasar por la nube.

- Paquete propio: `com.bxrdux.remoteplay` (se instala junto a las otras apps).
- Arranca en `https://www.xbox.com/remoteplay` (la entrada oficial de Microsoft).
- **Evitar bajadas de resolución** activado por defecto (1440p/1080p -> 720p por decode time alto en WebView).
- Horizontal, pantalla completa, pantalla siempre encendida, User-Agent de Chrome móvil.
- Botón atrás: durante el stream pide pulsar dos veces; fuera sale de la app.

## Compilar
Sube la carpeta completa (sin `node_modules`, con `bun.lock`) a Newly/EAS. Entrada: `index.js` -> `App.js`.
Si cambias `userscript/better-xcloud-redux.user.js`: `npm run variant:remoteplay` regenera `src/bxScript.js`.

## Ajustes
Botón BX (flotante) -> ajustes del script. Resolución de Remote Play: 720p / 1080p / 1080p (HQ) en el diálogo de Remote Play.
Los valores por defecto están en `src/config.js` (`DEFAULTS`) y se aplican una vez por versión.

## Cambios v1.2 (script 1.2 / app 1.2.0)

- Modo ahorro (botón en Ajustes > Global, con vista previa de cambios y deshacer).
- Corregido: con Liquid Glass activado las listas desplegables no respondían al toque.
- Liquid Glass (iOS 26), diseños de la barra de estadísticas, arrastre instantáneo de la barra, videos propios para la pantalla de carga y corrección de la recarga en /stream/.
- **Controles táctiles propios**: nuevo botón **Xbox** (botón 16 del mando virtual; se puede mover/redimensionar como los demás).
  Mientras el menú de Xbox (menú de la partida, guía, invitar amigos…) está abierto, los controles propios se ocultan y dejan
  de tapar la pantalla (antes la capa de la cámara bloqueaba los toques). Queda un botoncito 🎮 abajo a la derecha para
  volver a mostrar los controles si hiciera falta. Se muestran solos al cerrar el menú.
- **Actualizaciones**: en la app, la flecha de descarga/actualización abre GitHub Releases en el navegador del teléfono
  (antes se cargaba dentro del WebView, encima de xCloud). `App.js` → `EXTERNAL_URL`.
- **iOS / Safari**: la inicialización (`main()`) ahora aísla cada paso; si una API falla no se corta todo lo demás.
- `versionCode` +1 para poder instalar encima de la versión anterior.
