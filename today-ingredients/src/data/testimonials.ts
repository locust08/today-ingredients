/**
 * Default testimonials (from the Figma draft testimonial cards 4006:1078/1087/1096).
 * EmDash "testimonials" collection is the source of truth at runtime; this list seeds it
 * and is used only when the CMS has no published testimonials.
 */
export type Testimonial = { quote: string; name: string; role: string; company: string; order: number };

export const testimonials: Testimonial[] = [
  {
    order: 1,
    quote: 'We swapped our imported Japanese panko to Today Ingredients three years ago. The crispness holds up much longer in the delivery container, and we’ve reduced oil absorption costs significantly.',
    name: 'Chef Kenji Wong',
    role: 'Culinary Director',
    company: 'Katsu-Ya Restaurant Group, KL',
  },
  {
    order: 2,
    quote: 'For high-volume chicken nugget processing, batch uniformity is critical. Today Ingredients consistently hits the exact moisture and particle size specs we require. Zero line blockages in 18 months.',
    name: 'Hj. Ahmad Ridzuan',
    role: 'Plant Manager',
    company: 'Dinar Food Processing Sdn Bhd',
  },
  {
    order: 3,
    quote: 'Their export logistics support is fantastic. Navigating customs with Halal compliance documentation is complex, but their regulatory team manages everything seamlessly for our Southeast Asian distribution.',
    name: 'Linus Sterling',
    role: 'Supply Chain Director',
    company: 'Indo-Asean Food Import Ltd',
  },
];
