import type { ComboExtra } from './comboExtras'

/**
 * Extras for combo pages added Oct 2026: car services in lower-competition
 * sub-areas, Palm Jumeirah floor care, and 10 older combos restored because
 * Search Console still showed impressions for them after they were pruned.
 * No prices or unverifiable claims — quotes are confirmed on WhatsApp.
 */
export const COMBO_EXTRAS_V2: Record<string, ComboExtra> = {
  'dubai-palm-jumeirah-floor-cleaning': {
    headline: 'Salt film off marble and limestone — frond villas and Shoreline apartments, room by room.',
    focus: [
      'Stone type checked first, so limestone is never scrubbed like porcelain.',
      'Low-speed rotary scrubbing and wet-vac rinse to lift the dull salt film.',
      'Honest advice when the floor needs polishing rather than more cleaning.',
    ],
    faqs: [
      { question: 'Why do my Palm floors look dull again a few days after mopping?', answer: 'Sea air leaves a fine salt film that a mop spreads around instead of removing. Machine scrubbing with a proper rinse takes the film off rather than redistributing it.' },
      { question: 'Can you clean the terrace and pool deck too?', answer: 'Yes. Outdoor stone and tiles can be added to the same visit; tell us the rough area when you send photos.' },
      { question: 'Do you need a gate pass for the fronds?', answer: 'Often yes. Send us your frond and villa number and we share team details so security can register the visit.' },
    ],
  },

  /* ---------------- CAR INTERIOR ---------------- */
  'dubai-jlt-car-interior-detailing': {
    headline: 'Coffee, sand and dust out of your cabin while the car sits in the JLT tower car park.',
    focus: [
      'Fabric seats shampooed or leather cleaned and conditioned.',
      'Carpets and mats extracted, vents and dashboard detailed.',
      'Done during office hours for DMCC workers.',
    ],
    faqs: [
      { question: 'Can you clean my car while I am at work in JLT?', answer: 'Yes, if the car park allows it. Leave the key with reception or security and we send photos when finished.' },
      { question: 'How long until the seats are dry?', answer: 'Fabric seats usually need a few hours to dry fully; leaving windows slightly open or AC running helps.' },
      { question: 'Can you remove coffee stains from fabric seats?', answer: 'Most coffee stains come out or fade a lot with pre-treatment and extraction. Older stains may not disappear completely; we tell you honestly.' },
    ],
  },
  'sharjah-sharjah-city-car-interior-detailing': {
    headline: 'School runs and long commutes leave their mark — deep interior cleaning at your Sharjah door.',
    focus: [
      'Hot-water extraction for fabric seats and carpets.',
      'Leather cleaned and conditioned against heat damage.',
      'Child seats and the back row given extra attention.',
    ],
    faqs: [
      { question: 'Can you clean children’s car seats?', answer: 'Yes, fabric child seats can usually be cleaned. Let us know how many when booking.' },
      { question: 'Do you clean 7-seater family cars?', answer: 'Yes. Tell us the model so we quote for all three rows.' },
      { question: 'How do I get a price?', answer: 'Send your car type and a photo of the seats on WhatsApp.' },
    ],
  },
  'ajman-ajman-city-car-interior-detailing': {
    headline: 'Heat-dried leather and dusty carpets refreshed where your car is parked in Ajman.',
    focus: [
      'Leather cleaned and conditioned so it stops cracking.',
      'Carpets and mats extracted to remove deep dust.',
      'Dashboard, vents and door panels detailed.',
    ],
    faqs: [
      { question: 'My leather seats feel dry and stiff — can you help?', answer: 'Cleaning and conditioning usually improves the feel a lot. Cracks that are already there cannot be repaired by cleaning.' },
      { question: 'Can you remove sand from the carpets?', answer: 'Yes, carpets and mats are vacuumed and extracted to lift embedded sand and dust.' },
      { question: 'Where do you do the work?', answer: 'At your home or office parking in Ajman.' },
    ],
  },
  'abu-dhabi-abu-dhabi-city-car-interior-detailing': {
    headline: 'Big family SUVs welcome — full interior cleaning at your Abu Dhabi parking.',
    focus: [
      'Corniche apartments, Muroor and Hamdan Street areas covered.',
      'All rows of 7-seaters cleaned, including the boot.',
      'Fabric extraction, leather care, vents and dashboard.',
    ],
    faqs: [
      { question: 'Do you clean the third row and boot?', answer: 'Yes, on 7-seaters all rows and the boot are included. Tell us the model for an accurate quote.' },
      { question: 'Can you clean the car in a building basement?', answer: 'Usually yes; share your building and parking details when booking.' },
      { question: 'Can I add odour removal?', answer: 'Yes, AC vent and odour treatment can be added to the same visit.' },
    ],
  },

  /* ---------------- RESTORED (still had impressions after pruning) ---------------- */
  'sharjah-al-qasimia-sofa-cleaning': {
    headline: 'Quick, tidy sofa cleaning for busy Al Qasimia apartment buildings.',
    focus: [
      'Compact kit that fits older building lifts and narrow corridors.',
      'Pre-treatment for food and tea stains before extraction.',
      'Fabric usable again the same day in most cases.',
    ],
    faqs: [
      { question: 'Can you clean a sofa in a small Al Qasimia flat?', answer: 'Yes. The equipment is compact and we work in place, without moving the sofa out.' },
      { question: 'Do you clean majlis-style floor seating?', answer: 'Yes, majlis cushions and floor seating can be cleaned. Send a photo for a quote.' },
      { question: 'When can we sit on it again?', answer: 'Usually the same day once it has dried; we advise on drying when we finish.' },
    ],
  },
  'sharjah-al-qasimia-carpet-cleaning': {
    headline: 'Rugs and wall-to-wall carpets in central Sharjah, cleaned without leaving them damp.',
    focus: [
      'Dry vacuum first to remove grit before any water is used.',
      'Hot-water extraction matched to the carpet fibre.',
      'Fast drying so rooms are usable again quickly.',
    ],
    faqs: [
      { question: 'Do you clean hand-made rugs?', answer: 'Yes, with a gentler method. Send a photo so we can check the material first.' },
      { question: 'Can you remove old stains?', answer: 'Many come out or fade a lot; some older stains are permanent. We tell you honestly before starting.' },
      { question: 'Is parking a problem in Al Qasimia?', answer: 'Sometimes. Tell us your building and we plan where the team can park.' },
    ],
  },
  'sharjah-al-majaz-carpet-cleaning': {
    headline: 'Lake-side Al Majaz apartments — carpets cleaned and dried before the humidity sets in.',
    focus: [
      'Extra extraction passes to keep moisture low.',
      'Odour check for carpets near balconies and windows.',
      'Tower parking and lift access planned in advance.',
    ],
    faqs: [
      { question: 'My carpet smells musty near the balcony — can you fix it?', answer: 'Deep extraction usually removes what causes the smell. Thorough drying matters, so we leave the room well ventilated.' },
      { question: 'Can you clean carpets in an office in Al Majaz?', answer: 'Yes, office carpets can be done after hours.' },
      { question: 'How do I get a quote?', answer: 'Send a photo and the rough size on WhatsApp.' },
    ],
  },
  'abu-dhabi-abu-dhabi-city-villa-deep-cleaning': {
    headline: 'Full villa deep cleans across Abu Dhabi island — top floor to majlis.',
    focus: [
      'Room-by-room plan agreed before the team starts.',
      'Kitchens, bathrooms and AC grilles given the most time.',
      'Move-in and move-out cleans for tenancy handovers.',
    ],
    faqs: [
      { question: 'How many cleaners come for a villa?', answer: 'It depends on the villa size and condition; we tell you the team size with the quote.' },
      { question: 'Do you clean the majlis and outdoor areas?', answer: 'Yes, they can be included. Mention them when you send details.' },
      { question: 'Can you clean before we move in?', answer: 'Yes, move-in cleans are common. Share the date and we plan the visit.' },
    ],
  },
  'abu-dhabi-baniyas-carpet-cleaning': {
    headline: 'Carpets that have been down for years in Baniyas villas, lifted back to life.',
    focus: [
      'Fibre and condition checked before choosing the method.',
      'Steam extraction or low-moisture cleaning as needed.',
      'Baniyas and Baniyas North both covered.',
    ],
    faqs: [
      { question: 'Can very old carpets be cleaned safely?', answer: 'Usually yes; we pick a gentler method for worn or delicate carpets.' },
      { question: 'Do you also clean sofas in the same visit?', answer: 'Yes, sofa cleaning can be added.' },
      { question: 'How do I get a price?', answer: 'Send photos and rough room sizes on WhatsApp.' },
    ],
  },
  'umm-al-quwain-al-salamah-carpet-cleaning': {
    headline: 'Family-home carpets in Al Salamah, cleaned at your door at UAQ prices.',
    focus: [
      'Large living-room carpets and rugs in villas.',
      'Pre-treatment for everyday spills and foot traffic.',
      'Quick drying so the family can use the room again.',
    ],
    faqs: [
      { question: 'Do you clean majlis carpets?', answer: 'Yes, majlis carpets and rugs are common jobs here.' },
      { question: 'Can you come at the weekend?', answer: 'Weekend slots are often available; book a few days ahead.' },
      { question: 'How is the price set?', answer: 'From photos and rough sizes, confirmed on WhatsApp before the visit.' },
    ],
  },
  'abu-dhabi-khalifa-city-carpet-cleaning': {
    headline: 'Big villa carpets and kids’ rooms in Khalifa City, deep cleaned in one visit.',
    focus: [
      'Whole-villa carpet jobs planned room by room.',
      'Child- and pet-friendly products on request.',
      'Stairs and landings included when needed.',
    ],
    faqs: [
      { question: 'Can you clean stair carpets?', answer: 'Yes, stairs and landings can be included.' },
      { question: 'Is the cleaning safe with children at home?', answer: 'Tell us when booking and we use suitable products and advise when rooms are ready.' },
      { question: 'Can you do sofas on the same day?', answer: 'Yes, add sofa cleaning to the booking.' },
    ],
  },
  'abu-dhabi-mohamed-bin-zayed-city-sofa-cleaning': {
    headline: 'MBZ City sofas — from family L-shapes to majlis sets — cleaned in your home.',
    focus: [
      'Large sectional and majlis seating cleaned on site.',
      'Fabric test before any product is used.',
      'Leather sofas cleaned and conditioned.',
    ],
    faqs: [
      { question: 'Can you clean a big L-shaped sofa?', answer: 'Yes. Send a photo so we quote for the right size.' },
      { question: 'Do you clean majlis seating in MBZ?', answer: 'Yes, majlis cushions and back rests can be cleaned in place.' },
      { question: 'How soon can you come?', answer: 'Often within a day or two; same-day is sometimes possible.' },
    ],
  },
  'ajman-ajman-city-villa-deep-cleaning': {
    headline: 'Villa deep cleaning in Ajman City — move-in, move-out or a full seasonal reset.',
    focus: [
      'Kitchens and bathrooms deep cleaned and degreased.',
      'Windows, AC grilles and skirting boards included.',
      'Ajman pricing, confirmed before the visit.',
    ],
    faqs: [
      { question: 'Do you clean empty villas before move-in?', answer: 'Yes, empty-villa cleans are common; share the date and villa size.' },
      { question: 'Can you include sofa or carpet cleaning?', answer: 'Yes, they can be added to the same booking.' },
      { question: 'How long does a villa deep clean take?', answer: 'It depends on size and condition; we give a time estimate with the quote.' },
    ],
  },
  'ajman-al-rashidiya-carpet-cleaning': {
    headline: 'From one rug to a whole villa — carpets in Al Rashidiya cleaned and dried fast.',
    focus: [
      'Same process for apartments and villa compounds.',
      'Embedded stains pre-treated before extraction.',
      'Speed-drying so carpets are usable the same day.',
    ],
    faqs: [
      { question: 'Do you clean carpets in villa compounds?', answer: 'Yes. Share the compound name and any entry rules.' },
      { question: 'Can you take a rug away for cleaning?', answer: 'Most rugs are cleaned on site. Ask us if your rug needs special care.' },
      { question: 'How do I book?', answer: 'Send photos and your location on WhatsApp.' },
    ],
  },
}
