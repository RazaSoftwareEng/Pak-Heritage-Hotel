import { images } from '../data/hotel';
import useSeo from '../lib/useSeo';
import PageHeader from '../components/PageHeader';
import About from '../components/About';
import Facilities from '../components/Facilities';
import Location from '../components/Location';
import Reviews from '../components/Reviews';
import CtaBanner from '../components/CtaBanner';

export default function AboutPage() {
  useSeo();
  return (
    <>
      <PageHeader title="About Us" eyebrow="Our Story" image={images.banners.about} crumbs={[{ label: 'About' }]} />
      <About />
      <Facilities />
      <Location />
      <Reviews />
      <CtaBanner />
    </>
  );
}
