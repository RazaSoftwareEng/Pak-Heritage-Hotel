import { images } from '../data/hotel';
import useTitle from '../lib/useTitle';
import PageHeader from '../components/PageHeader';
import Gallery from '../components/Gallery';
import CtaBanner from '../components/CtaBanner';

export default function GalleryPage() {
  useTitle('Gallery', 'Photos of rooms, dining and spaces at Hotel Pak Heritage, Lahore.');
  return (
    <>
      <PageHeader title="Gallery" eyebrow="A Glimpse Inside" image={images.banners.gallery} crumbs={[{ label: 'Gallery' }]} />
      <Gallery />
      <CtaBanner />
    </>
  );
}
