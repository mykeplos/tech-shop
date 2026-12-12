@echo off
REM Descarga las 18 fotos de /comparar (webp 1200x900, q75) desde Unsplash/Pexels.
REM Ejecutar desde la raiz del repo:  scripts\descargar-fotos-comparar.bat
if not exist public\compare mkdir public\compare
set ERR=0
echo estudiar-notebook
curl -fsSL -o "public\compare\estudiar-notebook.webp" "https://images.unsplash.com/photo-1584697964328-b1e7f63dca95?w=1200&h=900&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo estudiar-tablet
curl -fsSL -o "public\compare\estudiar-tablet.webp" "https://images.unsplash.com/photo-1759661937582-0ccd5dacf20f?w=1200&h=900&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo estudiar-pc
curl -fsSL -o "public\compare\estudiar-pc.webp" "https://images.unsplash.com/photo-1510519138101-570d1dca3d66?w=1200&h=900&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo oficina-notebook
curl -fsSL -o "public\compare\oficina-notebook.webp" "https://images.unsplash.com/photo-1714859100401-b189f15ba332?w=1200&h=900&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo oficina-pc
curl -fsSL -o "public\compare\oficina-pc.webp" "https://images.unsplash.com/photo-1629317337201-2e7189bbdfac?w=1200&h=900&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo oficina-todo-en-uno
curl -fsSL -o "public\compare\oficina-todo-en-uno.webp" "https://images.unsplash.com/photo-1529336953128-a85760f58cb5?w=1200&h=900&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo gaming-pc
curl -fsSL -o "public\compare\gaming-pc.webp" "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=1200&h=900&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo gaming-notebook
curl -fsSL -o "public\compare\gaming-notebook.webp" "https://images.unsplash.com/photo-1640955014216-75201056c829?w=1200&h=900&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo gaming-consola
curl -fsSL -o "public\compare\gaming-consola.webp" "https://images.unsplash.com/photo-1728453788250-d5cc06ac5cae?w=1200&h=900&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo contenido-notebook
curl -fsSL -o "public\compare\contenido-notebook.webp" "https://images.unsplash.com/photo-1744948961024-66baaafbb5dc?w=1200&h=900&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo contenido-pc
curl -fsSL -o "public\compare\contenido-pc.webp" "https://images.unsplash.com/photo-1596725858508-70543890c732?w=1200&h=900&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo contenido-tablet
curl -fsSL -o "public\compare\contenido-tablet.webp" "https://images.unsplash.com/photo-1515222410484-613a51c43721?w=1200&h=900&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo viajar-notebook
curl -fsSL -o "public\compare\viajar-notebook.webp" "https://images.unsplash.com/photo-1768793096346-6d84e93e4195?w=1200&h=900&fit=crop&crop=entropy&fm=webp&q=75" || set ERR=1
echo viajar-tablet
curl -fsSL -o "public\compare\viajar-tablet.webp" "https://images.pexels.com/photos/5356294/pexels-photo-5356294.jpeg?cs=tinysrgb&w=1200&h=900&fit=crop&fm=webp&q=75" || set ERR=1
echo viajar-celular
curl -fsSL -o "public\compare\viajar-celular.webp" "https://images.pexels.com/photos/8824105/pexels-photo-8824105.jpeg?cs=tinysrgb&w=1200&h=900&fit=crop&fm=webp&q=75" || set ERR=1
echo basico-tablet
curl -fsSL -o "public\compare\basico-tablet.webp" "https://images.pexels.com/photos/6787953/pexels-photo-6787953.jpeg?cs=tinysrgb&w=1200&h=900&fit=crop&fm=webp&q=75" || set ERR=1
echo basico-celular
curl -fsSL -o "public\compare\basico-celular.webp" "https://images.pexels.com/photos/4226342/pexels-photo-4226342.jpeg?cs=tinysrgb&w=1200&h=900&fit=crop&fm=webp&q=75" || set ERR=1
echo basico-notebook
curl -fsSL -o "public\compare\basico-notebook.webp" "https://images.pexels.com/photos/6667793/pexels-photo-6667793.jpeg?cs=tinysrgb&w=1200&h=900&fit=crop&fm=webp&q=75" || set ERR=1
if "%ERR%"=="1" (echo Hubo errores en alguna descarga.) else (echo Listo: 18 fotos en public\compare)
