import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import 'lenis/dist/lenis.css';
import { startLenis, scrollToTop } from './lib/lenis';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import RoomsPage from './pages/RoomsPage';
import RoomDetail from './pages/RoomDetail';
import RestaurantPage from './pages/RestaurantPage';
import GalleryPage from './pages/GalleryPage';
import BlogPage from './pages/BlogPage';
import BlogPost from './pages/BlogPost';
import ContactPage from './pages/ContactPage';
import NotFound from './pages/NotFound';

export default function App() {
  const { pathname } = useLocation();

  // Smooth scrolling
  useEffect(() => startLenis(), []);

  // Naya page khulne par upar se shuru
  useEffect(() => scrollToTop(), [pathname]);

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/rooms/:slug" element={<RoomDetail />} />
          <Route path="/restaurant" element={<RestaurantPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
