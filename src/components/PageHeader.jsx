import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

// Har andar wale page ke upar banner + breadcrumb
export default function PageHeader({ title, eyebrow, image, crumbs = [], children }) {
  return (
    <section className="page-header">
      <div className="page-header-bg" style={{ backgroundImage: `url(${image})` }} aria-hidden="true" />
      <div className="container page-header-content">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {children}
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label}>
              <ChevronRight size={14} />
              {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
}
