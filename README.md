# Web de Fundación Gedyt

Sitio institucional de [Fundación Gedyt](https://www.fundaciongedyt.org.ar), hecho con Next.js (App Router) y Tailwind CSS, publicado en Vercel.

## Dónde está cada cosa

| Parte | Dónde | Dueño |
|---|---|---|
| Código | GitHub `fundacion-gedyt/landingFG` (rama de producción: `claude/focused-davinci-x9ht8a`) | Organización de la Fundación |
| Hosting | Vercel (cada push a la rama de producción se publica solo) | Cuenta de la Fundación |
| Dominio | `fundaciongedyt.org.ar` en NIC Argentina, DNS en Rivadero (cPanel → Zone Editor) | Fundación |
| Medición | Google Tag Manager `GTM-5S9D379Q` (incluye GA4 y conversiones de Google Ads) y Píxel de Meta `522034332027135` | Fundación (cuenta simposio@) |
| Formularios | Hojas de Google Sheets con Apps Script: Consejo (consejo@) y Comunicación (comunicacion@) | Fundación |

DNS del dominio (Rivadero): registro `A` de `@` a `216.198.79.1` y `CNAME` de `www` al valor que indica Vercel en Settings → Domains. Los registros `MX` son de Google (mail) y no se tocan. El dominio principal es `www.fundaciongedyt.org.ar`; el dominio sin `www` redirige ahí.

## Desarrollo

```bash
npm install
npm run dev   # http://localhost:3000
npm run build # verificación antes de publicar
```

## Editar contenido

Casi todo el contenido está en `lib/`, separado de las páginas:

| Archivo | Contenido |
|---|---|
| `lib/content.ts` | Textos generales, cifras, contacto, links, URL del sitio |
| `lib/institucional.ts` | Equipo, Consejo y autoridades |
| `lib/programas.ts` | Programas |
| `lib/mujeres.ts` | Mujeres en Salud y Premio Mujeres Destacadas |
| `lib/prensa.ts` | Notas de prensa (ordenadas por fecha; imágenes en `public/prensa-hd/`) |
| `lib/articulos.ts`, `lib/publicaciones.ts` | Novedades y publicaciones |
| `lib/campana.ts` | Campaña de prevención y encuesta (`/campana/encuesta`, Google Form embebido) |
| `lib/consejo.ts` | Convocatoria al Consejo Directivo |
| `lib/logos.ts` | Logos de aliados (archivos en `public/logos/`) |

Las redirecciones de las direcciones viejas (WordPress y landings sueltas) están en `next.config.ts`.

## Variables de entorno (Vercel → Settings → Environment Variables)

Los valores no están en el código: se cargan en Vercel.

| Variable | Para qué |
|---|---|
| `NEXT_PUBLIC_GTM_ID` | ID de Google Tag Manager |
| `NEXT_PUBLIC_META_PIXEL_ID` | ID del Píxel de Meta |
| `SHEETS_CONSEJO_URL` / `SHEETS_SECRET` | Apps Script y clave de la hoja del Consejo (postulaciones) |
| `SHEETS_COMUNICACION_URL` / `SHEETS_COMUNICACION_SECRET` | Apps Script y clave de la hoja de Comunicación (newsletter y contacto) |
| `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`, `CONSEJO_TO` | Opcional: aviso por mail con Resend |
| `NEXT_PUBLIC_GA_ID` | Opcional: GA4 directo, sin Tag Manager (hoy no se usa: GA4 va por Tag Manager) |

## Formularios

- **Postulación al Consejo** (`/consejo-directivo`) → `app/api/consejo` → pestaña "Postulaciones" de la hoja de consejo@.
- **Newsletter** → `app/api/contacto` → pestaña "Newsletter" de la hoja de comunicacion@.
- **Contacto** → `app/api/contacto` → pestaña "Contacto" de la hoja de comunicacion@.

El script de cada hoja está en `docs/google-sheets-consejo.gs` (el mismo para las dos hojas, cada una con su clave). Además de guardar la fila, avisa por mail: postulaciones a consejo@ y newsletter a comunicacion@. Al cambiar el script hay que publicar una versión nueva: Implementar → Administrar implementaciones → ✏️ → Nueva versión.

Diagnóstico de la conexión con cada hoja: `/api/consejo?clave=<SHEETS_SECRET>` y `/api/contacto?clave=<SHEETS_COMUNICACION_SECRET>`.

## Medición (Tag Manager y Meta)

- Tag Manager se carga en todas las páginas (`components/Analytics.tsx`). GA4 y las conversiones de Google Ads se configuran **dentro de Tag Manager**, sin tocar el código.
- El **Píxel de Meta se carga desde el código**, no desde Tag Manager: no agregar el código base del Píxel en Tag Manager porque se duplican los eventos.
- La web manda estos eventos al `dataLayer` y al Píxel (`lib/track.ts`):

| Evento (dataLayer) | Cuándo | Evento en Meta |
|---|---|---|
| `click_donar` | Clic en un botón o link de donación | `Donate` |
| `click_encuesta` | Clic para completar la encuesta | `ClickEncuesta` (personalizado) |
| `click_reserva_gala` | Clic en reservar lugar para la gala | `Contact` |
| `suscripcion_newsletter` | Suscripción enviada | `Lead` |
| `postulacion_consejo` | Postulación al Consejo enviada | `SubmitApplication` |
| `formulario_contacto` | Formulario de contacto enviado | `Contact` |

En Tag Manager hay un activador "CE - …" para cada evento y "CE - Todas las conversiones", que los manda a GA4 con la etiqueta "GA4 - Conversiones web".

## Cambios de terceros

Las agencias trabajan desde Tag Manager, GA4, Google Ads y Meta. Si hace falta cambiar el código, se propone con un Pull Request y lo aprueba la Fundación antes de publicarse.
