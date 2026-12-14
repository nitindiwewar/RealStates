import { Link } from 'react-router-dom';
import { ArrowUpRight, Bath, BedDouble, Heart, MapPin, Maximize2 } from 'lucide-react';
import { usePropertyPreferences } from '../data/properties';

export function formatPrice(price, listingType) {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(price);

  return listingType === 'rent' ? `${formatted}/mo` : formatted;
}

function PropertyCard({ property }) {
  const {
    id,
    title,
    listingType,
    propertyType,
    price,
    location,
    bedrooms,
    bathrooms,
    area,
    image
  } = property;

  const { savedIds, toggleSaved } = usePropertyPreferences();
  const isSaved = savedIds.includes(id);

  return (
    <article className="group sm:h-[445px] bg-white rounded-2xl overflow-hidden border border-paper-200/90 shadow-[0_4px_20px_rgba(27,26,23,0.05)] hover:-translate-y-1.5 hover:shadow-[0_18px_38px_rgba(27,26,23,0.11)] hover:border-paper-300 transition-all duration-300 flex flex-col">
      <div className="relative aspect-[16/10] sm:aspect-auto sm:h-[60%] shrink-0 overflow-hidden bg-paper-200">
        <Link to={`/properties/${id}`} aria-label={`View ${title}`} className="block w-full h-full">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(20,20,22,0.12) 0%, rgba(20,20,22,0) 42%, rgba(20,20,22,0.52) 100%)'
            }}
          />
        </Link>

        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-brand-900 text-[11px] font-bold uppercase tracking-wider shadow-xs">
            {listingType === 'rent' ? 'For Rent' : 'For Sale'}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-brand-950/65 backdrop-blur-xs text-white text-[11px] font-medium">
            {propertyType}
          </span>
        </div>

        <button
          type="button"
          className={`absolute top-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-all shadow-xs ${
            isSaved
              ? 'bg-brand-700 text-white'
              : 'bg-white/90 text-paper-700 hover:bg-white hover:text-brand-700 hover:scale-105'
          }`}
          aria-label={isSaved ? `Remove ${title} from saved` : `Save ${title}`}
          aria-pressed={isSaved}
          onClick={() => toggleSaved(id)}
          title={isSaved ? 'Saved' : 'Save home'}
        >
          <Heart size={15} fill={isSaved ? 'currentColor' : 'none'} />
        </button>

        <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between text-white pointer-events-none">
          <div className="font-display text-xl font-bold tracking-tight drop-shadow-xs">
            {formatPrice(price, listingType)}
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-white/90">
            <MapPin size={13} />
            {location}
          </span>
        </div>
      </div>

      <div className="p-4.5 sm:h-[40%] flex flex-col justify-between">
        <div>
          <h3 className="font-serif text-[1.15rem] font-semibold text-paper-900 leading-snug mb-2 line-clamp-1">
            <Link to={`/properties/${id}`} className="hover:text-brand-700 transition-colors">
              {title}
            </Link>
          </h3>

          <div className="flex items-center justify-between gap-2 text-xs sm:text-[13px] text-paper-600 py-2.5 border-y border-paper-200/80">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <BedDouble size={15} className="text-brand-700" strokeWidth={1.8} />
              {bedrooms} Beds
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Bath size={15} className="text-brand-700" strokeWidth={1.8} />
              {bathrooms} Baths
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Maximize2 size={14} className="text-brand-700" strokeWidth={1.8} />
              {area.toLocaleString()} sq ft
            </span>
          </div>
        </div>

        <div className="pt-2.5">
          <Link
            to={`/properties/${id}`}
            className="w-full inline-flex items-center justify-between px-4 py-2 rounded-xl bg-paper-50 border border-paper-200 text-brand-900 text-sm font-semibold group-hover:bg-brand-900 group-hover:border-brand-900 group-hover:text-white transition-all duration-200"
          >
            <span>Explore Residence</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default PropertyCard;
