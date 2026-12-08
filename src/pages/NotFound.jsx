import { Link } from 'react-router-dom';
import { images } from '../data/hotel';
import useSeo from '../lib/useSeo';
import PageHeader from '../components/PageHeader';

export default function NotFound() {
  useSeo({ noindex: true, title: 'Page Not Found' });
  return (
    <PageHeader title="Page Not Found" eyebrow="404" image={images.banners.about} crumbs={[{ label: '404' }]}>
      <p className="page-header-text">The page you are looking for doesn’t exist or has moved.</p>
      <Link to="/" className="btn btn-accent">Back to Home</Link>
    </PageHeader>
  );
}
