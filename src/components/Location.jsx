import { MapPin, Navigation } from 'lucide-react';
import { hotel, nearby } from '../data/hotel';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

export default function Location() {
  const q = encodeURIComponent(hotel.mapQuery);
  return (
    <section className="section location" id="location">
      <div className="container">
        <SectionHeading
          eyebrow="Location"
          title="Minutes From Old Lahore"
          text="Stay central, explore more. Our Davis Road address keeps the city’s landmarks within easy reach."
        />
        <div className="location-grid">
          <Reveal className="map-wrap">
            <iframe
              title="Hotel Pak Heritage on Google Maps"
              src={`https://maps.google.com/maps?q=${q}&z=14&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
          <Reveal delay={120} className="nearby">
            <p className="nearby-address"><MapPin size={18} /> {hotel.address}</p>
            <ul>
              {nearby.map((n) => (
                <li key={n.name}>
                  <span>{n.name}</span>
                  <i />
                  <strong>{n.dist}</strong>
                </li>
              ))}
            </ul>
            <a
              className="btn btn-primary"
              href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}
              target="_blank"
              rel="noopener"
            >
              <Navigation size={16} /> Get Directions
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
