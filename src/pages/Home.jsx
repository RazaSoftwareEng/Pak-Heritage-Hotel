import useTitle from '../lib/useTitle';
import Hero from '../components/Hero';
import About from '../components/About';
import Rooms from '../components/Rooms';
import Restaurant from '../components/Restaurant';
import Facilities from '../components/Facilities';
import Reviews from '../components/Reviews';
import LatestPosts from '../components/LatestPosts';
import CtaBanner from '../components/CtaBanner';

export default function Home() {
  useTitle();
  return (
    <>
      <Hero />
      <About showLink />
      <Rooms />
      <Restaurant showLink />
      <Facilities />
      <Reviews />
      <LatestPosts />
      <CtaBanner />
    </>
  );
}
