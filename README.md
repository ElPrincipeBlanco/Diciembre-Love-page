# Diciembre Love

Regalo web interactivo: un calendario romántico de 31 sobres, uno por cada día de diciembre de 2026.

## Contenido
- `index.html`: calendario, cartas, poemas, preguntas, vales y seis nanas instrumentales originales.
- `manifest.webmanifest`: configuración para instalar la página en dispositivos compatibles.
- `sw.js`: caché local para facilitar aperturas posteriores sin conexión.
- `icons/icon.svg`: icono del regalo.
- `.github/workflows/pages.yml`: publicación automática con GitHub Actions.

## Publicación
El repositorio es público. Para activar el despliegue, abre **Settings → Pages** y selecciona **GitHub Actions** como Source. El flujo `Publicar Diciembre Love` desplegará el sitio automáticamente en cada cambio de `main`.

URL prevista: https://elprincipeblanco.github.io/Diciembre-Love-page/

## Pruebas y privacidad
- `?dia=15` simula el 15 de diciembre de 2026.
- `?dia=0` simula una fecha anterior al inicio.
- `?reset=1` reinicia el progreso local.
- El progreso se guarda en el navegador de cada dispositivo. No hay servidor, cuenta ni sincronización entre dispositivos.
- Los sobres futuros permanecen bloqueados según la fecha local del dispositivo.

## Personalización
En `index.html`, la constante `NOMBRE` está vacía (`NOMBRE=""`). Puede completarse con el nombre de la destinataria antes de compartir el regalo.


El sitio se publica mediante el flujo automático de GitHub Actions configurado en `.github/workflows/pages.yml`.
