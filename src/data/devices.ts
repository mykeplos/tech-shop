import { placeholderImage } from '../lib/placeholderImage'
import type { Device } from '../types/device'

const DEVICE_ENTRIES: Omit<Device, 'image' | 'fallbackImage'>[] = [
  { id: 'nb-aero-14', name: 'Notebook Aero 14 Pro', category: 'laptops' },
  { id: 'nb-studio-16', name: 'Notebook Studio 16', category: 'laptops' },
  { id: 'ph-nova-x', name: 'Smartphone Nova X', category: 'phones' },
  { id: 'ph-lite-5', name: 'Smartphone Lite 5', category: 'phones' },
  { id: 'au-pulse-anc', name: 'Audífonos Pulse ANC', category: 'audio' },
  { id: 'au-buds-pro', name: 'Buds Pro inalámbricos', category: 'audio' },
  { id: 'ac-charger-65', name: 'Cargador GaN 65W', category: 'accessories' },
  { id: 'ac-mouse-air', name: 'Mouse Air inalámbrico', category: 'accessories' },
  { id: 'nb-swift-13', name: 'Notebook Swift 13', category: 'laptops' },
  { id: 'au-sound-go', name: 'Parlante Sound Go', category: 'audio' },
  { id: 'ac-keys-k2', name: 'Teclado mecánico K2', category: 'accessories' },
]

export const DEVICES: Device[] = DEVICE_ENTRIES.map((device) => ({
  ...device,
  image: `/devices/${device.id}.webp`,
  fallbackImage: placeholderImage(device.category),
}))
