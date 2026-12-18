import type { Service } from './services'

/**
 * Car services added Oct 2026 (client confirmed: AC & odour
 * sanitisation across all 7 emirates). Car wash is NOT offered (removed Dec 2026) — do not add it. Car polishing/ceramic is NOT offered — do not add it.
 * Car seat / interior cleaning already exists as 'car-interior-detailing'.
 * No prices are stated here on purpose — quotes are confirmed on WhatsApp.
 */
const ALL_EMIRATES = ['dubai', 'sharjah', 'abu-dhabi', 'ajman', 'ras-al-khaimah', 'fujairah', 'umm-al-quwain']

export const CAR_SERVICES: Service[] = [
  {
    id: 'car-ac-odor-sanitization',
    name: 'Car AC & Odor Sanitization',
    heroTitle: 'Car AC Vent Cleaning & Odor Removal UAE',
    heroSubtitle:
      'Musty smell when the AC starts? Smoke or pet odour that won’t go away? We clean and sanitise the cabin, vents and upholstery at your doorstep.',
    slug: 'car-ac-odor-sanitization',
    category: 'specialized',
    shortDescription:
      'Car AC vent cleaning, smoke and pet odour removal, and full cabin sanitisation at your home or office across the UAE.',
    fullDescription: `Where Car Smells Come From

In the UAE the car AC runs almost all year. Moisture collects in the system and on the vents, and dust and organic matter build up with it — which is why many cars smell musty for the first minutes after starting. Spilled drinks, food, smoke and pets add their own odours that soak into seats, carpets and the roof lining.

Cleaning, Not Covering

Air fresheners only mask the problem. We clean the sources: vents and accessible AC parts, seats and carpets, and the roof lining, then sanitise the cabin. The goal is a car that smells of nothing at all.

Smoke and Pet Odour

Smoke and pet smells sit deep in fabric and foam. These jobs combine interior deep cleaning with odour treatment, and heavy cases can need more than one treatment. We tell you honestly what to expect.

Good After Illness or a Used-Car Purchase

Cabin sanitisation is also popular after someone in the family has been unwell, or after buying a used car whose history you don't know.

At Your Doorstep in All 7 Emirates

The work is done where the car is parked — home, building parking or office — anywhere in the UAE. Book on WhatsApp with your car type and what the smell is like.`,
    contentSections: [
      { headingLevel: 'h2', heading: 'Is it the AC or the seats?', text: 'If the smell appears when the AC starts, the source is usually in the vents or system. If it is there all the time, it is usually in the upholstery or carpets. Many cars need both cleaned.' },
      { headingLevel: 'h3', heading: 'Cabin air filter', text: 'A blocked cabin filter makes smells and dust worse. We check it and tell you if it needs replacing.' },
    ],
    benefits: [
      'AC vent cleaning and sanitisation',
      'Smoke odour treatment',
      'Pet hair and pet odour removal',
      'Seats, carpets and roof lining cleaned at the source',
      'Full cabin sanitisation',
      'Cabin filter check',
      'At your home or office',
      'All 7 emirates covered',
    ],
    process: [
      'Ask about the smell and when it appears',
      'Vacuum and remove loose debris',
      'Vent and accessible AC area cleaning',
      'Upholstery and carpet cleaning where the smell sits',
      'Cabin sanitisation and odour treatment',
      'Air-out and smell check with you',
    ],
    faqs: [
      { question: 'Why does my car smell when I turn on the AC?', answer: 'Usually moisture and dust build up in the vents and AC system. Cleaning and sanitising those areas typically removes the musty smell.' },
      { question: 'Can you remove cigarette smell from a car?', answer: 'In most cases the smell can be removed or greatly reduced by cleaning the upholstery and treating the cabin. Heavy smoke cars may need more than one treatment.' },
      { question: 'Is the treatment safe for children and pets?', answer: 'We air the car out after treatment and tell you when it is ready to use. Let us know about anyone with allergies when booking.' },
      { question: 'Do you replace the cabin air filter?', answer: 'We check it and tell you if it needs replacing. Let us know if you want us to arrange the filter.' },
    ],
    images: ['/images/car-services/car-ac-vent-cleaning-odor-removal.webp', '/images/car/car-interior-steering-wipe.webp'],
    availableInEmirates: ALL_EMIRATES,
  },
]
