@echo off
REM Descarga fotos del Hero (public\home) y de las 10 guias (public\guides) en webp q75.
REM Ejecutar desde la raiz del repo:  scripts\descargar-fotos-home-guias.bat
if not exist public\home mkdir public\home
if not exist public\guides mkdir public\guides
set ERR=0
echo home/hero-1
curl -fsSL -o "public\home\hero-1.webp" "https://images.unsplash.com/photo-1739993747244-62581d9d9cd8?w=900&h=1200&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo home/hero-2
curl -fsSL -o "public\home\hero-2.webp" "https://images.unsplash.com/photo-1634196650884-ac296483ca4f?w=800&h=1000&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo home/hero-3
curl -fsSL -o "public\home\hero-3.webp" "https://images.unsplash.com/photo-1722884263443-2314147fd0b9?w=800&h=1000&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo guides/notebook
curl -fsSL -o "public\guides\notebook.webp" "https://images.unsplash.com/photo-1572666341285-c8cb9790ca50?w=1200&h=880&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo guides/celular
curl -fsSL -o "public\guides\celular.webp" "https://images.unsplash.com/photo-1557774058-c9148bc6e481?w=1200&h=880&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo guides/tablet
curl -fsSL -o "public\guides\tablet.webp" "https://images.unsplash.com/photo-1656275544060-1c0515d192b6?w=1200&h=880&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo guides/audifonos
curl -fsSL -o "public\guides\audifonos.webp" "https://images.unsplash.com/photo-1619296794093-3df1ae6819a8?w=1200&h=880&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo guides/monitor
curl -fsSL -o "public\guides\monitor.webp" "https://images.unsplash.com/photo-1542315192-1f61a1792f33?w=1200&h=880&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo guides/smartwatch
curl -fsSL -o "public\guides\smartwatch.webp" "https://images.unsplash.com/photo-1696688713460-de12ac76ebc6?w=1200&h=880&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo guides/pc-escritorio
curl -fsSL -o "public\guides\pc-escritorio.webp" "https://images.unsplash.com/photo-1572314493295-09c6d5ec3cdf?w=1200&h=880&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo guides/consola
curl -fsSL -o "public\guides\consola.webp" "https://images.unsplash.com/photo-1697206791722-064af2d4eb25?w=1200&h=880&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo guides/sistemas-operativos
curl -fsSL -o "public\guides\sistemas-operativos.webp" "https://images.unsplash.com/photo-1776243365952-1f103dea9bec?w=1200&h=880&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo guides/parlantes
curl -fsSL -o "public\guides\parlantes.webp" "https://images.unsplash.com/photo-1662927704750-889c76ecebd0?w=1200&h=880&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
if %ERR%==1 (echo. & echo ALGUNA DESCARGA FALLO, revisa los mensajes de arriba.) else (echo. & echo Listo: 3 fotos en public\home y 10 en public\guides.)
pause
