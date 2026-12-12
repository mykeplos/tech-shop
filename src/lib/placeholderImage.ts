export type PlaceholderIcon =
  | 'laptops'
  | 'phones'
  | 'tablets'
  | 'audio'
  | 'monitors'
  | 'watches'
  | 'accessories'
  | 'desktops'
  | 'consoles'
  | 'os'
  | 'speakers'

const ICONS: Record<PlaceholderIcon, string> = {
  os: '<rect x="60" y="60" width="180" height="140" rx="10" fill="none" stroke="#EDE6D8" stroke-width="6"/><path d="M60 88h180" stroke="#EDE6D8" stroke-width="6"/><circle cx="80" cy="74" r="5" fill="#B3261E"/><circle cx="98" cy="74" r="5" fill="#EDE6D8"/><rect x="82" y="108" width="50" height="38" rx="4" fill="none" stroke="#EDE6D8" stroke-width="5"/><rect x="146" y="108" width="72" height="72" rx="4" fill="none" stroke="#EDE6D8" stroke-width="5"/><rect x="82" y="158" width="50" height="22" rx="4" fill="#B3261E"/>',
  speakers:
    '<rect x="95" y="45" width="110" height="170" rx="14" fill="none" stroke="#EDE6D8" stroke-width="6"/><circle cx="150" cy="88" r="16" fill="none" stroke="#EDE6D8" stroke-width="6"/><circle cx="150" cy="158" r="34" fill="none" stroke="#EDE6D8" stroke-width="6"/><circle cx="150" cy="158" r="10" fill="#B3261E"/>',
  desktops:
    '<rect x="45" y="70" width="140" height="95" rx="8" fill="none" stroke="#EDE6D8" stroke-width="6"/><path d="M115 165v22M85 192h60" stroke="#EDE6D8" stroke-width="6" stroke-linecap="round"/><rect x="205" y="68" width="48" height="126" rx="6" fill="none" stroke="#EDE6D8" stroke-width="6"/><circle cx="229" cy="94" r="6" fill="#B3261E"/>',
  consoles:
    '<path d="M105 95h90a42 42 0 0 1 40 54l-10 30a18 18 0 0 1-31 6l-18-22h-62l-18 22a18 18 0 0 1-31-6l-10-30a42 42 0 0 1 40-54z" fill="none" stroke="#EDE6D8" stroke-width="6" stroke-linejoin="round"/><path d="M108 122v32M92 138h32" stroke="#EDE6D8" stroke-width="6" stroke-linecap="round"/><circle cx="192" cy="128" r="7" fill="#B3261E"/><circle cx="210" cy="148" r="7" fill="#B3261E"/>',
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
