import { hotel } from '../data/hotel';

export const waLink = (message = `Assalam o Alaikum, I'd like to enquire about a booking at ${hotel.name}.`) =>
  `https://wa.me/${hotel.whatsapp}?text=${encodeURIComponent(message)}`;

export const formatPKR = (n) => `PKR ${n.toLocaleString('en-PK')}`;
