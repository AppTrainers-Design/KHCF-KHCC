import type { L10n } from '@/composables/useLocalized'

/**
 * Every raster the demo ships, with its provenance. Interim photographs come from Wikimedia Commons
 * (resized to WebP); they are replaced by approved KHCF/KHCC photography when it is supplied.
 */
export interface Photo {
  /** File stem under public/images; `-<width>.webp` is appended per size. */
  file: string
  widths: number[]
  /** Intrinsic aspect ratio (width / height) of the exported files. */
  ratio: number
  alt: L10n
  author: string
  license: string
  licenseUrl: string
  source: string
}

export const photos = {
  khccTower: {
    file: 'khcc-tower',
    widths: [640, 1100],
    ratio: 3 / 4,
    alt: {
      ar: 'برج مركز الحسين للسرطان بواجهته الحجرية والزجاجية تحت سماء عمّان',
      en: 'The King Hussein Cancer Center tower, stone and glass under the Amman sky',
    },
    author: 'Mervat',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:King_Hussein_Cancer_Center2.jpg',
  },
  khccFacade: {
    file: 'khcc-facade',
    widths: [640, 1200],
    ratio: 3 / 4,
    alt: {
      ar: 'واجهة مبنى مركز الحسين للسرطان',
      en: 'The facade of the King Hussein Cancer Center building',
    },
    author: 'Mervat',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:King_Hussein_Cancer_Center.jpg',
  },
  ammanCity: {
    file: 'amman-city',
    widths: [800, 1600],
    ratio: 3 / 2,
    alt: {
      ar: 'بيوت عمّان الحجرية على التلال والعلم الأردني يرفرف فوقها',
      en: "Amman's limestone houses across the hills, with the Jordanian flag above",
    },
    author: 'Ankur Panchbudhe',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    source: 'https://commons.wikimedia.org/wiki/File:View_of_the_city_from_Amman_Citadel_(3).jpg',
  },
  ammanHills: {
    file: 'amman-hills',
    widths: [800, 1600],
    ratio: 3 / 2,
    alt: {
      ar: 'أحياء عمّان الحجرية بين الأشجار',
      en: "Amman's stone neighbourhoods among the trees",
    },
    author: 'Ankur Panchbudhe',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    source: 'https://commons.wikimedia.org/wiki/File:View_of_the_city_from_Amman_Citadel_(2).jpg',
  },
} satisfies Record<string, Photo>

export type PhotoKey = keyof typeof photos
