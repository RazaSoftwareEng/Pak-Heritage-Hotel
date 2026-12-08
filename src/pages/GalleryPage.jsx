import { images } from '../data/hotel';
import useSeo from '../lib/useSeo';
import PageHeader from '../components/PageHeader';
import Gallery from '../components/Gallery';
import CtaBanner from '../components/CtaBanner';

export default function GalleryPage() {
  useSeo();
  return (
    <>
      <PageHeader title="Gallery" eyebrow="A Glimpse Inside" image={images.banners.gallery} crumbs={[{ label: 'Gallery' }]} />
      <Gallery />
      <CtaBanner />
    </>
  );
}
