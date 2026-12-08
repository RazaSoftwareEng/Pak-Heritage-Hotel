import { Link } from 'react-router-dom';
import { posts } from '../data/blog';
import SectionHeading from './SectionHeading';
import BlogCard from './BlogCard';

export default function LatestPosts() {
  return (
    <section className="section latest-posts">
      <div className="container">
        <SectionHeading eyebrow="From Our Journal" title="Lahore Travel Stories" text="Guides, food and heritage — tips to help you make the most of your visit." />
        <div className="blog-grid">
          {posts.slice(0, 3).map((p, i) => (
            <BlogCard key={p.slug} post={p} delay={i * 120} />
          ))}
        </div>
        <div className="center-cta">
          <Link to="/blog" className="btn btn-primary">View All Articles</Link>
        </div>
      </div>
    </section>
  );
}
