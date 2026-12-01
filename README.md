# Diciembre Love

Regalo web interactivo: un calendario romántico de 31 sobres, uno por cada día de diciembre de 2026.

## Contenido
- `index.html`: calendario, cartas, poemas, preguntas, vales y seis nanas instrumentales originales.
- `manifest.webmanifest`: configuración para instalar la página en dispositivos compatibles.
- `sw.js`: caché local para facilitar aperturas posteriores sin conexión.
- `icons/icon.svg`: icono del regalo.
- `.nojekyll`: evita que GitHub Pages procese archivos como sitio Jekyll.

## Activar la página pública
En **Settings → Pages**, selecciona:
- **Source:** Deploy from a branch
- **Branch:** main
- **Folder:** /(root)

Pulsa **Save**. El sitio se servirá desde:
https://elprincipeblanco.github.io/Diciembre-Love-page/

## Pruebas y privacidad
- `?dia=15` simula el 15 de diciembre de 2026.
- `?dia=0` simula una fecha anterior al inicio.
- `?reset=1` reinicia el progreso local.
- El progreso se guarda en el navegador de cada dispositivo. No hay servidor, cuenta ni sincronización entre dispositivos.
- Los sobres futuros permanecen bloqueados según la fecha local del dispositivo.

## Personalización
En `index.html`, la constante `NOMBRE` está vacía (`NOMBRE=""`). Puede completarse con el nombre de la destinataria antes de compartir el regalo.
