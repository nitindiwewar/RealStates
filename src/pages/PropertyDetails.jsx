import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Calculator,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  Heart,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Send,
  X
} from 'lucide-react';
import { formatPrice } from '../components/PropertyCard';
import { properties, usePropertyPreferences } from '../data/properties';

function useSmoothOverlay(isOpen, duration = 260) {
  const [mounted, setMounted] = useState(isOpen);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf1;
    let raf2;
    let timer;

    if (isOpen) {
      setMounted(true);
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          setVisible(true);
        });
      });
    } else {
      setVisible(false);
      timer = setTimeout(() => {
        setMounted(false);
      }, duration);
    }

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      clearTimeout(timer);
    };
  }, [isOpen, duration]);

  return { mounted, visible };
}

function PropertyDetails() {
  const { id } = useParams();
  const property = properties.find((item) => String(item.id) === id);
  const { savedIds, toggleSaved } = usePropertyPreferences();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const lightboxAnim = useSmoothOverlay(lightboxOpen);
  const modalAnim = useSmoothOverlay(modalOpen);
  const [inquiry, setInquiry] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(6.25);
  const [loanYears, setLoanYears] = useState(30);

  useEffect(() => {
    setActiveImageIndex(0);
    setLightboxOpen(false);
    setModalOpen(false);
    setSubmitted(false);
    setErrors({});
    if (property) {
      setInquiry({
        name: '',
        email: '',
        phone: '',
        message: `Hi ${property.agent.name}, I would like to schedule a viewing for "${property.title}".`
      });
    }
  }, [id, property]);

  useEffect(() => {
    if (!modalOpen && !lightboxOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
        setLightboxOpen(false);
      } else if (lightboxOpen && property && e.key === 'ArrowRight') {
        setActiveImageIndex((prev) => (prev + 1) % property.images.length);
      } else if (lightboxOpen && property && e.key === 'ArrowLeft') {
        setActiveImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalOpen, lightboxOpen, property]);

  const mortgageEstimate = useMemo(() => {
    if (!property || property.listingType !== 'buy') return null;
    const downPaymentAmount = (property.price * downPaymentPct) / 100;
    const loanPrincipal = property.price - downPaymentAmount;
    const monthlyRate = interestRate / 100 / 12;
    const totalPayments = loanYears * 12;

    if (monthlyRate === 0) {
      return {
        monthly: loanPrincipal / totalPayments,
        downPaymentAmount,
        loanPrincipal
      };
    }

    const factor = Math.pow(1 + monthlyRate, totalPayments);
    const monthly = (loanPrincipal * (monthlyRate * factor)) / (factor - 1);
    return { monthly, downPaymentAmount, loanPrincipal };
  }, [property, downPaymentPct, interestRate, loanYears]);

  if (!property) {
    return (
      <section className="py-16 md:py-20">
        <div className="max-w-[1220px] mx-auto px-6">
          <div className="bg-white border border-paper-200 rounded-2xl py-15 px-6 text-center">
            <h2 className="font-display font-bold text-2xl text-brand-900 mb-2">
              Property Not Found
            </h2>
            <p className="text-paper-500 mb-5">
              The property listing you are looking for may have been removed or moved.
            </p>
            <Link
              to="/properties"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-900 text-white text-sm font-semibold hover:bg-brand-800 transition-all"
            >
              <ArrowLeft size={16} />
              Back to All Projects
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const isSaved = savedIds.includes(property.id);

  const validateInquiry = () => {
    const nextErrors = {};
    if (!inquiry.name.trim() || inquiry.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (inquiry.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!inquiry.message.trim() || inquiry.message.trim().length < 10) {
      nextErrors.message = 'Please enter a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateInquiry();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const initials = property.agent.name
    .split(' ')
    .map((part) => part[0])
    .join('');

  return (
    <section className="py-12 md:py-16">
      <div className="max-w-[1220px] mx-auto px-6">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-paper-500 mb-6" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-brand-900 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/properties" className="hover:text-brand-900 transition-colors">
            Projects
          </Link>
          <span>/</span>
          <span className="text-brand-900 font-semibold">{property.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-[1.65fr_1fr] gap-9 items-start">
          {/* Left Column: Gallery, Overview, Amenities, Mortgage Calculator */}
          <div>
            <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-paper-200 mb-3.5 shadow-md">
              <img
                key={activeImageIndex}
                src={property.images[activeImageIndex]}
                alt={`${property.title} view ${activeImageIndex + 1}`}
                onClick={() => setLightboxOpen(true)}
                className="w-full h-full object-cover cursor-zoom-in photo-fade-in"
              />
              <button
                type="button"
                className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/30 bg-brand-950/70 backdrop-blur-md text-white text-xs font-semibold cursor-pointer hover:bg-brand-900 hover:border-white/60 transition-all"
                onClick={() => setLightboxOpen(true)}
                aria-label="Open fullscreen photo gallery"
              >
                <Expand size={14} />
                <span>
                  Photo {activeImageIndex + 1} of {property.images.length}
                </span>
              </button>
            </div>

            <div className="grid grid-cols-5 gap-3">
              {property.images.map((imgSrc, idx) => (
                <button
                  key={`${imgSrc}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`View photo ${idx + 1}`}
                  className={`rounded-lg overflow-hidden aspect-[16/10] border-2 bg-paper-200 cursor-pointer transition-all ${
                    activeImageIndex === idx
                      ? 'opacity-100 border-brand-900'
                      : 'opacity-70 border-transparent hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgSrc}
                    alt={`${property.title} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="bg-white border border-paper-200 rounded-2xl p-7 shadow-sm mt-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex gap-2 mb-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-brand-900 text-white text-xs font-bold">
                      {property.listingType === 'rent' ? 'For Rent' : 'For Sale'}
                    </span>
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-paper-100 text-brand-900 text-xs font-bold">
                      {property.propertyType}
                    </span>
                  </div>
                  <h1 className="font-display font-bold text-2xl sm:text-3xl text-brand-900 mb-2">
                    {property.title}
                  </h1>
                  <p className="flex items-center gap-1.5 text-sm text-paper-600">
                    <MapPin size={17} className="text-brand-900 shrink-0" />
                    <span>{property.address}</span>
                  </p>
                </div>

                <div className="font-display text-2xl sm:text-3xl font-extrabold text-brand-700">
                  {formatPrice(property.price, property.listingType)}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5">
                <div className="bg-paper-50 border border-paper-200 rounded-xl p-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-100 text-brand-900 flex items-center justify-center">
                    <BedDouble size={20} strokeWidth={1.8} />
                  </div>
                  <span className="block text-xs text-paper-500 mt-2.5">Bedrooms</span>
                  <strong className="text-base text-brand-900">{property.bedrooms} Bedrooms</strong>
                </div>

                <div className="bg-paper-50 border border-paper-200 rounded-xl p-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-100 text-brand-900 flex items-center justify-center">
                    <Bath size={20} strokeWidth={1.8} />
                  </div>
                  <span className="block text-xs text-paper-500 mt-2.5">Bathrooms</span>
                  <strong className="text-base text-brand-900">{property.bathrooms} Bathrooms</strong>
                </div>

                <div className="bg-paper-50 border border-paper-200 rounded-xl p-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-100 text-brand-900 flex items-center justify-center">
                    <Maximize2 size={19} strokeWidth={1.8} />
                  </div>
                  <span className="block text-xs text-paper-500 mt-2.5">Living Area</span>
                  <strong className="text-base text-brand-900">
                    {property.area.toLocaleString()} sq. ft.
                  </strong>
                </div>

                <div className="bg-paper-50 border border-paper-200 rounded-xl p-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-100 text-brand-900 flex items-center justify-center">
                    <Calendar size={19} strokeWidth={1.8} />
                  </div>
                  <span className="block text-xs text-paper-500 mt-2.5">Year Built</span>
                  <strong className="text-base text-brand-900">{property.yearBuilt}</strong>
                </div>
              </div>
            </div>

            <div className="bg-white border border-paper-200 rounded-2xl p-7 shadow-sm mt-7">
              <h2 className="font-display font-bold text-xl text-brand-900 mb-3">
                Property Description
              </h2>
              <p className="text-paper-700 leading-relaxed">{property.description}</p>
            </div>

            <div className="bg-white border border-paper-200 rounded-2xl p-7 shadow-sm mt-7">
              <h2 className="font-display font-bold text-xl text-brand-900">
                Amenities &amp; Features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4.5">
                {property.amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg bg-paper-50 border border-paper-200 text-sm text-paper-700"
                  >
                    <span className="w-6 h-6 rounded-full bg-brand-100 text-brand-900 inline-flex items-center justify-center shrink-0">
                      <Check size={14} strokeWidth={2.4} />
                    </span>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {mortgageEstimate && (
              <div className="bg-white border border-paper-200 rounded-2xl p-7 shadow-sm mt-7">
                <div className="flex items-center gap-2.5 mb-2">
                  <Calculator size={20} className="text-brand-900" />
                  <h2 className="font-display font-bold text-xl text-brand-900">
                    Estimated Monthly Payment
                  </h2>
                </div>
                <p className="text-paper-600 text-sm mb-5">
                  Adjust down payment, interest rate, and loan term to preview estimated monthly
                  principal and interest.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-[1.3fr_0.9fr] gap-6 items-center">
                  <div className="flex flex-col gap-4">
                    <div>
                      <div className="flex justify-between text-sm text-paper-600">
                        <span>Down Payment ({downPaymentPct}%)</span>
                        <strong className="text-brand-900">
                          ${Math.round(mortgageEstimate.downPaymentAmount).toLocaleString()}
                        </strong>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="50"
                        step="5"
                        value={downPaymentPct}
                        onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                        className="w-full mt-1.5 accent-brand-900 cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-sm text-paper-600">
                        <span>Interest Rate</span>
                        <strong className="text-brand-900">{interestRate.toFixed(2)}%</strong>
                      </div>
                      <input
                        type="range"
                        min="3.5"
                        max="9.5"
                        step="0.25"
                        value={interestRate}
                        onChange={(e) => setInterestRate(Number(e.target.value))}
                        className="w-full mt-1.5 accent-brand-900 cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-sm text-paper-600">
                        <span>Loan Term</span>
                        <strong className="text-brand-900">{loanYears} Years</strong>
                      </div>
                      <div className="flex gap-2 mt-2">
                        {[15, 20, 30].map((yr) => (
                          <button
                            key={yr}
                            type="button"
                            onClick={() => setLoanYears(yr)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-all ${
                              loanYears === yr
                                ? 'bg-brand-900 border-brand-900 text-white'
                                : 'bg-white border-paper-300 text-paper-700 hover:border-brand-800'
                            }`}
                          >
                            {yr} yrs
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-paper-100 border border-paper-200 rounded-xl p-6 text-center">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-paper-500 mb-2">
                      Estimated Monthly P&amp;I
                    </span>
                    <strong className="block font-display text-3xl font-extrabold text-brand-700 mb-2">
                      ${Math.round(mortgageEstimate.monthly).toLocaleString()}/mo
                    </strong>
                    <p className="text-xs text-paper-600">
                      Loan Amount: ${Math.round(mortgageEstimate.loanPrincipal).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Sticky Agent Contact Card */}
          <aside className="bg-white border border-paper-200 rounded-2xl p-7 shadow-md lg:sticky lg:top-6">
            <h2 className="font-display font-bold text-xl text-brand-900">
              Speak With the Advisor
            </h2>
            <p className="text-paper-600 text-sm mt-1.5">
              Request a private tour, floor plan, or neighborhood report directly with the
              listing specialist.
            </p>

            <div className="flex items-center gap-3.5 p-4 rounded-xl bg-brand-50 my-5">
              <div className="w-13 h-13 rounded-full bg-brand-900 text-white flex items-center justify-center font-bold text-base shrink-0">
                {initials}
              </div>
              <div>
                <strong className="block text-brand-900">{property.agent.name}</strong>
                <span className="text-xs text-paper-600">{property.agent.role}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 mb-5.5 text-sm text-paper-600">
              <div className="flex items-center gap-2.5">
                <span className="w-7.5 h-7.5 rounded-lg bg-brand-50 border border-paper-200 text-brand-900 inline-flex items-center justify-center shrink-0">
                  <Phone size={14} strokeWidth={1.9} />
                </span>
                <a
                  href={`tel:${property.agent.phone.replace(/[^\d+]/g, '')}`}
                  className="hover:text-brand-900 transition-colors"
                >
                  {property.agent.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-7.5 h-7.5 rounded-lg bg-brand-50 border border-paper-200 text-brand-900 inline-flex items-center justify-center shrink-0">
                  <Mail size={14} strokeWidth={1.9} />
                </span>
                <a
                  href={`mailto:${property.agent.email}`}
                  className="hover:text-brand-900 transition-colors"
                >
                  {property.agent.email}
                </a>
              </div>
            </div>

            <button
              type="button"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-brand-900 text-white text-sm font-semibold hover:bg-brand-800 cursor-pointer transition-all mb-2.5"
              onClick={() => {
                setSubmitted(false);
                setModalOpen(true);
              }}
            >
              Contact Agent
            </button>

            <button
              type="button"
              className={`w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border text-sm font-semibold cursor-pointer transition-all mb-2.5 ${
                isSaved
                  ? 'bg-brand-100 border-brand-800 text-brand-900'
                  : 'border-paper-300 text-brand-900 hover:bg-brand-50'
              }`}
              onClick={() => toggleSaved(property.id)}
            >
              <Heart size={15} fill={isSaved ? 'currentColor' : 'none'} />
              {isSaved ? 'Saved Home' : 'Save Home'}
            </button>

            <Link
              to="/properties"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-paper-300 text-brand-900 text-sm font-semibold hover:bg-brand-50 transition-all"
            >
              <ArrowLeft size={16} />
              Back to Projects
            </Link>
          </aside>
        </div>
      </div>

      {/* Fullscreen Photo Lightbox */}
      {lightboxAnim.mounted &&
        createPortal(
          <div
            className={`fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-6 transition-opacity duration-300 ease-out ${
              lightboxAnim.visible ? 'opacity-100' : 'opacity-0'
            }`}
            role="dialog"
            aria-modal="true"
            aria-label="Property photo gallery"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              className="fixed top-5 right-6 w-11 h-11 rounded-full border border-white/25 bg-white/10 text-white flex items-center justify-center cursor-pointer hover:bg-white hover:text-brand-900 transition-all"
              aria-label="Close gallery"
              onClick={() => setLightboxOpen(false)}
            >
              <X size={22} />
            </button>

            <button
              type="button"
              className="fixed left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-white/25 bg-white/10 text-white flex items-center justify-center cursor-pointer hover:bg-white hover:text-brand-900 transition-all"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation();
                setActiveImageIndex(
                  (prev) => (prev - 1 + property.images.length) % property.images.length
                );
              }}
            >
              <ChevronLeft size={26} />
            </button>

            <div
              className={`max-w-5xl w-full flex flex-col items-center gap-3.5 transition-all duration-300 ease-out ${
                lightboxAnim.visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                key={activeImageIndex}
                src={property.images[activeImageIndex]}
                alt={`${property.title} full photo ${activeImageIndex + 1}`}
                className="max-h-[80vh] w-full object-contain rounded-xl photo-fade-in"
              />
              <div className="w-full flex justify-between text-white/85 text-sm">
                <span>{property.title}</span>
                <span>
                  {activeImageIndex + 1} / {property.images.length}
                </span>
              </div>
            </div>

            <button
              type="button"
              className="fixed right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-white/25 bg-white/10 text-white flex items-center justify-center cursor-pointer hover:bg-white hover:text-brand-900 transition-all"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation();
                setActiveImageIndex((prev) => (prev + 1) % property.images.length);
              }}
            >
              <ChevronRight size={26} />
            </button>
          </div>,
          document.body
        )}

      {/* Contact Agent Modal */}
      {modalAnim.mounted &&
        createPortal(
          <div
            className={`fixed inset-0 z-50 bg-brand-950/65 backdrop-blur-xs flex items-center justify-center p-5 transition-opacity duration-300 ease-out ${
              modalAnim.visible ? 'opacity-100' : 'opacity-0'
            }`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-agent-title"
            onClick={() => setModalOpen(false)}
          >
            <div
              className={`w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-2xl p-7 shadow-xl transition-all duration-300 ease-out ${
                modalAnim.visible
                  ? 'opacity-100 scale-100 translate-y-0'
                  : 'opacity-0 scale-95 translate-y-4'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4.5">
                <div>
                  <h3 id="contact-agent-title" className="font-display font-bold text-lg text-brand-900">
                    Contact {property.agent.name}
                  </h3>
                  <p className="text-xs text-paper-500">{property.title}</p>
                </div>
                <button
                  type="button"
                  className="w-9 h-9 rounded-lg border border-paper-200 bg-white flex items-center justify-center cursor-pointer text-paper-600 hover:text-brand-900 transition-colors"
                  aria-label="Close modal"
                  onClick={() => setModalOpen(false)}
                >
                  <X size={18} />
                </button>
              </div>

              {submitted ? (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-teal-50 text-teal-800 text-sm photo-fade-in">
                  <CheckCircle2 size={20} className="shrink-0 mt-0.5" />
                  <div>
                    <strong>Inquiry sent!</strong>
                    <p className="mt-1">
                      {property.agent.name} has received your request for{' '}
                      <strong>{property.title}</strong> and will reply shortly.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} noValidate className="space-y-3.5">
                  <div>
                    <label
                      htmlFor="agent-name"
                      className="block text-xs font-bold uppercase tracking-wider text-paper-500 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="agent-name"
                      type="text"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-paper-300 bg-white text-sm focus:outline-none focus:border-brand-800"
                      placeholder="John Doe"
                      value={inquiry.name}
                      onChange={(e) => setInquiry({ ...inquiry, name: e.target.value })}
                    />
                    {errors.name && <span className="block text-xs text-red-700 mt-1">{errors.name}</span>}
                  </div>

                  <div>
                    <label
                      htmlFor="agent-email"
                      className="block text-xs font-bold uppercase tracking-wider text-paper-500 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="agent-email"
                      type="email"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-paper-300 bg-white text-sm focus:outline-none focus:border-brand-800"
                      placeholder="john@example.com"
                      value={inquiry.email}
                      onChange={(e) => setInquiry({ ...inquiry, email: e.target.value })}
                    />
                    {errors.email && (
                      <span className="block text-xs text-red-700 mt-1">{errors.email}</span>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="agent-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-paper-500 mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="agent-phone"
                      type="tel"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-paper-300 bg-white text-sm focus:outline-none focus:border-brand-800"
                      placeholder="+1 (555) 234-5678"
                      value={inquiry.phone}
                      onChange={(e) => setInquiry({ ...inquiry, phone: e.target.value })}
                    />
                    {errors.phone && (
                      <span className="block text-xs text-red-700 mt-1">{errors.phone}</span>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="agent-message"
                      className="block text-xs font-bold uppercase tracking-wider text-paper-500 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="agent-message"
                      rows={3}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-paper-300 bg-white text-sm focus:outline-none focus:border-brand-800"
                      value={inquiry.message}
                      onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })}
                    />
                    {errors.message && (
                      <span className="block text-xs text-red-700 mt-1">{errors.message}</span>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-brand-900 text-white text-sm font-semibold hover:bg-brand-800 cursor-pointer transition-all"
                  >
                    <Send size={16} />
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

export default PropertyDetails;
