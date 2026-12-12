export type PlaceholderIcon =
  | 'laptops'
  | 'phones'
  | 'tablets'
  | 'audio'
  | 'monitors'
  | 'watches'
  | 'accessories'

const ICONS: Record<PlaceholderIcon, string> = {
  laptops:
    '<rect x="70" y="80" width="160" height="100" rx="8" fill="none" stroke="#EDE6D8" stroke-width="6"/><path d="M50 196h200l-14 18H64z" fill="#EDE6D8"/>',
  phones:
    '<rect x="110" y="50" width="80" height="160" rx="14" fill="none" stroke="#EDE6D8" stroke-width="6"/><circle cx="150" cy="190" r="6" fill="#B3261E"/>',
  tablets:
    '<rect x="85" y="55" width="130" height="160" rx="14" fill="none" stroke="#EDE6D8" stroke-width="6"/><circle cx="150" cy="197" r="6" fill="#B3261E"/>',
  audio:
    '<path d="M90 160v-30a60 60 0 0 1 120 0v30" fill="none" stroke="#EDE6D8" stroke-width="6"/><rect x="78" y="150" width="28" height="50" rx="10" fill="#B3261E"/><rect x="194" y="150" width="28" height="50" rx="10" fill="#B3261E"/>',
  monitors:
    '<rect x="60" y="60" width="180" height="115" rx="8" fill="none" stroke="#EDE6D8" stroke-width="6"/><path d="M150 175v25M110 205h80" stroke="#EDE6D8" stroke-width="6" stroke-linecap="round"/><circle cx="150" cy="117" r="6" fill="#B3261E"/>',
  watches:
    '<path d="M128 60h44l6 30M128 60l-6 30M122 170l6 30h44l6-30" fill="none" stroke="#EDE6D8" stroke-width="6" stroke-linejoin="round"/><rect x="110" y="88" width="80" height="84" rx="20" fill="none" stroke="#EDE6D8" stroke-width="6"/><path d="M150 112v20l12 8" stroke="#B3261E" stroke-width="6" stroke-linecap="round" fill="none"/>',
  accessories:
    '<rect x="95" y="85" width="110" height="90" rx="45" fill="none" stroke="#EDE6D8" stroke-width="6"/><path d="M150 85v40" stroke="#EDE6D8" stroke-width="6"/><circle cx="150" cy="105" r="6" fill="#B3261E"/>',
}

/** Builds an inline SVG placeholder (data URI) for a device kind. */
export function placeholderImage(icon: PlaceholderIcon): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 260"><defs><radialGradient id="g" cx="50%" cy="55%" r="55%"><stop offset="0" stop-color="#B3261E" stop-opacity=".25"/><stop offset="1" stop-color="#1C1C1C" stop-opacity="0"/></radialGradient></defs><rect width="300" height="260" fill="url(#g)"/>${ICONS[icon]}</svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}
