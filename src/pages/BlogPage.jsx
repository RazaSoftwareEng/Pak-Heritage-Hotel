import { useState } from 'react';
import { images } from '../data/hotel';
import { posts } from '../data/blog';
import useTitle from '../lib/useTitle';
import PageHeader from '../components/PageHeader';
import BlogCard from '../components/BlogCard';

const categories = ['All', ...new Set(posts.map((p) => p.category))];

export default function BlogPage() {
  useTitle('Blog', 'Lahore travel guides, food tips and heritage stories from Hotel Pak Heritage.');
  const [cat, setCat] = useState('All');
  const list = cat === 'All' ? posts : posts.filter((p) => p.category === cat);
  const [featured, ...rest] = list;

  return (
    <>
      <PageHeader title="Our Journal" eyebrow="Blog" image={images.banners.blog} crumbs={[{ label: 'Blog' }]} />
      <section className="section blog-page">
        <div className="container">
          <div className="blog-filters">
            {categories.map((c) => (
              <button key={c} className={c === cat ? 'is-active' : ''} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
          {featured && <BlogCard key={featured.slug} post={featured} large />}
          <div className="blog-grid">
            {rest.map((p, i) => <BlogCard key={p.slug} post={p} delay={i * 100} />)}
          </div>
        </div>
      </section>
    </>
  );
}
