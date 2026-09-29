import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Users, BedDouble, Maximize, Check, Phone } from 'lucide-react';
import { hotel, rooms } from '../data/hotel';
import { waLink, formatPKR } from '../lib/utils';
import useTitle from '../lib/useTitle';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import BookingBar from '../components/BookingBar';
import Policies from '../components/Policies';
import WhatsAppIcon from '../components/WhatsAppIcon';
import NotFound from './NotFound';

export default function RoomDetail() {
  const { slug } = useParams();
  const room = rooms.find((r) => r.slug === slug);
  if (!room) return <NotFound />;
  // key se doosre room par jaane par photo aur form reset ho jate hain
  return <RoomView key={room.slug} room={room} />;
}

function RoomView({ room }) {
  const [active, setActive] = useState(0);
  const others = rooms.filter((r) => r.slug !== room.slug);
  useTitle(room.name, room.desc);

  return (
    <>
      <PageHeader title={room.name} eyebrow="Rooms & Suites" image={room.images[0]} crumbs={[{ label: 'Rooms', to: '/rooms' }, { label: room.name }]} />

      <section className="section room-detail">
        <div className="container room-detail-grid">
          <div>
            <Reveal className="room-gallery">
              <div className="room-gallery-main">
                <img key={active} src={room.images[active]} alt={`${room.name} photo ${active + 1}`} />
              </div>
              <div className="room-gallery-thumbs">
                {room.images.map((src, i) => (
                  <button key={src} className={i === active ? 'is-active' : ''} onClick={() => setActive(i)} aria-label={`Show photo ${i + 1}`}>
                    <img src={src.replace('w=1400', 'w=300')} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            </Reveal>

            <Reveal className="room-facts">
              <div><Users size={20} /><span>Guests</span><strong>Up to {room.guests}</strong></div>
              <div><BedDouble size={20} /><span>Bed</span><strong>{room.bed}</strong></div>
              {room.size && <div><Maximize size={20} /><span>Size</span><strong>{room.size}</strong></div>}
            </Reveal>

            <Reveal className="room-about">
              <h2>About this room</h2>
              {room.about.map((p) => <p key={p}>{p}</p>)}
            </Reveal>

            <Reveal className="room-about">
              <h2>Room amenities</h2>
              <ul className="amenity-grid">
                {room.allAmenities.map((a) => <li key={a}><Check size={16} /> {a}</li>)}
              </ul>
            </Reveal>
          </div>

          <aside className="room-sidebar">
            <div className="sidebar-card">
              <div className="sidebar-price">
                {room.price ? (
                  <><small>From</small> <strong>{formatPKR(room.price)}</strong> <small>/ night</small></>
                ) : (
                  <strong>Best rates on request</strong>
                )}
              </div>
              <BookingBar className="booking-stack" defaultRoom={room.name} />
              <div className="sidebar-or"><span>or</span></div>
              <a href={waLink(`Assalam o Alaikum, I'd like to ask about the ${room.name}.`)} target="_blank" rel="noopener" className="btn btn-gold btn-block">
                <WhatsAppIcon size={18} /> Ask on WhatsApp
              </a>
              <a href={hotel.phoneHref} className="btn btn-outline btn-block">
                <Phone size={16} /> {hotel.phone}
              </a>
            </div>
          </aside>
        </div>
      </section>

      <Policies />

      <section className="section other-rooms">
        <div className="container">
          <h2 className="other-title">Other Rooms</h2>
          <div className="other-grid">
            {others.map((r) => (
              <Link key={r.slug} to={`/rooms/${r.slug}`} className="other-card">
                <img src={r.images[0].replace('w=1400', 'w=700')} alt={r.name} loading="lazy" />
                <div>
                  <h3>{r.name}</h3>
                  <span>Up to {r.guests} guests · {r.bed}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
