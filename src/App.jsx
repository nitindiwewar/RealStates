import { useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowUp, Compass, Home as HomeIcon } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Properties from './pages/Properties';
import PropertyDetails from './pages/PropertyDetails';
import About from './pages/About';
import Contact from './pages/Contact';

function ScrollManager() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, search]);

  useEffect(() => {
    const targets = document.querySelectorAll('.reveal-section, .reveal-item');
    if (targets.length === 0) return undefined;

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [pathname, search]);

  return null;
}

function NotFoundPage() {
  return (
    <section className="py-20">
      <div className="max-w-[1220px] mx-auto px-6">
        <div className="max-w-lg mx-auto bg-white border border-paper-200 rounded-2xl py-14 px-6 text-center">
          <Compass size={34} className="mx-auto text-brand-700 mb-3" />
          <h1 className="font-serif text-3xl font-semibold text-brand-900 mb-2.5">
            Page Not Found
          </h1>
          <p className="text-paper-500 text-sm mb-6">
            The page you&apos;re looking for doesn&apos;t exist or may have moved.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-900 text-white text-sm font-semibold hover:bg-brand-800 transition-all"
            >
              <HomeIcon size={16} />
              Back to Home
            </Link>
            <Link
              to="/properties"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-paper-300 text-brand-900 text-sm font-semibold hover:bg-brand-50 transition-all"
            >
              Browse Projects
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 420);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <button
      type="button"
      className={`fixed right-6 bottom-6 z-40 w-11 h-11 rounded-full border border-white/25 bg-brand-900 text-white flex items-center justify-center cursor-pointer shadow-lg hover:bg-brand-800 hover:-translate-y-0.5 transition-all duration-300 ease-out ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <ArrowUp size={18} />
    </button>
  );
}

function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col relative">
      <ScrollManager />
      <Navbar />
      <main className="flex-1">
        <div key={location.pathname} className="page-transition">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/properties" element={<Properties />} />
            <Route path="/projects" element={<Properties />} />
            <Route path="/properties/:id" element={<PropertyDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  );
}

export default App;
