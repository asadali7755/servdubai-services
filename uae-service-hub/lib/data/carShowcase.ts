/**
 * Car-care showcase images (car wash photos removed Dec 2026 — car wash is not offered), converted to WebP
 * with keyword file names. They illustrate the service — alt text describes what
 * is in the photo and never claims it is a specific job of ours.
 * (Three supplied images were left out: one carried a Dreamstime watermark, one
 * another company's logo, and Rectangle-37-1 had an unknown source.)
 */
export interface ShowcaseImage {
  src: string
  alt: string
  title: string
  caption: string
  width: number
  height: number
  /** car service slug this photo illustrates best */
  service: 'car-interior-detailing' | 'car-ac-odor-sanitization'
}

const P = '/images/car-services/'

export const CAR_SHOWCASE: ShowcaseImage[] = [
  {
    src: `${P}car-interior-vacuum-cleaning-dubai.webp`,
    alt: 'Technician vacuuming leather car seats during car interior cleaning in Dubai',
    title: 'Car interior vacuum and seat cleaning — Dubai',
    caption: 'Seats, mats and boot vacuumed',
    width: 1600, height: 1067, service: 'car-interior-detailing',
  },
  {
    src: `${P}car-ac-vent-cleaning-odor-removal.webp`,
    alt: 'Detailing brush cleaning dust from car AC vents for odour removal',
    title: 'Car AC vent cleaning and odour removal',
    caption: 'AC vents brushed clean of dust',
    width: 1600, height: 1067, service: 'car-ac-odor-sanitization',
  },
  {
    src: '/images/car/car-interior-seat-extraction.webp',
    alt: 'Fabric car seat cleaned with an extraction tool',
    title: 'Fabric car seat extraction cleaning',
    caption: 'Fabric seats shampooed and extracted',
    width: 1280, height: 848, service: 'car-interior-detailing',
  },
  {
    src: '/images/car/car-interior-carpet-extraction.webp',
    alt: 'Car carpet cleaned with an extraction nozzle',
    title: 'Car carpet and mat extraction',
    caption: 'Carpets and mats extracted',
    width: 1280, height: 848, service: 'car-interior-detailing',
  },
  {
    src: '/images/car/car-interior-steering-wipe.webp',
    alt: 'Steering wheel and dashboard being wiped clean',
    title: 'Steering wheel and dashboard cleaning',
    caption: 'Steering wheel and dashboard wiped',
    width: 1280, height: 854, service: 'car-ac-odor-sanitization',
  },
  {
    src: '/images/car/car-interior-door-detail.webp',
    alt: 'Car door panel being detailed by hand',
    title: 'Car door panel detailing',
    caption: 'Door panels and handles detailed',
    width: 720, height: 1280, service: 'car-interior-detailing',
  },
]

export const showcaseFor = (service: ShowcaseImage['service']) => CAR_SHOWCASE.filter((i) => i.service === service)

export const showcaseImg = (file: string) => CAR_SHOWCASE.find((i) => i.src.endsWith(file))!
