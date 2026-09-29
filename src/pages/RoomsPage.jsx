import { images } from '../data/hotel';
import useTitle from '../lib/useTitle';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import Rooms from '../components/Rooms';
import Policies from '../components/Policies';
import CtaBanner from '../components/CtaBanner';

export default function RoomsPage() {
  useTitle('Rooms & Rates', 'Standard, Deluxe and Family rooms at Hotel Pak Heritage, Lahore. Book direct on WhatsApp for the best rates.');
  return (
    <>
      <PageHeader title="Rooms & Suites" eyebrow="Stay With Us" image={images.banners.rooms} crumbs={[{ label: 'Rooms' }]} />
      <section className="section-intro">
        <div className="container">
          <SectionHeading
            eyebrow="Choose Your Room"
            title="Comfort for Every Traveller"
            text="Whether you are here for business, family or sightseeing, every room is kept spotless with the essentials for a restful stay."
          />
        </div>
      </section>
      <Rooms heading={false} />
      <Policies />
      <CtaBanner title="Best Rates When You Book Direct" />
    </>
  );
}
