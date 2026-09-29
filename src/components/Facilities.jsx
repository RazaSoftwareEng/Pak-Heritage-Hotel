import { Wifi, Snowflake, Clock, UtensilsCrossed, BellRing, Car, Shirt, Plane, Sparkles } from 'lucide-react';
import { facilities } from '../data/hotel';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

// data/hotel.js mein naya icon use karna ho to yahan import + map karein
const iconMap = { Wifi, Snowflake, Clock, UtensilsCrossed, BellRing, Car, Shirt, Plane };

export default function Facilities() {
  return (
    <section className="section facilities jaali">
      <div className="container">
        <SectionHeading eyebrow="Amenities" title="Everything You Need" />
        <div className="facilities-grid">
          {facilities.map((f, i) => {
            const Icon = iconMap[f.icon] ?? Sparkles;
            return (
              <Reveal key={f.label} delay={i * 60} className="facility">
                <span className="facility-icon"><Icon size={26} strokeWidth={1.5} /></span>
                <span>{f.label}</span>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
