# Guía de Operación Autónoma — `3dmon.shop` (100% Gratis, Sin Antigravity)

> **Propósito:** Dejarte todo resuelto y automatizado en tu propia PC para que puedas medir, mantener, potenciar (Boost) y hacer crecer `https://3dmon.shop/` sin pagar suscripciones ni depender de ninguna herramienta externa.

---

## 1. Tus 3 Botones de Doble Clic en la Carpeta del Proyecto

Tenés 3 archivos `.bat` en la raíz de `c:\Users\erikl\Downloads\3DMON web`:

1. **`1_AUDITORIA_SEMANAL.bat`** *(Correr 1 vez por semana, los domingos — toma 30 segundos)*
   - Se conecta en vivo a **Google Search Console**, **Bing Webmaster Tools**, **GA4 (`properties/513929397`)** y **SerpBear local**.
   - Te muestra en pantalla (y guarda una copia en `scratch/reportes/auditoria_YYYY-MM-DD.txt`) cuántas páginas indexó Google, qué consultas ya reciben clics, tus leads de WhatsApp (`generate_lead` / `whatsapp_click`) y qué keywords están en **Striking Distance (Posición 4 a 20)**.

2. **`2_INDEXAR_URLS.bat`** *(Correr cada vez que subas o actualices artículos)*
   - Notifica automáticamente a los **4 canales** en simultáneo:
     - Google Indexing API v3
     - Google Search Console Sitemap
     - IndexNow (`a315c508d3144b2fa8adffd5d8badf13`)
     - Bing Webmaster API (`SubmitUrlBatch` + `SubmitFeed`)

3. **`3_PUBLICAR_NUEVOS_ARTICULOS.bat`** *(Correr cuando agregues un artículo nuevo o edites algo del blog)*
   - Regenera el HTML del blog, actualiza `/blog/index.html` (incluyendo los contadores y el JSON-LD `ItemList`), sincroniza `sitemap.xml` y `llms.txt`, valida 0 errores SEO y 0 enlaces rotos, compila Vite (`npm run build`) y te pregunta si querés hacer `git push` automático a Cloudflare Pages.

---

## 2. Cómo Hacer Tu Primera Cirugía de Boost (a partir del 15 de Diciembre)

Hoy ya tenés **70 artículos activos** (el mayor inventario local del rubro). A partir del **15 al 20 de diciembre**, cuando los primeros 60 artículos superen los **14 días de vida**, hacé esto cada domingo:

1. Hacé doble clic en **`1_AUDITORIA_SEMANAL.bat`**.
2. Mirá la sección **Striking Distance (Pos 4 a 20)** y **Radiografía page + query** de Google Search Console.
3. Elegí **1 o 2 artículos por semana** que ya tengan impresiones en posición `5` a `18` pero pocos clics.
4. Abrí el archivo `.py` correspondiente en `scratch/` (o el HTML en `blog/<slug>/index.html`) y hacé una de estas 3 mejoras:
   - Agregá la búsqueda exacta que apareció en GSC dentro de un nuevo `<h2>` con un párrafo claro de 60–100 palabras.
   - Sumá una nueva pregunta en las FAQs (respetando la paridad entre el `<details>` visible y `FAQPage` en JSON-LD).
   - Mejorá el `<title>` (`<= 60` caracteres) para que sea más atractivo y suba el CTR.
5. Corré **`3_PUBLICAR_NUEVOS_ARTICULOS.bat`** y luego **`2_INDEXAR_URLS.bat`** (opción `2`, pegando la URL modificada).

---

## 3. Cómo Agregar Artículos Nuevos Sin Programar

Si en enero, febrero o más adelante querés sumar artículos nuevos (por ejemplo *vuelta a clases*, *Día del Padre*, *Día de la Madre*, *nuevas películas virales*):

1. Guardá una foto horizontal `1200x675` (`< 450 KB`) en `public/images/blog/<tu-slug>.jpg` (podés usar fotos reales de piezas del taller o de `public/portfolio/`).
2. Abrí **`scratch/plantilla_articulo_nuevo.json`**, copiá el bloque de ejemplo y pegalo dentro de **`scratch/mis_articulos_nuevos.json`** (reemplazando el texto con tu nuevo artículo; podés usar cualquier IA gratuita para redactar el JSON siguiendo exactamente los campos de la plantilla).
3. Verificá que NO canibalice uno existente corriendo en consola:
   `python scratch/check_cannibalization.py "tu keyword principal"`
4. Hacé doble clic en **`3_PUBLICAR_NUEVOS_ARTICULOS.bat`** (respondiendo `S` para subir).
5. Esperá 1 minuto y corré **`2_INDEXAR_URLS.bat`** pegando la URL nueva.

---

## 4. Rutina Rápida Para Vender Desde Hoy (Sin Esperar al SEO)

1. **Google Maps (`PACK_GOOGLE_BUSINESS_3DMON.md`):**
   - Cargá la descripción, los 10 servicios, las 10 Q&A y subí 1 de las 4 publicaciones por semana en tu ficha de Google Business Profile.
   - Mandale el mensaje de WhatsApp del punto 6 del pack a tus últimos 10 clientes contentos para sumar reseñas reales con foto en San Juan.
2. **Filtro de Tráfico Interno:**
   - Acordate de abrir una vez `https://3dmon.shop/?soy_erik=1` en tu celular y en tu compu (si limpiás cookies) para que tus propias visitas no ensucien los números de GA4.
3. **Qué NO tocar:**
   - No borres `public/a315c508d3144b2fa8adffd5d8badf13.txt` (verificación IndexNow).
   - No cambies el Build command (`npm run build`) ni el Output (`dist`) en Cloudflare Pages.
   - Mantené `scratch/`, `keywords/` y `graphify-out/` fuera de Git (ya están protegidos en `.gitignore`).
