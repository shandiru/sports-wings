// Site-wide business details. Only confirmed public details are included.
export const site = {
  name: 'Sports Wings Private Limited',
  short: 'Sports Wings',
  currency: 'Rs.',
  placeholderPhotos: false, // Use illustrations until product photography is verified.
  whatsapp: '',
  phone: '',
  email: '',
  address: ['Colombo, Sri Lanka'],
  hours: [],
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sports+Wings+Colombo',
  social: {},
};

// Sample bulk pricing for clubs and schools (per full kit).
export const kitTiers = [
  { qty: '10 to 24 kits', price: 6900, note: 'Shirt and trousers, one colour way' },
  { qty: '25 to 59 kits', price: 6200, note: 'Adds player names and numbers' },
  { qty: '60 kits or more', price: 5600, note: 'Adds training tops and caps' },
];

// The four things we check on every bat.
export const batGuide = [
  { title: 'Willow grade', text: 'Grade 1 has the cleanest face and the most even grain. Grade 3 and 4 play well and cost far less. Kashmir willow is the right start for juniors and tape-ball.' },
  { title: 'Weight', text: 'Most adult bats sit between 1,100 and 1,250 g. Pick the heaviest bat you can lift and swing without your top hand dropping.' },
  { title: 'Pick-up', text: 'Pick-up is where the weight feels centred. A high pick-up suits quick hands and front-foot players. A low pick-up gives power through the ball.' },
  { title: 'Handle', text: 'Short handle for players under about 5 ft 9 in. Long handle if you are taller or want more leverage. Oval handles are the most common.' },
];
