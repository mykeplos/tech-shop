import type { ProductCategory } from '../types/product'

const ICONS: Record<ProductCategory, string> = {
  laptops:
    '<rect x="70" y="80" width="160" height="100" rx="8" fill="none" stroke="#EDE6D8" stroke-width="6"/><path d="M50 196h200l-14 18H64z" fill="#EDE6D8"/>',
  phones:
    '<rect x="110" y="50" width="80" height="160" rx="14" fill="none" stroke="#EDE6D8" stroke-width="6"/><circle cx="150" cy="190" r="6" fill="#B3261E"/>',
  audio:
    '<path d="M90 160v-30a60 60 0 0 1 120 0v30" fill="none" stroke="#EDE6D8" stroke-width="6"/><rect x="78" y="150" width="28" height="50" rx="10" fill="#B3261E"/><rect x="194" y="150" width="28" height="50" rx="10" fill="#B3261E"/>',
  accessories:
    '<rect x="95" y="85" width="110" height="90" rx="45" fill="none" stroke="#EDE6D8" stroke-width="6"/><path d="M150 85v40" stroke="#EDE6D8" stroke-width="6"/><circle cx="150" cy="105" r="6" fill="#B3261E"/>',
}

/** Builds an inline SVG placeholder (data URI) for a product category. */
export function placeholderImage(category: ProductCategory): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 260"><defs><radialGradient id="g" cx="50%" cy="55%" r="55%"><stop offset="0" stop-color="#B3261E" stop-opacity=".25"/><stop offset="1" stop-color="#1C1C1C" stop-opacity="0"/></radialGradient></defs><rect width="300" height="260" fill="url(#g)"/>${ICONS[category]}</svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}
