import { images } from '../data/hotel';
import useTitle from '../lib/useTitle';
import PageHeader from '../components/PageHeader';
import About from '../components/About';
import Facilities from '../components/Facilities';
import Location from '../components/Location';
import Reviews from '../components/Reviews';
import CtaBanner from '../components/CtaBanner';

export default function AboutPage() {
  useTitle('About Us', 'Learn about Hotel Pak Heritage — comfortable rooms, 24/7 service and Shahjahan Restaurant on Davis Road, Lahore.');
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
