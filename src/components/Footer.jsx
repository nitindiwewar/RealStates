import { Link } from 'react-router-dom';
import { Building2, Mail, MapPin, Phone } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-brand-950 text-white/80 pt-16 pb-8">
      <div className="max-w-[1220px] mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] gap-10 pb-11 border-b border-white/15">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-display font-extrabold text-xl text-white mb-3.5"
            >
              <span className="w-10 h-10 rounded-xl bg-white text-brand-950 flex items-center justify-center">
                <Building2 size={21} />
              </span>
              <span>Horizon Estates</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-white/75">
              Residential property advisors helping buyers and renters find sunlit, livable
              homes across premier neighborhoods.
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-white text-base mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-white/75 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/properties" className="text-white/75 hover:text-white transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  to="/properties?saved=1"
                  className="text-white/75 hover:text-white transition-colors"
                >
                  Saved Homes
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/75 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/75 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-white text-base mb-4">Property Types</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/properties?type=House"
                  className="text-white/75 hover:text-white transition-colors"
                >
                  Modern Houses
                </Link>
              </li>
              <li>
                <Link
                  to="/properties?type=Apartment"
                  className="text-white/75 hover:text-white transition-colors"
                >
                  Urban Apartments
                </Link>
              </li>
              <li>
                <Link
                  to="/properties?type=Villa"
                  className="text-white/75 hover:text-white transition-colors"
                >
                  Luxury Villas
                </Link>
              </li>
              <li>
                <Link
                  to="/properties?type=Townhouse"
                  className="text-white/75 hover:text-white transition-colors"
                >
                  Townhouses
                </Link>
              </li>
              <li>
                <Link
                  to="/properties?type=Penthouse"
                  className="text-white/75 hover:text-white transition-colors"
                >
                  Penthouses
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-white text-base mb-4">Contact Office</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 text-white flex items-center justify-center shrink-0">
                  <MapPin size={15} strokeWidth={1.85} />
                </span>
                <span>450 Lexington Avenue, Suite 1800, New York, NY 10017</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 text-white flex items-center justify-center shrink-0">
                  <Phone size={15} strokeWidth={1.85} />
                </span>
                <a href="tel:+12125550190" className="hover:text-white transition-colors">
                  +1 (212) 555-0190
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 text-white flex items-center justify-center shrink-0">
                  <Mail size={15} strokeWidth={1.85} />
                </span>
                <a
                  href="mailto:hello@horizonestates.com"
                  className="hover:text-white transition-colors"
                >
                  hello@horizonestates.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
          <p>&copy; {new Date().getFullYear()} Horizon Estates. All rights reserved.</p>
          <p>Residential Architecture &amp; Advisory</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
