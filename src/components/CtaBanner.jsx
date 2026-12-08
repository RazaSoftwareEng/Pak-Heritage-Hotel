import { Phone } from 'lucide-react';
import { hotel, images } from '../data/hotel';
import { waLink } from '../lib/utils';
import Reveal from './Reveal';
import WhatsAppIcon from './WhatsAppIcon';

export default function CtaBanner({
  title = 'Plan Your Stay in Lahore',
  text = 'Message us on WhatsApp for the best available rates, or call our front desk any time.',
}) {
  return (
    <section className="cta-banner">
      <div className="cta-bg" style={{ backgroundImage: `url(${images.hero[0]})` }} aria-hidden="true" />
      <Reveal className="container cta-inner">
        <span className="eyebrow">Book Direct</span>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="btn-row center">
          <a href={waLink()} target="_blank" rel="noopener" className="btn btn-accent">
            <WhatsAppIcon size={18} /> WhatsApp Us
          </a>
          <a href={hotel.phoneHref} className="btn btn-ghost">
            <Phone size={16} /> {hotel.phone}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
