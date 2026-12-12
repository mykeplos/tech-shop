import type { PhotoCredit } from '../types/comparison'

/**
 * Credits for the product photos in /models/{id}.webp, keyed by model id.
 * All come from Wikimedia Commons under free licenses (CC0 / CC BY / CC BY-SA);
 * CC BY and CC BY-SA require showing author + license, so the license goes in `source`.
 * Models without an entry have no free photo yet and show the fallback icon.
 */
export const MODEL_CREDITS: Record<string, PhotoCredit> = {
  'apple-macbook-air-m4': {
    author: 'AzureSaturn',
    source: 'Wikimedia Commons (CC0)',
    url: 'https://commons.wikimedia.org/wiki/File:MacBook_Air_(13-inch,_M4,_Silver).jpg',
  },
  'asus-vivobook-15': {
    author: 'LeopardWin',
    source: 'Wikimedia Commons (CC0)',
    url: 'https://commons.wikimedia.org/wiki/File:Asus_Vivobook_15.jpg',
  },
  'samsung-galaxy-a56': {
    author: 'Captainmorlypogi1959',
    source: 'Wikimedia Commons (CC BY-SA 4.0)',
    url: 'https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_A56_5G_2025_(cropped).jpg',
  },
  'apple-iphone-17': {
    author: 'Ahmad Ali Karim',
    source: 'Wikimedia Commons (CC0)',
    url: 'https://commons.wikimedia.org/wiki/File:Black_iPhone_17.jpg',
  },
  'apple-ipad-air-m3': {
    author: '茅野ふたば',
    source: 'Wikimedia Commons (CC BY-SA 4.0)',
    url: 'https://commons.wikimedia.org/wiki/File:IPad_Air_11-inch_(M3).jpg',
  },
  'soundcore-space-one': {
    author: 'Kyu3a',
    source: 'Wikimedia Commons (CC BY-SA 4.0)',
    url: 'https://commons.wikimedia.org/wiki/File:Anker_Soundcore_Space_One.jpg',
  },
  'apple-mac-mini-m4': {
    author: 'Seasider53',
    source: 'Wikimedia Commons (CC BY 4.0)',
    url: 'https://commons.wikimedia.org/wiki/File:Mac_mini_2024_M4.jpg',
  },
  'microsoft-xbox-series-s': {
    author: 'AsmodeanUnderscore',
    source: 'Wikimedia Commons (CC BY-SA 4.0)',
    url: 'https://commons.wikimedia.org/wiki/File:Xbox_Series_S_with_controller.jpg',
  },
  'nintendo-switch-2': {
    author: 'Crisco 1492',
    source: 'Wikimedia Commons (CC BY-SA 4.0)',
    url: 'https://commons.wikimedia.org/wiki/File:Nintendo_Switch_2_in_Docking_Console.jpg',
  },
  'sony-ps5-pro': {
    author: 'BeatEmUps',
    source: 'Wikimedia Commons (CC BY 3.0)',
    url: 'https://commons.wikimedia.org/wiki/File:PlayStation_5_Pro_no_disc_drive.jpg',
  },
}
