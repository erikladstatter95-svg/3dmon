# MEMORY.md — 3DMON (`3dmon.shop`)

## Contexto del Proyecto
- **Nombre:** 3DMON (`https://3dmon.shop/`)
- **Ubicación y Cobertura:** San Juan Capital, Argentina, con envíos nacionales a todo el país.
- **Rubro y Propósito:** Laboratorio y tienda de impresión 3D a medida (piezas personalizadas, repuestos rotos o discontinuados, prototipado rápido para PyMEs e ingenieros, figuras, llaveros, medallas, souvenirs y merchandising corporativo por mayor, más asesoramiento técnico en materiales PLA, PLA+, PETG, ABS, ASA, TPU y resinas).
- **Canales Oficiales de Contacto:**
  - **WhatsApp Comercial Único:** `+54 264 411-3760` (`542644113760`, enlaces `https://wa.me/542644113760`)
  - **Instagram:** `https://www.instagram.com/3d.mon_/`
- **Host Canónico Verificado:** `https://3dmon.shop/` (`www.3dmon.shop` no posee registro DNS activo).

---

## Stack Tecnológico & Entorno
- **Frontend & Build:** Arquitectura híbrida MPA en **Vite 7 (`vite.config.js`)**:
  - **Home (`/`):** React 19 (`src/App.jsx`, componentes CSS modulares en `src/components/`, estilos globales en `src/index.css` y `src/App.css`).
  - **Hub y Artículos del Blog (`/blog/` y `/blog/<slug>/`):** HTML5 semántico estático multipágina con hoja de estilos compartida (`src/styles/blog.css`) y módulo ES compartido (`src/js/analytics.js` + `src/js/blog.js`).
  - **Página 404 real (`404.html`):** Compilada en raíz de `dist/` para evitar Soft-404 en Cloudflare Pages.
- **Hosting / CDN:** Cloudflare Pages (`server: cloudflare`, IPs `104.21.49.143` / `172.67.163.168`), con `public/_redirects` para redirecciones `301` y `HTTP 404` real para rutas inexistentes.
- **Google Search Console & Indexing API:** Propiedad `sc-domain:3dmon.shop` verificada con permisos `siteOwner` mediante `C:\Users\erikl\.config\claude-seo\service_account.json` (`seo-asistente@erik-website-seo.iam.gserviceaccount.com`).
- **Google Analytics 4 (GA4):** Tag `G-E76DZMT0FL` conectado a la Propiedad **`properties/513929397`** (ID de Cuenta: `304404800`), con lectura API verificada y operativa vía `seo-asistente@erik-website-seo.iam.gserviceaccount.com`.
- **Bing Webmaster Tools & IndexNow:** Sitio `https://3dmon.shop/` verificado (`IsVerified: True`, cuota `10.000/día` y `50.000/mes`). Clave IndexNow oficial de `3dmon.shop`: `a315c508d3144b2fa8adffd5d8badf13` (alojada en `public/a315c508d3144b2fa8adffd5d8badf13.txt`). *(Nota: la clave `361e05fea98a46139b7ba6e961b91cbf` corresponde a `erikwebsite.com` y no debe usarse en `3dmon.shop`).*
- **Grafo de Conocimiento Local:** `graphify-out/graph.json` en la raíz del proyecto (`python -m graphify . --code-only`).
- **Automatización SEO/AEO Local (`scratch/`):** `sunday_seo_command.py`, `check_cannibalization.py`, `verify_article_hygiene.py`, `audit_all_internal_links.py`, `submit_indexing.py` y `free_alsoasked_ai_fanout.py`.

---

## Convenciones y Reglas Obligatorias de `3dmon.shop`
1. **Slugs Cortos y Limpios (3 a 5 palabras, sin años):** Todo artículo nuevo en `/blog/<slug>/` debe tener un slug entre 3 y 5 palabras alineado a la Main Keyword (ej. `/blog/pla-vs-petg-cual-conviene/`). Queda prohibido incluir años (`2026`, etc.) en la URL.
2. **Límites Duros de Metadatos y Fórmula Sturm (AEO/GEO):**
   - `<title>`: máximo **60 caracteres** (sincronizado con `og:title` y `twitter:title`).
   - `<h1>`: máximo **78 caracteres**, directo y sin relleno retórico.
   - `<meta name="description">`: máximo **160 caracteres** (sincronizado con `og:description` y `twitter:description`).
   - **Bloque de Respuesta Directa (40–60 palabras):** Ubicado inmediatamente debajo del `<h1>` con la keyword principal dentro de las primeras **5 a 10 palabras** del texto.
   - **Tablas HTML Semánticas Accesibles:** Envoltorio `.table-wrapper` con `tabindex="0"`, `role="region"`, `<caption>`, `<thead>`, `<tbody>`, `<th>` y `data-label` para vista móvil.
3. **Datos Estructurados `Schema.org` y Paridad Exacta FAQ 1:1:**
   - Incluir JSON-LD `@graph` con `BlogPosting` (incluyendo `datePublished` y `dateModified`), `BreadcrumbList` y `FAQPage`, más `Service` o `Product` cuando el artículo sea comercial o de servicio.
   - **Paridad Exacta 1:1:** Misma cantidad y texto exacto entre los acordeones HTML `<details class="faq-item">` y las preguntas de `FAQPage` (`mainEntity`), apuntando a **6/6 FAQs** por artículo. Prohibido colocar encabezados `<h2>`–`<h6>` dentro de `<summary>`, y evitar acordeones exclusivos (`name=...`).
4. **Redacción Humana Rioplatense y Regla #31 (Honestidad SEO):**
   - Redactar en español argentino natural con voseo consistente (*podés, tenés, elegís, querés, traenos, envianos*).
   - **0 emojis decorativos** en textos, títulos, badges, botones o código HTML/JSX.
   - **0 guiones largos (`—`)** típicos de IA: reemplazar por comas, dos puntos o paréntesis.
   - **Regla #31 (Honestidad SEO):** Nunca prometer el puesto `#1` en Google ni garantizar posiciones exactas; comunicar siempre que optimizamos para posicionarnos lo más alto posible y competir por los primeros lugares.
5. **Taxonomía Cerrada del Blog (3 Ejes — Pivote 100% Comprador desde 27/11/2026):**
   - Toda tarjeta en `blog/index.html` debe usar exclusivamente uno de los 3 valores de `data-cat`: `principiantes` (Comprador Nuevo, Regalos y Redes), `tecnico` (Soluciones por Material y Uso para clientes, NO makers) y `comercial` (Transaccional Directo, Precios, Eventos y B2B).
   - **Prohibido contenido maker/dueño de impresora:** No escribir tutoriales de calibración, temperatura de cama, warping ni cómo reparar impresoras; todo artículo debe atraer compradores listos para encargar piezas.
   - Mantener sincronizados los contadores en las píldoras, el `<select>` y el texto `Mostrando N guías`.
6. **Teléfono Oficial Único y Botones WhatsApp:**
   - El único teléfono permitido en todo el repositorio (`wa.me/`, `data-wa-phone` y `Schema.org`) es `542644113760`.
   - No mostrar el número explícito dentro del texto del botón; usar textos limpios (`Consultar por WhatsApp`, `Pedí tu Presupuesto`).
7. **Filtro de Tráfico Interno y Eventos GA4 (`G-E76DZMT0FL`):**
   - Toda página pública debe incluir `<script id="dm-internal-filter">` en `<head>` antes de `gtag` (soporta `?soy_erik=1` / `?soy_3dmon=1` y `localhost`), bloqueando el envío propio a GA4 `properties/513929397`.
   - Mantener activos los eventos `generate_lead`, `whatsapp_click`, `faq_expand` y `article_read_75` mediante `src/js/analytics.js`.
8. **Higiene de Imágenes, Enlaces y Archivos Raíz:**
   - Imágenes editoriales del blog en `public/images/blog/` con tamaño **`1200x675` (16:9)** y peso **`< 490 KB`**.
   - **0 enlaces internos rotos:** verificar siempre con `python scratch/audit_all_internal_links.py`.
   - Mantener idénticos y sincronizados `sitemap.xml` / `public/sitemap.xml`, `llms.txt` / `public/llms.txt` y `public/robots.txt`.
9. **Protocolo Post-Push y Verificación Obligatoria:**
   - Antes de publicar: correr `python scratch/verify_article_hygiene.py --hub <archivos>`, `python scratch/audit_all_internal_links.py`, `npm run lint` y `npm run build`.
   - Tras `git push origin main`: notificar URLs nuevas o modificadas mediante `python scratch/submit_indexing.py` (Google Indexing API v3 + GSC Sitemap + IndexNow con key `a315c508d3144b2fa8adffd5d8badf13` + Bing Webmaster API).
10. **Control de Canibalización y Boost (>= 14 días):**
    - Antes de crear cualquier artículo nuevo, correr `python scratch/check_cannibalization.py "<keyword>"`. Si el solapamiento es `>= 70%`, no duplicar URL: hacer **Boost** sobre la URL existente (H2, tabla y FAQs).
    - Las auditorías de Boost se aplican únicamente sobre páginas con `>= 14 días` desde su publicación/indexación.
11. **Conversión Inmediata y Retención Obligatoria en Artículos (CRO + Interlinking):**
    - **CTA Superior (`.direct-cta-bar`):** Todo artículo debe incluir una barra compacta de consulta por WhatsApp inmediatamente debajo de la Respuesta Directa (antes de la imagen hero) para capturar intención inmediata sin obligar a scrollear hasta el final.
    - **Mensaje WhatsApp con URL del Artículo:** `src/js/analytics.js` adjunta automáticamente `(Vengo del artículo: https://3dmon.shop/blog/<slug>/)` en cualquier botón `[data-wa-msg]` dentro de `/blog/<slug>/` para identificar el origen exacto de cada lead.
    - **Bloque "Seguir leyendo" (`.related-reading`):** Todo artículo cierra con 3 tarjetas de guías relacionadas del mismo eje o complementarias (`.related-grid` / `.related-card`) para aumentar páginas por sesión y retención.

---

## Decisiones de Arquitectura
- **Híbrido Vite MPA (`index.html` React + `blog/` HTML5 Estático):** La Home conserva React 19 por su slider interactivo de portafolio y comparador antes/después; la sección `/blog/` y cada guía `/blog/<slug>/` se compilan como páginas HTML estáticas independientes registradas automáticamente en `vite.config.js` para lograr HTML pre-renderizado inmediato, `Schema.org` específico por URL y carga veloz sin depender de hidratación CSR para crawlers e IAs.
- **Plantilla Maestra Fuera de `blog/` (`templates/article.html`):** Se aloja fuera de `blog/` para impedir que el autodescubrimiento de Vite la compile a producción como ruta indexable.
- **Eliminación de Soft-404:** Se creó `404.html` en raíz + `public/_redirects` con redirecciones `301` para las 3 URLs heredadas del viejo WordPress que Bing seguía rastreando, y se desactivó el catch-all `/* -> /index.html 200` en `netlify.toml`.
- **Soporte Dual Dark/Light Sin FOUC:** Se conserva la identidad oscura (`#0f0f0f`, `#3D8700`, `#E9A900`, `Orbitron` + `Inter`) y el modo claro crema (`#f5f2e8`) de `3dmon.shop`, sincronizando `localStorage ('3dmon_theme')`, `data-theme` y `<meta name="color-scheme">`.

---

## Registro de Tareas & Estado
- [x] **2026-11-26 — Fase 1 (Diagnóstico e Infraestructura SEO/AEO/GEO):**
  - Diagnosticado estado en vivo de `https://3dmon.shop/`: host canónico sin `www`, Cloudflare Pages, causas raíz de baja visibilidad y 0 clics en 28d en Bing (`17` impr / `0` clics en 28d; `sitemap_index.xml` vacío + ausencia de `404.html` + falta de IndexNow + `http://` sin redirect), bloqueo Cloudflare AI Crawl Control en `robots.txt`, permiso `403` pendiente en GA4 `properties/304404800`, discrepancia de clave IndexNow resuelta (`a315c508d3144b2fa8adffd5d8badf13`), y peso de `24,2 MB` (`23,1 MiB`) en `public/portfolio/p1-p9.jpg`.
  - Creados `public/a315c508d3144b2fa8adffd5d8badf13.txt`, `public/robots.txt`, `public/sitemap.xml` + `sitemap.xml`, `public/llms.txt` + `llms.txt`, `public/_redirects`, `404.html`, `keywords/.gitkeep`.
  - Configurado `vite.config.js` MPA con autodescubrimiento de artículos en `blog/` y `eslint.config.js` compatible con Node/Browser.
  - Implementado filtro interno (`dm-internal-filter`), tracking GA4 compartido (`src/js/analytics.js`, `src/js/blog.js`), mejoras SEO/voseo/accesibilidad en Home (`index.html`, `src/App.jsx`, componentes) y diseño completo del Hub `/blog/` (`blog/index.html`, `src/styles/blog.css`, `templates/article.html`).
  - Creados 6 scripts Python en `scratch/` (`sunday_seo_command.py`, `check_cannibalization.py`, `verify_article_hygiene.py`, `audit_all_internal_links.py`, `submit_indexing.py`, `free_alsoasked_ai_fanout.py`).
  - Generado grafo `graphify-out/graph.json`, `MEMORY.md` y `PLAN_SEMANAL_SEO.md`.
- [x] **2026-11-26 — Alta en SerpBear + CSVs + Matriz 30 Artículos + Deploy Fase 1:**
  - Actualizado `.gitignore` para mantener privados `scratch/`, `graphify-out/` y `keywords/`.
  - Dado de alta y sincronizado `3dmon.shop` en SerpBear local (`12` keywords activas, cache `SC_3dmon.shop.json` con `31` registros 30d).
  - Procesados 6 CSVs de Google Ads Keyword Planner en `keywords/` (`827` keywords únicas en Argentina, `764` con volumen `>= 50`) y cerrada la matriz de `30` artículos fundacionales (`10` hoy + `10` viernes + `10` sábado) en `PLAN_SEMANAL_SEO.md`.
- [x] **2026-11-26 — Conexión GA4 `properties/513929397` + Migración a Cloudflare Pages:**
  - Confirmado que `304404800` era el ID de Cuenta de GA4 y el Property ID real es **`properties/513929397`** (`AI Assistant`: `5` usuarios / `5` sesiones / `100%` engaged en 28d). Actualizado `scratch/sunday_seo_command.py`.
  - Verificado `HTTP 404` real en Cloudflare Pages para rutas inexistentes (pendiente configurar `npm run build` -> `dist` en Cloudflare Pages Build Settings para compilar `src/main.jsx` y `public/`).
- [x] **2026-11-26 — Publicación Tanda 1 del Blog (10 artículos fundacionales + imágenes `1200x675`):**
  - Generadas y procesadas 10 fotografías editoriales `1200x675` JPEG (`93.2 KB`–`173.2 KB`, todas `< 490 KB`) en `public/images/blog/` con pastilla por eje y sello `3dmon.shop`.
  - Publicados `10` artículos HTML5 completos (`4` Principiantes, `3` Técnico 3D, `3` Comercial con Schema `Service`) con paridad FAQ 6/6, tablas accesibles, Respuesta Directa Sturm, interlinking cruzado y voseo natural.
  - Sincronizados `blog/index.html` (`10` guías activas), `sitemap.xml` + `public/sitemap.xml` (`12` URLs) y `llms.txt` + `public/llms.txt`.
- [x] **2026-11-27 — Pivote Estratégico 100% Comprador + Publicación Tanda 2 del Blog (10 artículos comerciales/comprador):**
  - Procesado nuevo CSV `keywords/Keyword Stats 2026-11-27 at 11_47_38.csv` (`124` keywords filtradas de compra 3D: `souvenirs 3d`, `cortantes 3d`, `repuestos impresion 3d`, `donde imprimir en 3d`, `impresion 3d mercado libre`).
  - Reestructurado `PLAN_SEMANAL_SEO.md` eliminando temas para dueños de impresoras y enfocando los 3 ejes 100% en compradores y empresas.
  - Publicados `10` artículos nuevos (`5` Comerciales con Schema `Service`, `2` Soluciones por Material, `3` Comprador y Redes) + `10` imágenes `1200x675` `< 490 KB` en `public/images/blog/` (8 fotos editoriales nuevas + 2 fotos reales del taller `p4.jpg` y `p1.jpg`).
  - Sincronizados `blog/index.html` (`20` guías activas: `P=7`, `T=5`, `C=8`), `sitemap.xml` + `public/sitemap.xml` (`22` URLs) y `llms.txt` + `public/llms.txt`.
- [x] **2026-11-28 — Publicación Tanda 3 y Cierre Sprint Fundacional (30 artículos en `/blog/`):**
  - Publicados los `10` artículos finales 100% comprador + tendencias (`llaveros-nfc-chip-3d`, `productos-3d-para-vender`, `kit-cards-armables-3d`, `impresion-3d-prototipos-pymes`, `impresion-maquetas-arquitectura-3d`, `modelado-3d-desde-foto`, `lamparas-litofania-foto-3d`, `setups-gamer-escritorio-3d`, `objetos-utiles-hogar-3d`, `fidgets-articulados-impresos-3d`), todos con CTA superior, WhatsApp con URL automática y bloque "Seguir leyendo".
  - Sincronizados `blog/index.html` (`30` guías activas: `P=11`, `T=6`, `C=13`), `sitemap.xml` + `public/sitemap.xml` (`32` URLs) y `llms.txt` + `public/llms.txt`.
- [x] **2026-11-29 — Comando Dominical + Saneamiento Bloque 0 (Portafolio + Sitemaps):**
  - Comprimidas las 9 fotos de `public/portfolio/p1.jpg`..`p9.jpg` (`24,2 MB` -> `< 2,5 MB`, >90% ahorro para LCP móvil).
  - Eliminados sitemaps heredados de WordPress (`product-sitemap.xml`, `sitemap_index.xml`) en GSC y Bing Webmaster Tools dejando únicamente `https://3dmon.shop/sitemap.xml`.
  - Programada Semana 2 (Lunes 30/11 a Sábado 05/12, 5 artículos/día, 0 Boost por maduración `< 14d`, con 3 artículos navideños adelantados al lunes 30/11).
- [x] **2026-11-30 — Semana 2 Lunes (5 artículos: Especial Navidad + Productos `500/mes` -> 35 guías totales):**
  - Publicados `adornos-regalos-navidad-3d`, `regalos-navidad-personalizados-3d`, `cortantes-navidad-galletitas-3d`, `macetas-impresas-en-3d` y `llaveros-con-nombre-3d` con interlinking semanal hacia `/blog/precio-presupuesto-impresion-3d/`, `/blog/impresion-3d-mercado-libre/` y `/blog/servicio-impresion-3d-argentina/`.
  - Sincronizados `blog/index.html` (`35` guías: `P=13`, `T=6`, `C=16`), `sitemap.xml` + `public/sitemap.xml` (`37` URLs) y `llms.txt` + `public/llms.txt`.
- [x] **2026-12-01 — Semana 2 Martes (5 artículos: Resina comprador, Geo Córdoba/Santa Fe, B2B Empresas, Cuadros 3D -> 40 guías totales):**
  - Publicados `resina-vs-filamento-cual-pedir`, `impresion-3d-cordoba-envios`, `impresion-3d-santa-fe`, `impresion-3d-para-empresas` y `cuadros-relieve-impresion-3d` (1 imagen generada + 4 fotos reales del taller `p2`, `p3`, `p7`, `p6` procesadas a `1200x675` por `503` temporal del generador).
  - Sincronizados `blog/index.html` (`40` guías: `P=14`, `T=7`, `C=19`), `sitemap.xml` + `public/sitemap.xml` (`42` URLs) y `llms.txt` + `public/llms.txt`.
- [x] **2026-12-02 — Semana 2 Miércoles (5 artículos: Mar del Plata, Neuquén, Bahía Blanca, Medallas/Trofeos, Estadios 3D -> 45 guías totales):**
  - Publicados `impresion-3d-mar-del-plata`, `impresion-3d-neuquen-envios`, `impresion-3d-bahia-blanca`, `medallas-trofeos-impresos-3d` y `maquetas-estadios-futbol-3d` (4 imágenes nuevas generadas + 1 foto real de maqueta `p9` por `503` temporal del generador).
  - Sincronizados `blog/index.html` (`45` guías: `P=15`, `T=7`, `C=23`), `sitemap.xml` + `public/sitemap.xml` (`47` URLs) y `llms.txt` + `public/llms.txt`.
- [x] **2026-12-03 — Semana 2 Jueves (5 artículos: Mates, Multicolor, Transparente, Piezas Grandes, Toppers Tortas -> 50 guías totales):**
  - Publicados `mates-personalizados-en-3d`, `impresion-3d-multicolor-acabados`, `impresion-3d-transparente-usos`, `impresion-3d-piezas-grandes` y `toppers-tortas-impresos-3d` con 5 fotografías editoriales nuevas `1200x675`.
  - Sincronizados `blog/index.html` (`50` guías: `P=16`, `T=9`, `C=25`), `sitemap.xml` + `public/sitemap.xml` (`52` URLs) y `llms.txt` + `public/llms.txt`.
- [x] **2026-12-04 — Semana 2 Viernes (5 artículos: Repuestos Autos, Cosplay, Juegos de Mesa/Rol, Comprar vs Encargar, Materiales Guía -> 55 guías totales):**
  - Publicados `repuestos-autos-impresos-3d`, `accesorios-cosplay-impresos-3d`, `miniaturas-juegos-mesa-3d`, `comprar-impresora-vs-encargar` y `materiales-impresion-3d-guia` con 5 fotografías editoriales nuevas `1200x675`.
  - Sincronizados `blog/index.html` (`55` guías: `P=18`, `T=10`, `C=27`), `sitemap.xml` + `public/sitemap.xml` (`57` URLs) y `llms.txt` + `public/llms.txt`.
- [x] **2026-12-05 — Semana 2 Sábado (5 artículos: Buenos Aires, Mendoza/Cuyo, Sellos 3D, Decoración/Sahumerios, Merchandising Eventos -> 60 guías totales):**
  - Publicados `impresion-3d-buenos-aires`, `impresion-3d-mendoza-cuyo`, `sellos-personalizados-impresos-3d`, `porta-sahumerios-decoracion-3d` e `impresion-3d-merchandising-eventos` (2 imágenes nuevas generadas + 3 fotos reales del taller `p5`, `p6`, `p7` por cuota `429` del generador).
  - Sincronizados `blog/index.html` (`60` guías: `P=19`, `T=10`, `C=31`), `sitemap.xml` + `public/sitemap.xml` (`62` URLs) y `llms.txt` + `public/llms.txt`.
- [x] **2026-12-06 — Día 1 Sprint Final (Cirugía Home, Hub `/blog/` e Indexación):**
  - Upgrade integral de la Home (`index.html`, `src/App.jsx`, `src/App.css`, `Hero.jsx`, `FunnelHighlights.jsx`, `ServicesTeaser.jsx`): `<title>`/`<meta description>` enfocados a `impresiones 3d san juan`, bloque visual de **12 pilares comerciales** + `<noscript>` estático con los mismos enlaces para acelerar rastreo de Googlebot, **6 FAQs visibles + `FAQPage` JSON-LD**, WhatsApp prellenado en Hero/Header, SVG inline de bandera (0 peticiones Wikimedia) y `preload="metadata"` + `poster` en `/ornamentos.mp4`.
  - Upgrade del Hub `/blog/index.html` y `render_all_blog.py`: copy 100% comprador, barra de 6 accesos rápidos comerciales y JSON-LD `ItemList` automático con todas las URLs del blog.
- [x] **2026-12-07 — Día 2 Sprint Final (5 artículos alta conversión + Pack Google Business Profile -> 65 guías totales):**
  - Publicados `impresion-3d-la-plata` (elegida en vez de Rosario para evitar 100% canibalización con `impresion-3d-santa-fe`), `impresion-3d-tucuman-salta`, `carteles-logos-corporeos-3d`, `chapitas-accesorios-mascotas-3d` y `souvenirs-egresados-casamientos-3d` con fotos reales del taller procesadas a `1200x675` (por `503` temporal del generador).
  - Creado `PACK_GOOGLE_BUSINESS_3DMON.md` completo (descripción SEO 698c, 10 servicios, 10 Q&A, 4 publicaciones y guion de WhatsApp para conseguir reseñas locales).
  - Sincronizados `blog/index.html` (`65` guías: `P=20`, `T=10`, `C=35`, `ItemList=65`), `sitemap.xml` + `public/sitemap.xml` (`67` URLs) y `llms.txt` + `public/llms.txt`.
- [x] **2026-12-08 — Día 3 Sprint Final (Cierre 70 Guías + Kit de Autonomía 100% Gratuito):**
  - Publicados los 5 artículos finales (`impresion-3d-bariloche-patagonia`, `cortantes-porcelana-fria-arcilla`, `accesorios-bicicletas-motos-3d`, `organizadores-maquillaje-bano-3d`, `regalos-san-valentin-parejas-3d`) con 1 fotografía editorial generada (`impresion-3d-bariloche-patagonia`) + 4 fotos reales del taller (`p5`, `p4`, `p3`, `p8` procesadas a `1200x675` tras `503` de capacidad en el generador).
  - Sincronizados Home (`index.html`, `src/App.jsx` -> `70 guías`), `blog/index.html` (`70` guías: `P=22`, `T=10`, `C=38`, `ItemList=70`), `sitemap.xml` + `public/sitemap.xml` (`72` URLs) y `llms.txt` + `public/llms.txt`.
  - Entregado y verificado el **Kit de Autonomía Local 100% Gratuito** (`1_AUDITORIA_SEMANAL.bat`, `2_INDEXAR_URLS.bat`, `3_PUBLICAR_NUEVOS_ARTICULOS.bat`, `GUIA_AUTONOMA_3DMON.md`, `scratch/mis_articulos_nuevos.json`, `scratch/plantilla_articulo_nuevo.json` y soporte `--all` en `verify_article_hygiene.py`).
- [ ] **Pendiente en Panel Cloudflare (manual del dueño):** Revisar interruptor *Managed `robots.txt`* en AI Crawl Control si se desea permitir bots de entrenamiento además de los de búsqueda (*Always Use HTTPS* ya verificado activo el 06/12).
