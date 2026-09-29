import { img } from './hotel';

// Blog posts. Naya post add karne ke liye isi array mein ek object daal dein.
// body blocks: { h2: '...' } heading · { p: '...' } paragraph · { ul: ['...', '...'] } list
// TODO: cover photos placeholder hain — Lahore ki apni/licensed photos lagayein

export const posts = [
  {
    slug: 'walled-city-lahore-guide',
    title: 'A First-Timer’s Guide to the Walled City of Lahore',
    excerpt: 'Gates, bazaars, havelis and mosques — how to spend a perfect day exploring old Lahore from our Davis Road address.',
    category: 'Travel Guide',
    date: '2026-09-10',
    readTime: 6,
    cover: img('photo-1559329007-40df8a9345d8', 1600),
    body: [
      { p: 'Old Lahore is one of South Asia’s great historic cities. Behind its gates lie narrow lanes, centuries-old mosques and bazaars that have traded for generations. From Hotel Pak Heritage it is a short drive away, which makes it easy to explore at your own pace and return to a comfortable room at the end of the day.' },
      { h2: 'Start early at Delhi Gate' },
      { p: 'Mornings are cooler and the lanes are quieter. Enter through Delhi Gate and follow the restored Shahi Guzargah (Royal Trail), the route Mughal processions once took towards the fort.' },
      { h2: 'Places you shouldn’t miss' },
      { ul: [
        'Wazir Khan Mosque — famous for its intricate tile work and frescoes, built in the 17th century during Shah Jahan’s reign.',
        'Shahi Hammam — a restored Mughal-era bath house just inside Delhi Gate.',
        'Lahore Fort — a UNESCO World Heritage Site with the celebrated Sheesh Mahal (Palace of Mirrors).',
        'Badshahi Mosque — one of the largest mosques of the Mughal era, facing the fort across the Hazuri Bagh.',
      ] },
      { h2: 'Practical tips' },
      { ul: [
        'Wear comfortable shoes — you will walk a lot on uneven streets.',
        'Dress modestly, especially when visiting mosques.',
        'Keep small change for rickshaws, tea and entry tickets.',
        'Ask our front desk to arrange a car or a local guide for the day.',
      ] },
      { p: 'After a day in the old city, come back for dinner at Shahjahan Restaurant — a fitting end to a Mughal-themed day.' },
    ],
  },
  {
    slug: 'lahore-food-guide',
    title: 'What to Eat in Lahore: A Food Lover’s Checklist',
    excerpt: 'From halwa puri breakfasts to late-night karahi, here are the dishes every visitor to Lahore should try at least once.',
    category: 'Food',
    date: '2026-08-22',
    readTime: 5,
    cover: img('photo-1585937421612-70a008356fbe', 1600),
    body: [
      { p: 'They say Lahoris live to eat — and after one visit, you will understand why. The city’s food is rich, generous and deeply tied to its history. Here is a checklist to make sure you taste the best of it.' },
      { h2: 'Breakfast like a Lahori' },
      { ul: [
        'Halwa puri with chanay — the classic weekend breakfast.',
        'Nihari — slow-cooked beef stew, best with fresh naan.',
        'Lassi — thick, sweet or salty, served in tall glasses.',
      ] },
      { h2: 'Lunch and dinner favourites' },
      { ul: [
        'Karahi — mutton or chicken cooked in a wok with tomatoes, green chillies and ginger.',
        'Biryani — fragrant rice layered with spiced meat.',
        'Seekh kabab and tikka — charcoal grilled and best eaten hot.',
        'Paye — a hearty trotter curry, a winter speciality.',
      ] },
      { h2: 'Try it at Shahjahan Restaurant' },
      { p: 'You don’t have to go far for authentic flavours. Shahjahan Restaurant at Hotel Pak Heritage serves Pakistani and Mughlai favourites prepared the Lahori way — open to hotel guests and visitors alike.' },
    ],
  },
  {
    slug: 'mughal-lahore-shah-jahan',
    title: 'Shah Jahan’s Lahore: The Mughal Legacy Behind Our Restaurant’s Name',
    excerpt: 'Why is our restaurant named after Shah Jahan? A short look at the emperor who left some of Lahore’s most beautiful monuments.',
    category: 'Heritage',
    date: '2026-07-30',
    readTime: 4,
    cover: img('photo-1517248135467-4c7edcad34c4', 1600),
    body: [
      { p: 'Shah Jahan, the Mughal emperor best known for the Taj Mahal, was born in Lahore in 1592. The city held a special place in his reign, and several of its most admired monuments were built or expanded in his time.' },
      { h2: 'Monuments from his era' },
      { ul: [
        'Shalimar Gardens — terraced Mughal gardens with fountains and water channels, now a UNESCO World Heritage Site.',
        'Wazir Khan Mosque — commissioned by his governor, famous for its colourful tile mosaics.',
        'Additions to Lahore Fort — including the Sheesh Mahal and the Naulakha Pavilion.',
      ] },
      { h2: 'A name that means hospitality' },
      { p: 'The Mughal court was famous for its generous table and refined hospitality. We named Shahjahan Restaurant in that spirit — rich flavours, warm service and a sense of occasion, right in the heart of Lahore.' },
    ],
  },
  {
    slug: 'business-trip-lahore-tips',
    title: '7 Tips for a Smooth Business Trip to Lahore',
    excerpt: 'Travelling to Lahore for work? Here’s how to plan your stay, get around the city and make the most of your time.',
    category: 'Travel Tips',
    date: '2026-07-12',
    readTime: 4,
    cover: img('photo-1631049307264-da0ec9d70304', 1600),
    body: [
      { p: 'Lahore is Pakistan’s cultural capital and a busy centre for trade and business. A little planning goes a long way in making your trip productive and stress-free.' },
      { h2: 'Our top tips' },
      { ul: [
        'Choose a central hotel — Davis Road keeps Mall Road, Gulberg and the Railway Station within easy reach.',
        'Book airport pickup in advance so a car is waiting when you land.',
        'Use ride-hailing apps for short trips around the city.',
        'Avoid peak traffic hours (8–10 AM and 5–8 PM) for important meetings.',
        'Keep your CNIC or passport handy — hotels require it at check-in.',
        'Carry some cash — many smaller shops still prefer it.',
        'Plan a free evening for the Walled City or a food street dinner.',
      ] },
      { p: 'Message us on WhatsApp before you arrive and our team will help with pickup, early check-in requests and restaurant reservations.' },
    ],
  },
];

export const formatDate = (iso) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
