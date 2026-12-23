# Prototipo estático del Portal Académico FIUNA

Landing y vista previa visual de la Comisión Asesora de Asuntos Académicos. Está hecha con HTML, CSS y JavaScript vanilla; no requiere build, backend ni dependencias.

## Contenido

- `index.html`: landing y panel visual de muestra.
- `styles.css`: estilos responsivos.
- `app.js`: integrantes, tarjetas ficticias y selector de vistas pública/interna.
- `assets/`: logos FIUNA y UNA.

## Ejecutar localmente

Desde esta carpeta:

```powershell
python -m http.server 8000
```

Abre `http://localhost:8000/`. Las rutas de recursos son relativas, por lo que también se puede publicar como sitio estático en Vercel o GitHub Pages.

## Publicar en Vercel

Importa este repositorio en Vercel y selecciona el preset **Other**, sin comando de build y con la raíz del proyecto como directorio de salida. Vercel entrega un subdominio `*.vercel.app`; para un dominio propio, agrégalo en **Project → Settings → Domains** y configura los registros DNS indicados.

## Aviso de demostración

Este repositorio es únicamente un prototipo visual. Los botones de vista pública/panel interno solo cambian la muestra en pantalla. **No implementa autenticación, roles, persistencia, base de datos ni almacenamiento privado.** Los expedientes y comentarios están marcados como ejemplos ficticios. No cargues documentos reales ni uses esta landing para tratar información confidencial.
