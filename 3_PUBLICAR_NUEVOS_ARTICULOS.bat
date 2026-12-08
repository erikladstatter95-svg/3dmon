@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
cd /d "%~dp0"
echo ========================================================
echo   3DMON - COMPILAR, VALIDAR Y PUBLICAR BLOG
echo ========================================================
echo.
echo [1/5] Generando articulos, Hub /blog/, sitemap.xml y llms.txt...
python scratch\render_all_blog.py
if errorlevel 1 goto :error

echo.
echo [2/5] Verificando higiene SEO de todo el blog y Hub...
python scratch\verify_article_hygiene.py --hub --all
if errorlevel 1 goto :error

echo.
echo [3/5] Auditando enlaces internos (0 rotos)...
python scratch\audit_all_internal_links.py
if errorlevel 1 goto :error

echo.
echo [4/5] Corriendo ESLint y Build de produccion (Vite)...
call npm run lint
if errorlevel 1 goto :error
call npm run build
if errorlevel 1 goto :error

echo.
echo [5/5] Todo compilo y valido con 0 errores!
set /p SUBIR="Queres subir a GitHub/Cloudflare Pages ahora? (S/N): "
if /I "%SUBIR%"=="S" (
    set /p MSG="Mensaje corto del cambio (ej: nuevo articulo 3D): "
    if "!MSG!"=="" set MSG=actualizacion blog 3DMON
    git add blog/ public/images/blog/ public/sitemap.xml sitemap.xml public/llms.txt llms.txt index.html src/ PLAN_SEMANAL_SEO.md MEMORY.md
    git commit -m "feat(blog): !MSG!"
    if errorlevel 1 goto :error
    git push origin main
    if errorlevel 1 goto :error
    echo.
    echo Subido a Cloudflare Pages! Espera ~1 minuto y corre 2_INDEXAR_URLS.bat para avisar a Google y Bing.
)
goto :fin

:error
echo.
echo [ERROR] Se detecto un problema en el paso anterior. Revisa el mensaje de arriba antes de subir.

:fin
echo.
pause
