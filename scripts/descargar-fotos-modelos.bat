@echo off
REM Descarga las fotos de modelos (Wikimedia Commons) y las convierte a webp con sharp.
REM Ejecutar desde la raiz del repo:  scripts\descargar-fotos-modelos.bat
call npm ls sharp >nul 2>&1 || call npm install -D sharp
node scripts\descargar-fotos-modelos.mjs
pause
