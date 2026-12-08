import { Star, ExternalLink } from 'lucide-react';
import { hotel } from '../data/hotel';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

// Google rating summary — asli reviews Google par hi dikhte hain
export default function Reviews() {
  const full = Math.round(hotel.googleRating);
  return (
    <section className="section reviews">
      <div className="container">
        <SectionHeading
          eyebrow="Guest Reviews"
          title="What Our Guests Say"
          text={`Rated ${hotel.googleRating} out of 5 by more than ${(Math.floor(hotel.googleReviews / 100) * 100).toLocaleString()} guests on Google.`}
          light
        />
        <Reveal className="review-summary">
          <strong>{hotel.googleRating}</strong>
          <div>
            <span className="stars" aria-label={`${hotel.googleRating} out of 5 stars`}>
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} size={18} fill={n <= full ? 'currentColor' : 'none'} />
              ))}
            </span>
            <span>Based on {hotel.googleReviews.toLocaleString()} Google reviews</span>
          </div>
          <a href={hotel.googleUrl} target="_blank" rel="noopener" className="btn btn-ghost btn-sm">
            Read Reviews on Google <ExternalLink size={14} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
