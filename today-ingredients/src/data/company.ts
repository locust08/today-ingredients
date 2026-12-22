/** Company contact details shown in the footer and on the Contact Us page. */
// BugHerd #84, #85 (22 December 2026): address and phone as given by the client.
const postal = {
  street: 'No.6, Lorong Sungai Puloh 7/KU6, Kawasan Perindustrian Sungai Puloh',
  postcode: '42200',
  city: 'Klang',
  state: 'Selangor',
};
const address = `${postal.street}, ${postal.postcode} ${postal.city}, ${postal.state} Darul Ehsan, Malaysia.`;

export const company = {
  name: 'Today Ingredients Sdn. Bhd.',
  registration: '0180913K / 198901003606',
  address,
  postal,
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Today Ingredients Sdn Bhd, ${address}`)}`,
  email: 'today@today.com.my',
  phone: '+603-3291 0386',
  phoneHref: '+60332910386',
};
