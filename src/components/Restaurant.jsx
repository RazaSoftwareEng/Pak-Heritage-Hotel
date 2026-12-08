import { Clock } from 'lucide-react';
import { hotel, images, restaurant } from '../data/hotel';
import { waLink } from '../lib/utils';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';

export default function Restaurant({ showLink = false }) {
  return (
    <section className="section restaurant" id="restaurant">
      <div className="restaurant-bg" style={{ backgroundImage: `url(${images.restaurant})` }} aria-hidden="true" />
      <div className="container restaurant-grid">
        <div className="restaurant-copy">
          <Reveal>
            <span className="eyebrow">Dine With Us</span>
            <h2>{hotel.restaurant}</h2>
            <p className="urdu" lang="ur">شاہجہان ریسٹورنٹ</p>
            <span className="ornament left" aria-hidden="true"><i /> ✦ <i /></span>
            <p>{restaurant.intro}</p>
          </Reveal>
          <Reveal delay={120} className="timings">
            {restaurant.timings.map((t) => (
              <div key={t.label}>
                <Clock size={16} />
                <strong>{t.label}</strong>
                <span>{t.time}</span>
              </div>
            ))}
          </Reveal>
          <Reveal delay={200} className="btn-row">
            <a
              href={waLink(`Assalam o Alaikum, I'd like to reserve a table at ${hotel.restaurant}.`)}
              target="_blank"
              rel="noopener"
              className="btn btn-accent"
            >
              Reserve a Table
            </a>
            {showLink && <Link to="/restaurant" className="btn btn-ghost">Explore Restaurant</Link>}
          </Reveal>
        </div>

        <div className="dishes">
          {restaurant.dishes.map((d, i) => (
            <Reveal key={d.name} delay={i * 100} className="dish">
              <div className="dish-img">
                <img src={d.image} alt={d.name} loading="lazy" />
              </div>
              <h4>{d.name}</h4>
              <span>{d.note}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
