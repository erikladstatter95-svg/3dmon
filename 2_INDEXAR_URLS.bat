@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
cd /d "%~dp0"
echo ========================================================
echo   3DMON - NOTIFICACION DE INDEXACION (4 CANALES)
echo   Google Indexing API + GSC Sitemap + IndexNow + Bing
echo ========================================================
echo.
echo Elegi una opcion:
echo   [1] Enviar TODAS las URLs del sitemap (recomendado tras cambios grandes)
echo   [2] Enviar solo una URL especifica + Sitemap
echo.
set /p OPC="Opcion (1 o 2): "

if "%OPC%"=="2" (
    set /p URL="Pega la URL completa (ej: https://3dmon.shop/blog/mi-articulo/): "
    if "!URL!"=="" (
        echo No ingresaste ninguna URL. Cancelado.
    ) else (
        python scratch\submit_indexing.py "!URL!" https://3dmon.shop/blog/ --submit-sitemaps
    )
) else (
    python scratch\submit_indexing.py --all --submit-sitemaps
)

echo.
echo Listo! Presiona una tecla para cerrar.
pause
