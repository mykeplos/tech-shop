import type { GuideCardData } from '../types/guide'

/**
 * Light guide data for the home cards and menus (kept in the main bundle).
 * Full guide content lives in guides.ts and only loads on lazy routes.
 */
export const GUIDE_CARDS: GuideCardData[] = [
  {
    slug: 'notebook',
    name: 'Notebook',
    icon: 'laptops',
    summary:
      'Tu computador para todo: estudiar, trabajar, jugar o crear. Elegir bien depende más de cómo lo vas a usar que de tener el modelo más caro.',
  },
  {
    slug: 'celular',
    name: 'Celular',
    icon: 'phones',
    summary:
      'El equipo que más usas en el día. Cámara, batería y años de actualizaciones pesan más que las cifras llamativas de la caja.',
  },
  {
    slug: 'tablet',
    name: 'Tablet',
    icon: 'tablets',
    summary:
      'Más grande que un celular y más cómoda que un notebook para leer, ver y dibujar. Clave: saber si la usarás para consumir o para producir.',
  },
  {
    slug: 'audifonos',
    name: 'Audífonos',
    icon: 'audio',
    summary:
      'De los que van en la oreja a los que la cubren entera. Comodidad, cancelación de ruido y uso real importan más que la potencia de los bajos.',
  },
  {
    slug: 'monitor',
    name: 'Monitor',
    icon: 'monitors',
    summary:
      'Una buena pantalla externa mejora tu productividad y tu postura. Tamaño, resolución y frecuencia deben ir de la mano con tu uso.',
  },
  {
    slug: 'smartwatch',
    name: 'Smartwatch',
    icon: 'watches',
    summary:
      'Notificaciones, salud y deporte en la muñeca. Antes de elegir, confirma que sea compatible con tu celular y piensa cuánto te importa la batería.',
  },
  {
    slug: 'pc-escritorio',
    name: 'PC de escritorio',
    icon: 'desktops',
    summary:
      'El equipo con más potencia por peso invertido y el único que puedes mejorar pieza por pieza. Ideal si trabajas, estudias o juegas siempre en el mismo lugar.',
  },
  {
    slug: 'consola',
    name: 'Consola',
    icon: 'consoles',
    summary:
      'Enchufar y jugar en la TV del living. Antes de elegir, piensa en qué juegos quieres, con quién juegas y qué pantalla tienes.',
  },
  {
    slug: 'sistemas-operativos',
    name: 'Sistemas operativos',
    icon: 'os',
    summary:
      'Windows, macOS, Linux (Ubuntu) o ChromeOS: el sistema define qué programas y juegos puedes usar. Elige según lo que haces a diario, no por moda.',
  },
  {
    slug: 'parlantes',
    name: 'Parlantes',
    icon: 'speakers',
    summary:
      'Desde un parlante Bluetooth para la mochila hasta una barra de sonido para la TV. Lo importante es el lugar donde los usarás y cómo los conectas.',
  },
]
