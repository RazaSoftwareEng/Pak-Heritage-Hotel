import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { formatDate } from '../data/blog';
import Reveal from './Reveal';

export default function BlogCard({ post, delay = 0, large = false }) {
  const to = `/blog/${post.slug}`;
  return (
    <Reveal delay={delay} as="article" className={`blog-card ${large ? 'is-large' : ''}`}>
      <Link to={to} className="blog-card-img">
        <img src={post.cover.replace('w=1600', large ? 'w=1200' : 'w=800')} alt="" loading="lazy" />
        <span className="blog-cat">{post.category}</span>
      </Link>
      <div className="blog-card-body">
        <div className="blog-meta">
          <span>{formatDate(post.date)}</span>
          <span><Clock size={13} /> {post.readTime} min read</span>
        </div>
        <h3><Link to={to}>{post.title}</Link></h3>
        <p>{post.excerpt}</p>
        <Link to={to} className="text-link">Read article <ArrowRight size={16} /></Link>
      </div>
    </Reveal>
  );
}
