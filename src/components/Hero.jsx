import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { properties } from '../data/properties';

const heroSlides = [6, 1, 2, 3].map((id) => properties.find((item) => item.id === id));

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const activeSlide = heroSlides[currentSlide];

  return (
    <section
      className="relative w-full min-h-[640px] flex items-end pt-36 pb-14 text-white overflow-hidden bg-brand-950"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Featured homes slideshow"
    >
      <div className="absolute inset-0 w-full h-full" aria-hidden="true">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-700 ease-out ${
              index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
            style={{ backgroundImage: `url('${slide.image}')` }}
          />
        ))}
      </div>

      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: [
            'radial-gradient(ellipse 65% 60% at 22% 68%, rgba(14, 15, 18, 0.72) 0%, rgba(14, 15, 18, 0.32) 52%, rgba(14, 15, 18, 0) 80%)',
            'linear-gradient(100deg, rgba(14, 15, 18, 0.82) 0%, rgba(14, 15, 18, 0.56) 42%, rgba(14, 15, 18, 0.12) 78%, rgba(14, 15, 18, 0.08) 100%)',
            'linear-gradient(180deg, rgba(14, 15, 18, 0.5) 0%, rgba(14, 15, 18, 0.1) 42%, rgba(14, 15, 18, 0.8) 100%)'
          ].join(', ')
        }}
      />

      <button
        type="button"
        className="hidden xl:flex absolute left-6 top-1/2 -translate-y-1/2 z-[3] w-11 h-11 rounded-full border border-white/30 bg-brand-950/55 backdrop-blur-sm text-white items-center justify-center cursor-pointer transition-all hover:bg-white hover:text-brand-900 hover:border-white"
        onClick={goToPrev}
        aria-label="Previous home"
      >
        <ChevronLeft size={22} strokeWidth={1.75} />
      </button>

      <button
        type="button"
        className="hidden xl:flex absolute right-6 top-1/2 -translate-y-1/2 z-[3] w-11 h-11 rounded-full border border-white/30 bg-brand-950/55 backdrop-blur-sm text-white items-center justify-center cursor-pointer transition-all hover:bg-white hover:text-brand-900 hover:border-white"
        onClick={goToNext}
        aria-label="Next home"
      >
        <ChevronRight size={22} strokeWidth={1.75} />
      </button>

      <div className="relative z-[2] w-full max-w-[1220px] mx-auto px-6">
        <div className="max-w-2xl">
          <h1 className="font-serif font-semibold text-white text-4xl sm:text-5xl lg:text-[3.55rem] leading-[1.12] tracking-tight mb-4 drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)]">
            Find Your Perfect Place to Call{' '}
            <span className="italic font-medium text-[#f3d4c8]">Home</span>
          </h1>
          <p className="text-base sm:text-lg text-white/95 max-w-xl leading-relaxed drop-shadow-[0_1px_10px_rgba(0,0,0,0.45)]">
            From sunlit family houses to quiet coastal villas, explore thoughtfully designed
            spaces across neighborhoods you&apos;ll love living in.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/properties"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-brand-900 font-semibold text-sm hover:bg-paper-100 transition-all shadow-sm"
            >
              Explore Projects
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="mt-16 pt-5 border-t border-white/20 flex flex-wrap items-center justify-between gap-4">
          <Link
            to={`/properties/${activeSlide.id}`}
            className="inline-flex items-center gap-2 text-sm text-white/90 hover:text-white transition-colors"
          >
            <MapPin size={14} />
            <span>
              <strong>{activeSlide.title}</strong> &mdash; {activeSlide.location}
            </span>
          </Link>

          <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose slide">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={index === currentSlide}
                aria-label={`View ${slide.title}`}
                className={`h-2.5 rounded-full border-0 cursor-pointer transition-all ${
                  index === currentSlide ? 'w-8 bg-white' : 'w-2.5 bg-white/45 hover:bg-white/75'
                }`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
