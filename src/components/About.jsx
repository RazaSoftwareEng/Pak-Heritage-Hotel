import { Star, MapPin, Clock, UtensilsCrossed } from 'lucide-react';
import { hotel, images } from '../data/hotel';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

const stats = [
  { icon: Star, value: `${hotel.googleRating}★`, label: 'Google rating' },
  { icon: MapPin, value: `${(Math.floor(hotel.googleReviews / 100) * 100).toLocaleString()}+`, label: 'Guest reviews' },
  { icon: Clock, value: '24/7', label: 'Front desk' },
  { icon: UtensilsCrossed, value: 'In-house', label: 'Restaurant' },
];

export default function About({ showLink = false }) {
  return (
    <section className="section about jaali" id="about">
      <div className="container about-grid">
        <Reveal className="about-media">
          <div className="arch arch-lg">
            <img src={images.about} alt="Guest room at Hotel Pak Heritage" loading="lazy" />
          </div>
          <div className="arch arch-sm">
            <img src={images.aboutSmall} alt="Dining at Shahjahan Restaurant" loading="lazy" />
          </div>
          <div className="about-badge">
            <strong>Davis Road</strong>
            <span>Central Lahore</span>
          </div>
        </Reveal>

        <div className="about-copy">
          <Reveal>
            <span className="eyebrow">Welcome to {hotel.name}</span>
            <h2>A warm Lahori welcome, <em>the heritage way</em></h2>
            <span className="ornament left" aria-hidden="true"><i /> ✦ <i /></span>
          </Reveal>
          <Reveal delay={100}>
            <p>
              Set on Davis Road in Garhi Shahu, {hotel.name} places you close to everything that makes Lahore
              unforgettable — the Walled City, the Railway Station, Mall Road and the city’s great Mughal monuments.
            </p>
            <p>
              Our rooms are clean, comfortable and thoughtfully kept, our staff are here around the clock, and{' '}
              {hotel.restaurant} brings the rich flavours of Lahore to your table every day.
            </p>
          </Reveal>
          <Reveal delay={200} className="stats">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="stat">
                <Icon size={20} />
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </Reveal>
          {showLink && (
            <Reveal delay={260}>
              <Link to="/about" className="text-link">Our story <ArrowRight size={16} /></Link>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
