import { Link } from 'react-router-dom';
import { Users, BedDouble, Check } from 'lucide-react';
import { rooms } from '../data/hotel';
import { formatPKR } from '../lib/utils';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

export default function Rooms({ heading = true }) {
  return (
    <section className="section rooms" id="rooms">
      <div className="container">
        {heading && (
          <SectionHeading
            eyebrow="Stay With Us"
            title="Rooms & Suites"
            text="Every room is kept spotless and comfortable, with the essentials that make a stay in Lahore easy."
          />
        )}
        <div className="rooms-grid">
          {rooms.map((room, i) => (
            <Reveal key={room.name} delay={i * 120} className={`room-card ${room.featured ? 'is-featured' : ''}`}>
              <Link to={`/rooms/${room.slug}`} className="room-img">
                <img src={room.images[0].replace('w=1400', 'w=900')} alt={room.name} loading="lazy" />
                {room.featured && <span className="room-tag">Most Popular</span>}
                <span className="room-view">View Details</span>
              </Link>
              <div className="room-body">
                <h3><Link to={`/rooms/${room.slug}`}>{room.name}</Link></h3>
                <div className="room-meta">
                  <span><Users size={15} /> Up to {room.guests}</span>
                  <span><BedDouble size={15} /> {room.bed}</span>
                </div>
                <p>{room.desc}</p>
                <ul className="room-amenities">
                  {room.amenities.map((a) => (
                    <li key={a}><Check size={14} /> {a}</li>
                  ))}
                </ul>
                <div className="room-foot">
                  <div className="room-price">
                    {room.price ? (
                      <><small>From</small> {formatPKR(room.price)} <small>/ night</small></>
                    ) : (
                      <small>Best rates on request</small>
                    )}
                  </div>
                  <Link to={`/rooms/${room.slug}`} className="btn btn-primary btn-sm">
                    View Room
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
