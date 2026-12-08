import { useEffect, useState } from 'react';
import { Star, MapPin } from 'lucide-react';
import { hotel, images } from '../data/hotel';
import { Link } from 'react-router-dom';
import BookingBar from './BookingBar';
import Logo from './Logo';

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % images.hero.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero-slides" aria-hidden="true">
        {images.hero.map((src, i) => (
          <div key={src} className={`hero-slide ${i === active ? 'is-active' : ''}`} style={{ backgroundImage: `url(${src})` }} />
        ))}
      </div>
      <div className="hero-overlay" />

      <div className="container hero-content">
        <Logo size={84} className="hero-logo" />
        <p className="hero-eyebrow">
          <span className="hero-rating">
            <Star size={14} fill="currentColor" /> {hotel.googleRating} · {hotel.googleReviews.toLocaleString()} Google reviews
          </span>
        </p>
        <h1>
          Heritage Hospitality
          <em>in the Heart of Lahore</em>
        </h1>
        <p className="hero-sub">
          Comfortable rooms, warm service and the flavours of {hotel.restaurant} — minutes from the Walled City.
        </p>
        <p className="hero-address">
          <MapPin size={16} /> {hotel.address}
        </p>
        <div className="hero-cta">
          <Link to="/rooms" className="btn btn-accent">Explore Rooms</Link>
          <Link to="/restaurant" className="btn btn-ghost">Shahjahan Restaurant</Link>
        </div>
      </div>

      <div className="hero-dots">
        {images.hero.map((_, i) => (
          <button key={i} className={i === active ? 'is-active' : ''} onClick={() => setActive(i)} aria-label={`Slide ${i + 1}`} />
        ))}
      </div>

      <BookingBar className="booking-hero container" />
    </section>
  );
}
