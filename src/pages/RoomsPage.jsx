import { images } from '../data/hotel';
import useSeo from '../lib/useSeo';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import Rooms from '../components/Rooms';
import Policies from '../components/Policies';
import CtaBanner from '../components/CtaBanner';

export default function RoomsPage() {
  useSeo();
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
