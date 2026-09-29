import { useParams, Link } from 'react-router-dom';
import { Clock, CalendarDays, ArrowLeft } from 'lucide-react';
import { posts, formatDate } from '../data/blog';
import { hotel, rooms } from '../data/hotel';
import { waLink } from '../lib/utils';
import useTitle from '../lib/useTitle';
import PageHeader from '../components/PageHeader';
import BlogCard from '../components/BlogCard';
import WhatsAppIcon from '../components/WhatsAppIcon';
import NotFound from './NotFound';

function Block({ block }) {
  if (block.h2) return <h2>{block.h2}</h2>;
  if (block.ul) return <ul>{block.ul.map((li) => <li key={li}>{li}</li>)}</ul>;
  return <p>{block.p}</p>;
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <NotFound />;
  return <PostView key={post.slug} post={post} />;
}

function PostView({ post }) {
  useTitle(post.title, post.excerpt);
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <PageHeader title={post.title} eyebrow={post.category} image={post.cover} crumbs={[{ label: 'Blog', to: '/blog' }, { label: post.category }]}>
        <div className="post-meta">
          <span><CalendarDays size={15} /> {formatDate(post.date)}</span>
          <span><Clock size={15} /> {post.readTime} min read</span>
        </div>
      </PageHeader>

      <section className="section post">
        <div className="container post-grid">
          <article className="post-body">
            <p className="post-lead">{post.excerpt}</p>
            {post.body.map((b, i) => <Block key={i} block={b} />)}
            <Link to="/blog" className="text-link back-link"><ArrowLeft size={16} /> Back to all articles</Link>
          </article>

          <aside className="post-sidebar">
            <div className="sidebar-card sidebar-dark">
              <span className="eyebrow">Stay With Us</span>
              <h3>Visiting Lahore?</h3>
              <p>Stay at {hotel.name} on Davis Road — minutes from the city’s best sights.</p>
              <a href={waLink()} target="_blank" rel="noopener" className="btn btn-gold btn-block"><WhatsAppIcon size={18} /> Book on WhatsApp</a>
            </div>
            <div className="sidebar-card">
              <h3>Our Rooms</h3>
              <ul className="sidebar-links">
                {rooms.map((r) => <li key={r.slug}><Link to={`/rooms/${r.slug}`}>{r.name}</Link></li>)}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="section related">
        <div className="container">
          <h2 className="other-title">More From the Journal</h2>
          <div className="blog-grid">
            {related.map((p, i) => <BlogCard key={p.slug} post={p} delay={i * 100} />)}
          </div>
        </div>
      </section>
    </>
  );
}
