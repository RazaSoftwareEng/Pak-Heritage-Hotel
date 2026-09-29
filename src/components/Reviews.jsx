import { Star, Quote } from 'lucide-react';
import { hotel, reviews, DEMO_MODE } from '../data/hotel';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

export default function Reviews() {
  const full = Math.round(hotel.googleRating);
  return (
    <section className="section reviews">
      <div className="container">
        <SectionHeading eyebrow="Guest Reviews" title="What Our Guests Say" light />
        <Reveal className="review-summary">
          <strong>{hotel.googleRating}</strong>
          <div>
            <span className="stars">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} size={18} fill={n <= full ? 'currentColor' : 'none'} />
              ))}
            </span>
            <span>Based on {hotel.googleReviews.toLocaleString()} Google reviews</span>
          </div>
          <a href={hotel.googleUrl} target="_blank" rel="noopener" className="btn btn-ghost btn-sm">Read on Google</a>
        </Reveal>

        <div className="reviews-grid">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={i * 120} className="review">
              {DEMO_MODE && <span className="demo-tag">Demo text</span>}
              <Quote size={28} className="review-quote" />
              <p>{r.text}</p>
              <div className="review-by">
                <strong>{r.name}</strong>
                <span>{r.place}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
