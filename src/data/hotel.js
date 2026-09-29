// Saara website content yahin se control hota hai.
// Client se confirm hone par values badal dein. "TODO" wali cheezein zaroor verify karein.

export const img = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const DEMO_MODE = true; // true = sample content par "Demo" label dikhega

export const hotel = {
  name: 'Hotel Pak Heritage',
  restaurant: 'Shahjahan Restaurant',
  tagline: 'Heritage Hospitality in the Heart of Lahore',
  phone: '(042) 36297979',
  phoneHref: 'tel:+924236297979',
  whatsapp: '923000000000', // TODO: client ka WhatsApp number (country code ke saath, bina +)
  email: 'info@hotelpakheritage.com', // TODO: confirm
  address: '28 Davis Road, Garhi Shahu, Lahore 54000',
  mapQuery: 'Hotel Pak Heritage, 28 Davis Road, Garhi Shahu, Lahore',
  googleRating: 3.9,
  googleReviews: 1504,
  googleUrl: 'https://www.google.com/search?q=Hotel+Pak+Heritage+Lahore',
  reception: 'Open 24 hours, 7 days a week', // TODO: confirm
  social: {
    facebook: '', // TODO: links milne par daalein (khaali ho to icon nahi dikhega)
    instagram: '',
  },
};

// TODO: client se confirm karein
export const policies = [
  { label: 'Check-in', value: '12:00 PM onwards' },
  { label: 'Check-out', value: 'Until 12:00 PM' },
  { label: 'ID required', value: 'Original CNIC or passport for every adult guest' },
  { label: 'Payment', value: 'Cash, card and bank transfer' },
  { label: 'Cancellation', value: 'Please contact the front desk for our cancellation terms' },
  { label: 'Children', value: 'Children are welcome; extra bedding on request' },
];

// TODO: in sab ko client ki asli photos se replace karein (public/images/ mein daal kar '/images/xyz.jpg')
export const images = {
  hero: [img('photo-1611892440504-42a792e24d32'), img('photo-1590490360182-c33d57733427'), img('photo-1517248135467-4c7edcad34c4')],
  about: img('photo-1590490360182-c33d57733427', 1000),
  aboutSmall: img('photo-1414235077428-338989a2e8c0', 700),
  restaurant: img('photo-1517248135467-4c7edcad34c4'),
  // Har page ke upar wala banner
  banners: {
    about: img('photo-1590490360182-c33d57733427'),
    rooms: img('photo-1618773928121-c32242e63f39'),
    restaurant: img('photo-1517248135467-4c7edcad34c4'),
    gallery: img('photo-1611892440504-42a792e24d32'),
    blog: img('photo-1585937421612-70a008356fbe'),
    contact: img('photo-1631049307264-da0ec9d70304'),
  },
};

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Rooms', href: '/rooms' },
  { label: 'Restaurant', href: '/restaurant' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

// TODO: room types, rates, size aur amenities client se confirm karein
// slug = page ka URL (/rooms/standard-room)
export const rooms = [
  {
    slug: 'standard-room',
    name: 'Standard Room',
    desc: 'A calm, comfortable retreat with everything you need for a restful stay in Lahore.',
    about: [
      'Our Standard Room is designed for travellers who want a clean, quiet and comfortable base in central Lahore. Crisp linen, a comfortable double bed and a private attached bathroom make it easy to rest after a long day in the city.',
      'Ideal for solo travellers and couples visiting for business, family or sightseeing.',
    ],
    images: [img('photo-1631049307264-da0ec9d70304', 1400), img('photo-1618773928121-c32242e63f39', 1400), img('photo-1582719478250-c89cae4dc85b', 1400)],
    guests: 2,
    bed: 'Double bed',
    size: null, // e.g. '220 sq ft'
    price: null, // e.g. 8500  -> "From PKR 8,500"
    amenities: ['Air Conditioning', 'Free Wi-Fi', 'LED TV', 'Attached Bath'],
    allAmenities: ['Air Conditioning', 'Free Wi-Fi', 'LED TV', 'Attached Bathroom', 'Hot Water', 'Fresh Towels & Toiletries', 'Room Service', 'Daily Housekeeping', 'Wardrobe', 'Intercom'],
  },
  {
    slug: 'deluxe-room',
    name: 'Deluxe Room',
    desc: 'More space, warmer finishes and a cosy seating corner — ideal for business travellers.',
    about: [
      'The Deluxe Room offers extra space and a warmer, more refined feel. A king-size bed, a comfortable sofa seating corner and thoughtful touches make it our most popular choice.',
      'Perfect for business travellers and couples who want a little more room to relax.',
    ],
    images: [img('photo-1590490360182-c33d57733427', 1400), img('photo-1611892440504-42a792e24d32', 1400), img('photo-1618773928121-c32242e63f39', 1400)],
    guests: 2,
    bed: 'King bed',
    size: null,
    price: null,
    amenities: ['Air Conditioning', 'Free Wi-Fi', 'Sofa Seating', 'Room Service'],
    allAmenities: ['Air Conditioning', 'Free Wi-Fi', 'LED TV', 'Sofa Seating', 'Attached Bathroom', 'Hot Water', 'Fresh Towels & Toiletries', 'Room Service', 'Daily Housekeeping', 'Work Desk', 'Intercom'],
    featured: true,
  },
  {
    slug: 'family-room',
    name: 'Family Room',
    desc: 'Generous room for families visiting Lahore, with extra bedding and comfort.',
    about: [
      'Travelling with family? Our Family Room gives everyone space to settle in, with a double bed plus additional bedding and plenty of room for luggage.',
      'Close to the Walled City, Mall Road and the Railway Station — a convenient base for family trips to Lahore.',
    ],
    images: [img('photo-1618773928121-c32242e63f39', 1400), img('photo-1631049307264-da0ec9d70304', 1400), img('photo-1590490360182-c33d57733427', 1400)],
    guests: 4,
    bed: 'Double + Twin',
    size: null,
    price: null,
    amenities: ['Air Conditioning', 'Free Wi-Fi', 'Extra Beds', 'Room Service'],
    allAmenities: ['Air Conditioning', 'Free Wi-Fi', 'LED TV', 'Extra Beds', 'Attached Bathroom', 'Hot Water', 'Fresh Towels & Toiletries', 'Room Service', 'Daily Housekeeping', 'Intercom'],
  },
];

// TODO: asli menu se signature dishes aur timings
export const restaurant = {
  intro:
    'Named after the emperor who gave Lahore its most beautiful monuments, Shahjahan Restaurant serves rich Pakistani and Mughlai flavours in a warm, elegant setting — for hotel guests and Lahore alike.',
  timings: [
    { label: 'Breakfast', time: '7:00 AM – 11:00 AM' },
    { label: 'Lunch', time: '12:30 PM – 4:00 PM' },
    { label: 'Dinner', time: '7:00 PM – 11:30 PM' },
  ],
  dishes: [
    { name: 'Mutton Karahi', note: 'Slow-cooked in the Lahori style', image: img('photo-1565557623262-b51c2513a641', 600) },
    { name: 'Chicken Biryani', note: 'Fragrant basmati, house spice blend', image: img('photo-1631515243349-e0cb75fb8d3a', 600) },
    { name: 'Seekh Kabab', note: 'Charcoal grilled, served with naan', image: img('photo-1599487488170-d11ec9c172f0', 600) },
    { name: 'Butter Chicken', note: 'Creamy, smoky, a guest favourite', image: img('photo-1603894584373-5ac82b2ae398', 600) },
  ],
};

// TODO: client se confirm karein kaunsi facilities available hain
export const facilities = [
  { icon: 'Wifi', label: 'Free Wi-Fi' },
  { icon: 'Snowflake', label: 'Air Conditioning' },
  { icon: 'Clock', label: '24/7 Front Desk' },
  { icon: 'UtensilsCrossed', label: 'In-house Restaurant' },
  { icon: 'BellRing', label: 'Room Service' },
  { icon: 'Car', label: 'Parking' },
  { icon: 'Shirt', label: 'Laundry' },
  { icon: 'Plane', label: 'Airport Pickup' },
];

// TODO: distances approx hain — Google Maps se verify karein
export const nearby = [
  { name: 'Walled City of Lahore', dist: '4 km' },
  { name: 'Lahore Railway Station', dist: '3 km' },
  { name: 'Lahore Fort & Badshahi Mosque', dist: '5 km' },
  { name: 'Mall Road', dist: '3 km' },
  { name: 'Shalamar Gardens', dist: '6 km' },
  { name: 'Allama Iqbal Int’l Airport', dist: '12 km' },
];

export const gallery = [
  img('photo-1611892440504-42a792e24d32', 1200),
  img('photo-1517248135467-4c7edcad34c4', 1200),
  img('photo-1590490360182-c33d57733427', 1200),
  img('photo-1585937421612-70a008356fbe', 1200),
  img('photo-1631049307264-da0ec9d70304', 1200),
  img('photo-1559329007-40df8a9345d8', 1200),
  img('photo-1618773928121-c32242e63f39', 1200),
  img('photo-1414235077428-338989a2e8c0', 1200),
];

// SAMPLE reviews — pitch ke baad Google Business Profile se asli reviews copy karein
export const reviews = [
  { text: 'Excellent location near the old city. Staff were helpful and the rooms were clean and comfortable.', name: 'Guest review', place: 'Sample' },
  { text: 'The food at Shahjahan Restaurant was the highlight — the karahi was superb. Good value for money.', name: 'Guest review', place: 'Sample' },
  { text: 'Convenient for the railway station and Mall Road. Friendly front desk and quick room service.', name: 'Guest review', place: 'Sample' },
];

export const faqs = [
  { q: 'What are the check-in and check-out times?', a: 'Check-in is from 12:00 PM and check-out is until 12:00 PM. Early check-in is subject to availability.' },
  { q: 'Do you offer airport pickup?', a: 'Yes, airport and railway station pickup can be arranged on request. Please message us on WhatsApp with your arrival details.' },
  { q: 'Is breakfast included?', a: 'Breakfast packages are available. Please ask our front desk when booking.' },
  { q: 'Can non-guests dine at Shahjahan Restaurant?', a: 'Absolutely — the restaurant is open to everyone. Table reservations are recommended for dinner.' },
];
