// Descarga las fotos de modelos desde Wikimedia Commons y las deja en
// public/models/{id}.webp (800x600, webp q78). Creditos en src/data/modelCredits.ts.
// Uso (desde la raiz del repo): scripts\descargar-fotos-modelos.bat
import { access, mkdir } from 'node:fs/promises'
import sharp from 'sharp'

const OUT_DIR = 'public/models'
const WIDTH = 800
const HEIGHT = 600
// Fondo de la tarjeta (charcoal-600) para fotos verticales que van con "contain"
const BACKGROUND = '#161616'
// Wikimedia pide un User-Agent descriptivo para clientes automatizados
const USER_AGENT = 'TechUso-photo-script/1.1 (personal project; contact via site)'
const PAUSE_MS = 2000
const MAX_RETRIES = 4

// [id del modelo, ruta en upload.wikimedia.org/wikipedia/commons/]
const PHOTOS = [
  ['apple-macbook-air-m4', '3/39/MacBook_Air_(13-inch,_M4,_Silver).jpg'],
  ['asus-vivobook-15', 'd/d3/Asus_Vivobook_15.jpg'],
  ['samsung-galaxy-a56', '3/3d/Samsung_Galaxy_A56_5G_2025_(cropped).jpg'],
  ['apple-iphone-17', '5/56/Black_iPhone_17.jpg'],
  ['apple-ipad-air-m3', '7/74/IPad_Air_11-inch_(M3).jpg'],
  ['soundcore-space-one', '8/82/Anker_Soundcore_Space_One.jpg'],
  ['apple-mac-mini-m4', '6/62/Mac_mini_2024_M4.jpg'],
  ['microsoft-xbox-series-s', '5/54/Xbox_Series_S_with_controller.jpg'],
  ['nintendo-switch-2', '4/4e/Nintendo_Switch_2_in_Docking_Console.jpg'],
  ['sony-ps5-pro', '8/82/PlayStation_5_Pro_no_disc_drive.jpg'],
]

/** Thumbnail de 1280px (tamano estandar de Wikimedia), mucho mas liviano que el original */
function thumbUrl(path) {
  const file = path.split('/').pop()
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${encodeURI(path)}/1280px-${encodeURIComponent(file)}`
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function exists(file) {
  try {
    await access(file)
    return true
  } catch {
    return false
  }
}

/** GET con reintentos: ante 429/5xx espera Retry-After o un backoff creciente (4, 8, 16, 32 s) */
async function fetchWithRetry(url) {
  for (let attempt = 0; ; attempt += 1) {
    const response = await fetch(url, { headers: { 'User-Agent': USER_AGENT } })
    if (response.ok) return response
    const retryable = response.status === 429 || response.status >= 500
    if (!retryable || attempt >= MAX_RETRIES) throw new Error(`HTTP ${response.status}`)
    const retryAfter = Number(response.headers.get('retry-after'))
    const waitMs = retryAfter > 0 ? retryAfter * 1000 : 4000 * 2 ** attempt
    console.log(`      ${response.status}, reintento en ${Math.round(waitMs / 1000)} s...`)
    await sleep(waitMs)
  }
}

async function download(id, path) {
  const response = await fetchWithRetry(thumbUrl(path))
  const input = Buffer.from(await response.arrayBuffer())
  const { width = 1, height = 1 } = await sharp(input).metadata()
  // Fotos verticales (celulares, consolas de pie): completas sobre fondo oscuro.
  // Horizontales: recorte inteligente al 4:3.
  const fit = height > width ? { fit: 'contain', background: BACKGROUND } : { fit: 'cover', position: 'attention' }
  await sharp(input)
    .resize(WIDTH, HEIGHT, fit)
    .webp({ quality: 78 })
    .toFile(`${OUT_DIR}/${id}.webp`)
}

await mkdir(OUT_DIR, { recursive: true })
let failed = 0
for (const [id, path] of PHOTOS) {
  if (await exists(`${OUT_DIR}/${id}.webp`)) {
    console.log(`existe ${id} (se omite)`)
    continue
  }
  try {
    await download(id, path)
    console.log(`ok    ${id}`)
  } catch (error) {
    failed += 1
    console.error(`ERROR ${id}: ${error.message}`)
  }
  // Pausa entre descargas para no gatillar el limite de Wikimedia
  await sleep(PAUSE_MS)
}
console.log(failed ? `\n${failed} fotos fallaron. Vuelve a ejecutar el .bat: omite las que ya existen.` : `\nListo: ${PHOTOS.length} fotos en ${OUT_DIR}`)
process.exitCode = failed ? 1 : 0
