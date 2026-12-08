// SEO ki saari settings — browser (useSeo) aur build (vite.config.js) dono yahi file use karte hain.
import { hotel, rooms, images, faqs } from './hotel.js';
import { posts } from './blog.js';

export const SITE_URL = 'https://hotelpakheritage.com';
export const GOOGLE_SITE_VERIFICATION = 'vc5U-UxsJaY1YeOResLDM-5QlLSBWkTo52HcjEtPTwM';
export const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;
export const LOGO = `${SITE_URL}/logo-512.png`;

export const absUrl = (path = '/') => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path === '/' ? '/' : path.replace(/\/$/, '')}`);

export const formatTitle = (title) =>
  title ? `${title} | ${hotel.name}, Lahore` : `${hotel.name} | Hotel on Davis Road, Lahore`;

export const DEFAULT_DESCRIPTION = `${hotel.name} & ${hotel.restaurant} — comfortable rooms and authentic Lahori cuisine at 28 Davis Road, Garhi Shahu, Lahore. Call ${hotel.phone} or WhatsApp ${hotel.mobile}.`;

// ---------- Structured data (schema.org) ----------
export const hotelSchema = {
  '@context': 'https://schema.org',
  '@type': 'Hotel',
  '@id': `${SITE_URL}/#hotel`,
  name: hotel.name,
  url: `${SITE_URL}/`,
  logo: LOGO,
  image: [DEFAULT_IMAGE, images.hero[0]],
  description: DEFAULT_DESCRIPTION,
  telephone: ['+92-42-36297979', '+92-309-3332552'],
  email: hotel.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '28 Davis Road, Garhi Shahu',
    addressLocality: 'Lahore',
    addressRegion: 'Punjab',
    postalCode: '54000',
    addressCountry: 'PK',
  },
  sameAs: Object.values(hotel.social).filter(Boolean),
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hotel.mapQuery)}`,
  checkinTime: '12:00',
  checkoutTime: '12:00',
  currenciesAccepted: 'PKR',
  paymentAccepted: 'Cash, Credit Card, Bank Transfer',
  starRating: { '@type': 'Rating', ratingValue: '2' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: String(hotel.googleRating),
    reviewCount: String(hotel.googleReviews),
    bestRating: '5',
  },
  amenityFeature: ['Free Wi-Fi', 'Air Conditioning', '24-hour Front Desk', 'Restaurant', 'Room Service', 'Parking', 'Laundry', 'Airport Shuttle'].map(
    (name) => ({ '@type': 'LocationFeatureSpecification', name, value: true }),
  ),
  containsPlace: { '@type': 'Restaurant', name: hotel.restaurant, servesCuisine: ['Pakistani', 'Mughlai'] },
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: hotel.name,
  url: `${SITE_URL}/`,
  publisher: { '@id': `${SITE_URL}/#hotel` },
};

const breadcrumb = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: absUrl(it.path),
  })),
});

// ---------- Har page ki SEO info ----------
const staticPages = [
  { path: '/', title: '', description: DEFAULT_DESCRIPTION, priority: '1.0', changefreq: 'weekly' },
  {
    path: '/about',
    title: 'About Us',
    description: `Learn about ${hotel.name} — comfortable rooms, 24/7 service and ${hotel.restaurant} on Davis Road, Lahore, minutes from the Walled City.`,
    image: images.banners.about,
    crumbs: [{ name: 'About', path: '/about' }],
  },
  {
    path: '/rooms',
    title: 'Rooms & Rates',
    description: `Standard, Deluxe and Family rooms at ${hotel.name}, Lahore. Air-conditioned rooms with free Wi-Fi and attached bathrooms. Book direct for the best rates.`,
    image: images.banners.rooms,
    crumbs: [{ name: 'Rooms', path: '/rooms' }],
    priority: '0.9',
  },
  {
    path: '/restaurant',
    title: hotel.restaurant,
    description: `${hotel.restaurant} at ${hotel.name}, Lahore — authentic Pakistani and Mughlai cuisine, breakfast, lunch and dinner on Davis Road.`,
    image: images.banners.restaurant,
    crumbs: [{ name: 'Restaurant', path: '/restaurant' }],
    priority: '0.8',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Restaurant',
      name: hotel.restaurant,
      url: absUrl('/restaurant'),
      image: images.banners.restaurant,
      telephone: '+92-42-36297979',
      servesCuisine: ['Pakistani', 'Mughlai'],
      address: hotelSchema.address,
      containedInPlace: { '@id': `${SITE_URL}/#hotel` },
    },
  },
  {
    path: '/gallery',
    title: 'Gallery',
    description: `Photos of the rooms, dining and spaces at ${hotel.name}, Davis Road, Lahore.`,
    image: images.banners.gallery,
    crumbs: [{ name: 'Gallery', path: '/gallery' }],
    priority: '0.6',
  },
  {
    path: '/blog',
    title: 'Lahore Travel Blog',
    description: `Lahore travel guides, food tips and heritage stories from ${hotel.name}.`,
    image: images.banners.blog,
    crumbs: [{ name: 'Blog', path: '/blog' }],
    priority: '0.7',
    changefreq: 'weekly',
  },
  {
    path: '/contact',
    title: 'Contact & Booking',
    description: `Book your stay at ${hotel.name}, 28 Davis Road, Lahore. Call ${hotel.phone} or ${hotel.mobile}, WhatsApp ${hotel.mobile}, or email ${hotel.email}.`,
    image: images.banners.contact,
    crumbs: [{ name: 'Contact', path: '/contact' }],
    priority: '0.9',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  },
];

const roomPages = rooms.map((r) => ({
  path: `/rooms/${r.slug}`,
  title: r.name,
  description: `${r.name} at ${hotel.name}, Lahore. ${r.desc} Sleeps up to ${r.guests} guests, ${r.bed.toLowerCase()}.`,
  image: r.images[0],
  crumbs: [{ name: 'Rooms', path: '/rooms' }, { name: r.name, path: `/rooms/${r.slug}` }],
  priority: '0.8',
  schema: {
    '@context': 'https://schema.org',
    '@type': 'HotelRoom',
    name: r.name,
    description: r.desc,
    url: absUrl(`/rooms/${r.slug}`),
    image: r.images,
    bed: { '@type': 'BedDetails', typeOfBed: r.bed },
    occupancy: { '@type': 'QuantitativeValue', maxValue: r.guests },
    amenityFeature: r.allAmenities.map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
    containedInPlace: { '@id': `${SITE_URL}/#hotel` },
  },
}));

const postPages = posts.map((p) => ({
  path: `/blog/${p.slug}`,
  title: p.title,
  description: p.excerpt,
  image: p.cover,
  type: 'article',
  published: p.date,
  crumbs: [{ name: 'Blog', path: '/blog' }, { name: p.title, path: `/blog/${p.slug}` }],
  priority: '0.6',
  lastmod: p.date,
  schema: {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.excerpt,
    image: p.cover,
    datePublished: p.date,
    dateModified: p.date,
    articleSection: p.category,
    mainEntityOfPage: absUrl(`/blog/${p.slug}`),
    author: { '@type': 'Organization', name: hotel.name, url: `${SITE_URL}/` },
    publisher: { '@type': 'Organization', name: hotel.name, logo: { '@type': 'ImageObject', url: LOGO } },
  },
}));

export const pages = [...staticPages, ...roomPages, ...postPages];

export const getPage = (path) => pages.find((p) => p.path === (path.replace(/\/$/, '') || '/'));

// Page ka JSON-LD (breadcrumb + page ka apna schema)
export const pageSchemas = (page) => {
  if (!page) return [];
  const out = [];
  if (page.crumbs) out.push(breadcrumb(page.crumbs));
  if (page.schema) out.push(page.schema);
  return out;
};
