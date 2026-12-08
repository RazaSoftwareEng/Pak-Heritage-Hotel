import { images } from '../data/hotel';
import useSeo from '../lib/useSeo';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import BookingBar from '../components/BookingBar';
import Contact from '../components/Contact';
import Location from '../components/Location';

export default function ContactPage() {
  useSeo();
  return (
    <>
      <PageHeader title="Contact & Booking" eyebrow="Get In Touch" image={images.banners.contact} crumbs={[{ label: 'Contact' }]} />
      <section className="section booking-section">
        <div className="container">
          <SectionHeading eyebrow="Reservations" title="Check Availability" text="Choose your dates and room — we’ll confirm availability and rates on WhatsApp." />
          <BookingBar className="booking-card" />
        </div>
      </section>
      <Contact />
      <Location />
    </>
  );
}
