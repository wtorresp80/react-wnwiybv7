# Iglesia Wesleyana Suba — sitio web

Sitio de **wesleyansuba.org** hecho con [Astro](https://astro.build) y Tailwind CSS.
Genera páginas HTML estáticas: cargan rápido y Google, WhatsApp y Facebook pueden leerlas.

## Cambios frecuentes

| Quiero cambiar…                         | Archivo                                   |
| --------------------------------------- | ----------------------------------------- |
| Horarios, dirección, correo, redes      | `src/data/sitio.ts`                       |
| Fechas sin reunión (cuenta regresiva)   | `src/data/sitio.ts` → `diasSinReunion`    |
| Fechas con horario distinto             | `src/data/sitio.ts` → `fechasEspeciales`  |
| Aviso de cambios en los horarios        | `src/data/sitio.ts` → `avisoHorarios`     |
| Activar el botón de WhatsApp            | `src/data/sitio.ts` → `whatsapp: '57…'`   |
| Reunión en pausa                        | `src/data/sitio.ts` → `receso` en la reunión |
| Datos de la cuenta para donaciones      | `src/data/sitio.ts` → `donaciones`        |
| Visión y misión                         | `src/components/Identidad.astro`          |
| Texto de "¿Quiénes somos?"              | `src/components/Nosotros.astro`           |
| Fotos (guardarlas en `public/fotos/`)   | `src/data/sitio.ts` → `fotos`             |
| Política de privacidad                  | `src/pages/privacidad.astro`              |

## Publicar un estudio bíblico

1. Copia `src/content/estudios/ejemplo-plantilla.md` y renómbralo (p. ej. `reyes-y-profetas-1.md`).
2. Cambia el título, la descripción, la fecha y el pasaje, y escribe el estudio en Markdown.
3. Pon `borrador: false`. Al subir el cambio a GitHub, Vercel lo publica en `/estudios/reyes-y-profetas-1/`.

El menú muestra "Estudios" automáticamente cuando hay al menos un estudio publicado.

## Trabajar en tu computador

Requiere Node.js 22 o superior.

```bash
npm install
npm run dev      # vista previa en http://localhost:4321
npm run build    # genera la carpeta dist/
```

Los logos y el QR originales están en `public/`. Al compilar, `scripts/generar-imagenes.mjs`
los optimiza y genera el favicon y la imagen para compartir en redes.
