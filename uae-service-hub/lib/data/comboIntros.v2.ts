import type { ComboIntro } from './comboIntros'

/**
 * Intros for combo pages added Oct 2026: car services in lower-competition
 * sub-areas (chosen from Google autocomplete demand + weak local SERPs), and
 * Palm Jumeirah floor care (Search Console shows the site already ranking for
 * "floorcare palm jumeirah" queries with no matching page).
 */
export const COMBO_INTROS_V2: Record<string, ComboIntro> = {
  'dubai-palm-jumeirah-floor-cleaning': {
    intro: "Floors on Palm Jumeirah are usually the most valuable surface in the home — large-format marble, limestone or porcelain running through frond villas and Shoreline apartments, with sea-facing glass letting in salt air. That salt settles as a dull film that ordinary mopping just spreads around. Our floor care on Palm Jumeirah starts with identifying the stone, then machine scrubbing and rinsing to lift the film and the dirt in grout lines. Where the stone itself has lost its shine, we tell you that polishing is the right job instead, rather than over-scrubbing it. Teams work room by room so the household keeps using the villa.",
    metaDescription: "Floor care on Palm Jumeirah — machine scrubbing for marble, limestone and porcelain in frond villas and Shoreline apartments. Free WhatsApp quote.",
  },

  /* ---------------- CAR INTERIOR ---------------- */
  'dubai-jlt-car-interior-detailing': {
    intro: "JLT residents and DMCC office workers spend a lot of time in their cars, and the cabin shows it — coffee on the seats, dust in the vents, sand in the carpets from weekend trips. Our car interior cleaning in JLT is done in your cluster's parking: seats shampooed or leather cleaned and conditioned, carpets and mats extracted, dashboard and vents detailed. Office workers often book it during the working day while the car sits in the tower car park.",
    metaDescription: "Car interior cleaning in JLT — seat shampoo, leather care, carpets and vents, done in your cluster parking. WhatsApp for a price.",
  },
  'sharjah-sharjah-city-car-interior-detailing': {
    intro: "In central Sharjah many cars double as family transport for school runs and long commutes to Dubai, so seats and carpets take a beating. Our car interior cleaning in Sharjah City deep-cleans fabric seats with hot-water extraction, cleans and conditions leather, extracts carpets and mats, and details the dashboard and vents — at your home or office parking. The price is confirmed on WhatsApp from your car type before we come.",
    metaDescription: "Car interior cleaning in Sharjah City — fabric seat shampoo, leather care, carpets and dashboard at your doorstep. Free WhatsApp quote.",
  },
  'ajman-ajman-city-car-interior-detailing': {
    intro: "Ajman's heat is hard on car interiors — leather dries out, fabric traps sweat and spills, and dust settles deep in the carpets. Our car interior cleaning in Ajman City is done where the car is parked: seats deep-cleaned or conditioned, carpets and mats extracted, and dashboard, vents and door panels detailed. Ajman pricing, confirmed on WhatsApp before the visit.",
    metaDescription: "Car interior cleaning in Ajman City — seats, leather, carpets and vents cleaned at your home. Ajman pricing on WhatsApp.",
  },
  'abu-dhabi-abu-dhabi-city-car-interior-detailing': {
    intro: "From Corniche apartments to villas around Muroor and Hamdan Street, Abu Dhabi families rely on their cars every day — and the cabin collects dust, food and sun damage fast. Our car interior cleaning in Abu Dhabi City deep-cleans fabric seats, cleans and conditions leather, extracts carpets and mats, and details the dashboard and vents, all at your parking. Large family SUVs and 7-seaters are welcome; tell us the model for an accurate quote.",
    metaDescription: "Car interior cleaning in Abu Dhabi City — seats, leather, carpets and vents for family cars and SUVs, at your doorstep. WhatsApp quote.",
  },
}
