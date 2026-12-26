@echo off
REM ================================================
REM CV WEB - SCRIPT DE INICIO
REM Este script abre automaticamente el CV Web
REM ================================================

REM Obtener la carpeta actual del script
cd /d "%~dp0.."

REM Intentar abrir en navegador por defecto
echo.
echo ============================================
echo  CV WEB DE VICTOR HASSIEL
echo ============================================
echo.
echo Abriendo tu CV Web...
echo.

REM Abrir con el navegador por defecto
start "" "%cd%\index.html"

echo.
echo Si el navegador no se abre automaticamente:
echo.
echo 1. Abre el archivo: index.html
echo 2. Con tu navegador favorito
echo.
echo Para un servidor local (mejor para desarrollo):
echo.
echo - Con Python 3:
echo   python -m http.server 8000
echo.
echo - Con Python 2:
echo   python -m SimpleHTTPServer 8000
echo.
echo - Con Node.js (http-server):
echo   npx http-server
echo.
echo ============================================
echo  ARCHIVOS DISPONIBLES
echo ============================================
echo.
echo index.html                - Tu sitio web principal
echo css\styles.css            - Estilos y animaciones
echo js\script.js              - Funcionalidad JavaScript
echo README.md                 - Guia del proyecto
echo docs\INICIO_RAPIDO.md     - Guia rapida
echo docs\GUIA_ACTUALIZACIONES.md - Como personalizar
echo docs\VERIFICACION.md     - Checklist de caracteristicas
echo docs\INDICE.md           - Indice completo
echo docs\referencia\SNIPPETS_CODIGO.html - Codigo reutilizable
echo.
echo ============================================
echo.
pause
