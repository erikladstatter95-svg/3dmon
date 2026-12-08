@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0"
if not exist "scratch\reportes" mkdir "scratch\reportes"
for /f %%I in ('python -c "import datetime; print(datetime.date.today().isoformat())"') do set FECHA=%%I
set REPORTE=scratch\reportes\auditoria_%FECHA%.txt

echo ========================================================
echo   3DMON - AUDITORIA SEMANAL (GSC + BING + GA4 + SERPBEAR)
echo ========================================================
echo Guardando copia en: %REPORTE%
echo.

python scratch\sunday_seo_command.py > "%REPORTE%" 2>&1
type "%REPORTE%"

echo.
echo ========================================================
echo Reporte guardado en: %REPORTE%
echo (Si ves consultas en Striking Distance Pos 4-20 en URLs
echo  con mas de 14 dias, anotalas para hacer Boost!)
echo ========================================================
pause
