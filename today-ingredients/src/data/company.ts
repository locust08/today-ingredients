/** Company contact details shown in the footer and on the Contact Us page. */
const address = '110-120, Jalan Sungai Keramat 3, Taman Klang Utama, Batu 5, Off Jalan Kapar, 42100 Klang, Selangor Darul Ehsan, Malaysia.';

export const company = {
  name: 'Today Ingredients Sdn. Bhd.',
  registration: '0180913K / 198901003606',
  address,
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Today Ingredients Sdn Bhd, ${address}`)}`,
  email: 'today@today.com.my',
  phone: '+603-3291 4843',
  phoneHref: '+60332914843',
};
