export type DeviceCategory = 'laptops' | 'phones' | 'audio' | 'accessories'

export type Device = {
  id: string
  name: string
  category: DeviceCategory
  /** Public path (/devices/{id}.webp); may not exist */
  image: string
  /** Used when `image` fails to load */
  fallbackImage: string
}

export const DEVICE_CATEGORY_LABELS: Record<DeviceCategory, string> = {
  laptops: 'Notebooks',
  phones: 'Celulares',
  audio: 'Audio',
  accessories: 'Accesorios',
}
