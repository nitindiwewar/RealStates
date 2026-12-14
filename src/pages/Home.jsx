import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Calendar, KeyRound, ShieldCheck, Star } from 'lucide-react';
import Hero from '../components/Hero';
import PropertyCard from '../components/PropertyCard';
import { properties, testimonials } from '../data/properties';

const categoryCards = [
  { name: 'House', label: 'Houses', image: '/images/suburban-house.jpg' },
  { name: 'Apartment', label: 'Apartments', image: '/images/apartment-exterior.jpg' },
  { name: 'Villa', label: 'Villas', image: '/images/villa-exterior.jpg' },
  { name: 'Townhouse', label: 'Townhouses', image: '/images/townhouse-exterior.jpg' },
  { name: 'Penthouse', label: 'Penthouses', image: '/images/penthouse-terrace.jpg' }
];

const promises = [
  {
    icon: ShieldCheck,
    title: 'Verified in person',
    caption: 'Accurate floor plans, light, and neighborhood notes.'
  },
  {
    icon: Calendar,
    title: 'Private tours at your pace',
    caption: 'Walk every room unhurried with a local advisor.'
  },
  {
    icon: KeyRound,
    title: 'Simple from visit to keys',
    caption: 'Clear pricing and support through closing or move-in.'
  }
];

function Home() {
  const [featuredTab, setFeaturedTab] = useState('all');

  const allFeatured = properties.filter((item) => item.featured);
  const displayedFeatured =
    featuredTab === 'all'
      ? allFeatured.slice(0, 6)
      : properties.filter((item) => item.listingType === featuredTab).slice(0, 6);

  return (
    <>
      <Hero />

      {/* Featured Homes */}
      <section className="py-16 md:py-22 bg-white reveal-section">
        <div className="max-w-[1220px] mx-auto px-6">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-brand-700 mb-2">
                Featured Selection
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-brand-900">
                Homes We&apos;re Loving{' '}
                <span className="italic font-medium text-brand-700">Right Now</span>
              </h2>
              <p className="mt-2 text-paper-600 max-w-xl">
                Sunlit houses, waterfront villas, and quiet city residences ready to tour.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <div
                className="inline-flex items-center gap-5 border-b border-paper-200"
                role="tablist"
                aria-label="Filter featured homes"
              >
                {[
                  { value: 'all', label: 'All' },
                  { value: 'buy', label: 'For Sale' },
                  { value: 'rent', label: 'For Rent' }
                ].map((tab) => (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={featuredTab === tab.value}
                    onClick={() => setFeaturedTab(tab.value)}
                    className={`relative pb-2.5 pt-2 text-sm cursor-pointer transition-colors ${
                      featuredTab === tab.value
                        ? 'text-brand-900 font-semibold after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-px after:h-0.5 after:bg-brand-700'
                        : 'text-paper-500 font-medium hover:text-brand-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <Link
                to="/properties"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:gap-2.5 transition-all"
              >
                <span>All projects</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div
            key={featuredTab}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 grid-swap-animate"
          >
            {displayedFeatured.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* Browse By Home Style — Tall Photographic Cards */}
      <section className="py-16 md:py-22 bg-paper-100 reveal-section">
        <div className="max-w-[1220px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-brand-700 mb-2">
              Architecture &amp; Living
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-brand-900">
              Explore by <span className="italic font-medium text-brand-700">Property Style</span>
            </h2>
            <p className="mt-2.5 text-paper-600">
              Choose the architecture and setting that fits your everyday life.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {categoryCards.map((cat, index) => {
              const count = properties.filter((p) => p.propertyType === cat.name).length;

              return (
                <Link
                  key={cat.name}
                  to={`/properties?type=${encodeURIComponent(cat.name)}`}
                  className="group relative aspect-[4/5] rounded-2xl overflow-hidden shadow-sm hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 reveal-item"
                  style={{ '--reveal-delay': `${index * 60}ms` }}
                >
                  <img
                    src={cat.image}
                    alt={cat.label}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(20,20,22,0.05) 35%, rgba(20,20,22,0.82) 100%)'
                    }}
                  />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-xl font-medium">{cat.label}</h3>
                      <ArrowUpRight
                        size={17}
                        className="opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      />
                    </div>
                    <span className="text-xs text-white/80">
                      {count} {count === 1 ? 'residence' : 'residences'}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Visual Story Split */}
      <section className="py-16 md:py-22 bg-white reveal-section">
        <div className="max-w-[1220px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[6fr_4fr] gap-10 lg:gap-14 items-center">
            <div className="grid grid-cols-[1.1fr_0.9fr] gap-3.5 h-[320px] sm:h-[430px]">
              <div className="rounded-2xl overflow-hidden h-full shadow-sm">
                <img
                  src="/images/interior-kitchen.jpg"
                  alt="Modern marble and wood kitchen"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-rows-2 gap-3.5 h-full">
                <img
                  src="/images/interior-bathroom.jpg"
                  alt="Sunlit spa bathroom"
                  className="w-full h-full object-cover rounded-2xl shadow-sm"
                />
                <img
                  src="/images/cedar-house.jpg"
                  alt="Contemporary cedar home exterior"
                  className="w-full h-full object-cover rounded-2xl shadow-sm"
                />
              </div>
            </div>

            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-brand-700 mb-2">
                Our Approach
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-brand-900 leading-tight">
                Designed around how people{' '}
                <span className="italic font-medium text-brand-700">actually live.</span>
              </h2>
              <p className="mt-3 text-paper-600 mb-7 leading-relaxed">
                Natural light, thoughtful layouts, and neighborhoods you can picture yourself
                walking through every morning.
              </p>

              <div className="flex flex-col gap-3.5">
                {promises.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-4 p-4 rounded-xl bg-paper-50 border border-paper-200 hover:border-brand-700/40 hover:bg-brand-50/40 transition-colors"
                    >
                      <div className="w-11 h-11 rounded-xl bg-white border border-paper-200 text-brand-700 flex items-center justify-center shrink-0 shadow-2xs">
                        <Icon size={19} strokeWidth={1.8} />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-base text-brand-900">
                          {item.title}
                        </h3>
                        <p className="text-sm text-paper-600">{item.caption}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Stories */}
      <section className="py-16 md:py-22 bg-paper-100 reveal-section">
        <div className="max-w-[1220px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-brand-700 mb-2">
              Resident Notes
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-brand-900">
              Stories From People Who Moved In
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item, index) => {
              const initials = item.name
                .split(' ')
                .filter((w) => w !== '&')
                .slice(0, 2)
                .map((w) => w[0])
                .join('');

              return (
                <article
                  key={item.id}
                  className="bg-white border border-paper-200 rounded-2xl p-7 shadow-sm flex flex-col justify-between gap-6 reveal-item"
                  style={{ '--reveal-delay': `${index * 80}ms` }}
                >
                  <div>
                    <div className="flex gap-1 text-brand-700 mb-4" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star key={idx} size={14} fill="currentColor" />
                      ))}
                    </div>
                    <p className="font-serif italic text-paper-700 text-base leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t border-paper-200">
                    <span className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 font-display font-bold text-xs flex items-center justify-center shrink-0">
                      {initials}
                    </span>
                    <div>
                      <strong className="block text-brand-900 text-sm">{item.name}</strong>
                      <span className="text-xs text-paper-500">{item.role}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Visual Tour Invitation */}
      <section className="py-16 md:py-20 bg-white reveal-section">
        <div className="max-w-[1220px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[6fr_4fr] bg-paper-50 border border-paper-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-brand-700 mb-2">
                Private Viewings
              </span>
              <h2 className="font-serif text-3xl md:text-[2.25rem] font-semibold text-paper-900 mb-3">
                Want to see a home{' '}
                <span className="italic font-medium text-brand-700">in person?</span>
              </h2>
              <p className="text-paper-600 max-w-md leading-relaxed">
                Pick a neighborhood or style you love and we&apos;ll arrange a quiet private
                walkthrough at your convenience.
              </p>
              <div className="flex flex-wrap gap-3 mt-7">
                <Link
                  to="/properties"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-900 text-white text-sm font-semibold hover:bg-brand-800 transition-all"
                >
                  Browse Projects
                  <ArrowRight size={15} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-paper-300 bg-white text-brand-900 text-sm font-semibold hover:border-brand-900 transition-all"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
            <div className="min-h-[280px] overflow-hidden">
              <img
                src="/images/interior-bedroom.jpg"
                alt="Calm sunlit bedroom suite"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
