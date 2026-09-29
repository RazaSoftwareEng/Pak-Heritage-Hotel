import { hotel, images } from '../data/hotel';
import { waLink } from '../lib/utils';
import useTitle from '../lib/useTitle';
import PageHeader from '../components/PageHeader';
import Restaurant from '../components/Restaurant';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

// TODO: client se confirm karein
const highlights = [
  { title: 'Authentic Lahori Flavours', text: 'Karahi, biryani, BBQ and Mughlai classics prepared the traditional way.' },
  { title: 'Breakfast for Guests', text: 'Start your day with a hearty desi or continental breakfast.' },
  { title: 'Family Dining', text: 'A comfortable, family-friendly setting for lunch and dinner.' },
];

export default function RestaurantPage() {
  useTitle(hotel.restaurant, `${hotel.restaurant} at Hotel Pak Heritage, Lahore — authentic Pakistani and Mughlai cuisine on Davis Road.`);
  return (
    <>
      <PageHeader title={hotel.restaurant} eyebrow="Dine With Us" image={images.banners.restaurant} crumbs={[{ label: 'Restaurant' }]}>
        <p className="page-header-urdu urdu" lang="ur">شاہجہان ریسٹورنٹ</p>
      </PageHeader>

      <section className="section highlights jaali">
        <div className="container">
          <SectionHeading eyebrow="The Experience" title="A Royal Table in Lahore" />
          <div className="highlight-grid">
            {highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 100} className="highlight">
                <span className="highlight-num">0{i + 1}</span>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Restaurant />

      <section className="section menu-cta">
        <Reveal className="container menu-cta-inner">
          <div>
            <span className="eyebrow">Menu</span>
            <h2>Hungry already?</h2>
            <p>Ask us for today’s full menu and prices on WhatsApp, or reserve your table for tonight.</p>
          </div>
          <a href={waLink(`Assalam o Alaikum, please share the ${hotel.restaurant} menu.`)} target="_blank" rel="noopener" className="btn btn-maroon">
            Request the Menu
          </a>
        </Reveal>
      </section>
    </>
  );
}
