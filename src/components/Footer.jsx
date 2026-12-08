import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { hotel, navLinks, rooms } from '../data/hotel';
import { waLink } from '../lib/utils';
import WhatsAppIcon from './WhatsAppIcon';
import Logo from './Logo';
import SocialLinks from './SocialLinks';

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <Link to="/" className="logo" aria-label="Hotel Pak Heritage — Home">
              <Logo size={64} alt="" />
              <span className="logo-text">Pak Heritage<small>Hotel · Lahore</small></span>
            </Link>
            <p className="footer-about">
              Heritage hospitality on Davis Road, Lahore — home of {hotel.restaurant}.
            </p>
            <SocialLinks className="footer-social" />
          </div>
          <div>
            <h4>Explore</h4>
            <ul>{navLinks.map((l) => <li key={l.href}><Link to={l.href}>{l.label}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Rooms</h4>
            <ul>{rooms.map((r) => <li key={r.slug}><Link to={`/rooms/${r.slug}`}>{r.name}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Visit</h4>
            <p>{hotel.address}</p>
            <p><a href={hotel.phoneHref}>{hotel.phone}</a></p>
            <p><a href={hotel.mobileHref}>{hotel.mobile}</a> (Call / WhatsApp)</p>
            <p><a href={`mailto:${hotel.email}`}>{hotel.email}</a></p>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {YEAR} {hotel.name}. All rights reserved.</span>
          <span className="urdu" lang="ur">خوش آمدید</span>
        </div>
      </footer>

      <a href={hotel.mobileHref} className="float-btn float-call" aria-label={`Call now: ${hotel.mobile}`}>
        <Phone size={22} />
        <span>Call Now</span>
      </a>
      <a href={waLink()} target="_blank" rel="noopener" className="float-btn float-wa" aria-label={`Chat on WhatsApp: ${hotel.mobile}`}>
        <WhatsAppIcon size={24} />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
