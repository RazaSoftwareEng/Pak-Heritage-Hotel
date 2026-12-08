import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { hotel, navLinks } from '../data/hotel';
import Logo from './Logo';
import SocialLinks from './SocialLinks';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
  }, [open]);

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container nav-inner">
        <Link to="/" className="logo" aria-label="Hotel Pak Heritage — Home" onClick={() => setOpen(false)}>
          <Logo alt="" />
          <span className="logo-text">
            Pak Heritage
            <small>Hotel · Lahore</small>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main">
          {navLinks.map((l) => (
            <NavLink key={l.href} to={l.href} end={l.href === '/'} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <SocialLinks className="nav-social" size={16} />
          <a href={hotel.phoneHref} className="nav-phone">
            <Phone size={16} /> {hotel.phone}
          </a>
          <Link to="/contact" className="btn btn-accent btn-sm" onClick={() => setOpen(false)}>
            Book Now
          </Link>
          <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}
