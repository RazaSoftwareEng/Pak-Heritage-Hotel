import { policies } from '../data/hotel';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

export default function Policies() {
  return (
    <section className="section policies jaali">
      <div className="container">
        <SectionHeading eyebrow="Good to Know" title="Hotel Policies" />
        <Reveal className="policy-list">
          {policies.map((p) => (
            <div key={p.label} className="policy">
              <strong>{p.label}</strong>
              <span>{p.value}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
