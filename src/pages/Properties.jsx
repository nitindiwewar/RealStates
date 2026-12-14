import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Building2, KeyRound, SearchX, ShieldCheck } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import SearchFilter from '../components/SearchFilter';
import { properties, usePropertyPreferences } from '../data/properties';

const defaultFilters = {
  status: 'all',
  type: '',
  saved: ''
};

function Properties() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { savedIds } = usePropertyPreferences();

  const [filters, setFilters] = useState(() => ({
    status: searchParams.get('status') || 'all',
    type: searchParams.get('type') || '',
    saved: searchParams.get('saved') || ''
  }));

  useEffect(() => {
    setFilters({
      status: searchParams.get('status') || 'all',
      type: searchParams.get('type') || '',
      saved: searchParams.get('saved') || ''
    });
  }, [searchParams]);

  const handleFilterChange = (field, value) => {
    const updated = { ...filters, [field]: value };
    setFilters(updated);

    const nextParams = new URLSearchParams();
    if (updated.status && updated.status !== 'all') nextParams.set('status', updated.status);
    if (updated.type) nextParams.set('type', updated.type);
    if (updated.saved) nextParams.set('saved', updated.saved);
    setSearchParams(nextParams, { replace: true });
  };

  const handleReset = () => {
    setFilters(defaultFilters);
    setSearchParams({}, { replace: true });
  };

  const filteredProperties = useMemo(() => {
    return properties.filter((item) => {
      if (filters.saved === '1' && !savedIds.includes(item.id)) {
        return false;
      }
      if (filters.status !== 'all' && item.listingType !== filters.status) {
        return false;
      }
      if (filters.type && item.propertyType !== filters.type) {
        return false;
      }
      return true;
    });
  }, [filters, savedIds]);

  return (
    <>
      <section className="bg-white py-12 border-b border-paper-200">
        <div className="max-w-[1220px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[4fr_6fr] gap-10 items-center">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-brand-700 mb-3">
                Explore Our Portfolio
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold text-paper-900 leading-[1.15] mb-3.5">
                {filters.saved === '1' ? (
                  <>
                    Saved <span className="italic font-medium text-brand-700">Homes</span>
                  </>
                ) : filters.status === 'buy' ? (
                  <>
                    Projects <span className="italic font-medium text-brand-700">for Sale</span>
                  </>
                ) : filters.status === 'rent' ? (
                  <>
                    Projects <span className="italic font-medium text-brand-700">for Rent</span>
                  </>
                ) : (
                  <>
                    Residential <span className="italic font-medium text-brand-700">Projects</span>
                  </>
                )}
              </h1>
              <p className="text-paper-600 text-base max-w-md mb-6 leading-relaxed">
                Move-in ready homes with verified titles, natural light, and flexible
                options to buy or lease.
              </p>

              <div className="grid grid-cols-3 gap-3 max-w-md">
                <div className="p-3 rounded-xl bg-paper-50 border border-paper-200">
                  <ShieldCheck size={18} className="text-brand-700 mb-1.5" />
                  <span className="block text-xs font-semibold text-paper-900">
                    Verified Titles
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-paper-50 border border-paper-200">
                  <Building2 size={18} className="text-brand-700 mb-1.5" />
                  <span className="block text-xs font-semibold text-paper-900">
                    Turnkey Design
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-paper-50 border border-paper-200">
                  <KeyRound size={18} className="text-brand-700 mb-1.5" />
                  <span className="block text-xs font-semibold text-paper-900">
                    Buy or Lease
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-[1.15fr_0.85fr] gap-3.5 h-[260px] sm:h-[320px]">
              <Link
                to="/properties/1"
                className="group relative rounded-2xl overflow-hidden h-full block shadow-sm"
              >
                <img
                  src="/images/villa-exterior.jpg"
                  alt="Oceanview Modern Coastal Villa"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent 45%, rgba(20,20,22,0.78) 100%)'
                  }}
                />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-white/75">
                      Miami, FL
                    </span>
                    <strong className="font-serif text-base font-medium">Coastal Villas</strong>
                  </div>
                  <ArrowUpRight size={17} className="opacity-80 group-hover:opacity-100" />
                </div>
              </Link>

              <div className="grid grid-rows-2 gap-3.5 h-full">
                <Link
                  to="/properties/7"
                  className="group relative rounded-2xl overflow-hidden h-full block shadow-sm"
                >
                  <img
                    src="/images/loft-apartment.jpg"
                    alt="Harborfront Loft Apartment"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, transparent 35%, rgba(20,20,22,0.78) 100%)'
                    }}
                  />
                  <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-end justify-between text-white">
                    <span className="font-serif text-sm font-medium">Waterfront Lofts</span>
                    <ArrowUpRight size={15} className="opacity-80 group-hover:opacity-100" />
                  </div>
                </Link>

                <Link
                  to="/properties/2"
                  className="group relative rounded-2xl overflow-hidden h-full block shadow-sm"
                >
                  <img
                    src="/images/penthouse-terrace.jpg"
                    alt="Skyline Glass Penthouse Suite"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, transparent 35%, rgba(20,20,22,0.78) 100%)'
                    }}
                  />
                  <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-end justify-between text-white">
                    <span className="font-serif text-sm font-medium">Skyline Penthouses</span>
                    <ArrowUpRight size={15} className="opacity-80 group-hover:opacity-100" />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-10 pb-16 md:pb-20">
        <div className="max-w-[1220px] mx-auto px-6">
          <SearchFilter
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleReset}
            totalCount={filteredProperties.length}
          />

          {filteredProperties.length > 0 ? (
            <div
              key={`${filters.status}-${filters.type}-${filters.saved}`}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 grid-swap-animate"
            >
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-paper-200 rounded-2xl py-15 px-6 text-center">
              <SearchX size={36} className="mx-auto text-paper-500" />
              <h3 className="font-display font-bold text-lg text-brand-900 mt-3.5 mb-2">
                {filters.saved === '1'
                  ? 'No saved homes yet'
                  : 'No projects match this combination'}
              </h3>
              <p className="text-paper-500 text-sm mb-5">
                {filters.saved === '1'
                  ? 'Tap the heart on any home to keep a shortlist here.'
                  : 'Try viewing all statuses or switching to another property type.'}
              </p>
              <button
                type="button"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-brand-900 text-white text-sm font-semibold hover:bg-brand-800 cursor-pointer transition-all"
                onClick={handleReset}
              >
                Show All Projects
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Properties;
