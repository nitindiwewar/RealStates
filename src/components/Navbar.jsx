import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Building2, Heart, Menu, X } from 'lucide-react';
import { usePropertyPreferences } from '../data/properties';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { savedIds } = usePropertyPreferences();
  const searchParams = new URLSearchParams(location.search);
  const isSavedView = location.pathname === '/properties' && searchParams.get('saved') === '1';
  const isProjectsActive =
    (location.pathname.startsWith('/properties') || location.pathname === '/projects') &&
    !isSavedView;
  const isOverHero = location.pathname === '/';

  const closeMenu = () => setMenuOpen(false);

  const navLinkClass = (active) =>
    [
      'relative px-3.5 py-2 text-[0.94rem] transition-all duration-200',
      'after:content-[""] after:absolute after:left-3.5 after:right-3.5 after:bottom-1 after:h-0.5 after:rounded-full after:transition-transform after:duration-200 after:origin-center',
      isOverHero
        ? `after:bg-white ${active ? 'text-white font-semibold after:scale-x-100' : 'text-white/85 font-medium hover:text-white after:scale-x-0 hover:after:scale-x-100'}`
        : `after:bg-brand-700 ${active ? 'text-brand-900 font-semibold after:scale-x-100' : 'text-paper-600 font-medium hover:text-brand-900 after:scale-x-0 hover:after:scale-x-100'}`
    ].join(' ');

  return (
    <header
      className={
        isOverHero
          ? 'absolute top-0 left-0 right-0 z-50 bg-transparent'
          : 'static bg-transparent border-b border-paper-200'
      }
    >
      <div className="max-w-[1220px] mx-auto px-6 flex items-center justify-between h-[76px] gap-6">
        <Link
          to="/"
          onClick={closeMenu}
          className={`inline-flex items-center gap-2.5 font-display font-extrabold text-xl tracking-tight ${
            isOverHero ? 'text-white' : 'text-brand-900'
          }`}
        >
          <span
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
              isOverHero
                ? 'bg-white/15 border border-white/30 text-white'
                : 'bg-brand-900 text-white shadow-sm'
            }`}
          >
            <Building2 size={21} />
          </span>
          <span>
            Horizon
            <span className={isOverHero ? 'text-white/75 font-semibold' : 'text-paper-500 font-semibold'}>
              Estates
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-2 list-none">
            <li>
              <NavLink to="/" end className={({ isActive }) => navLinkClass(isActive)}>
                Home
              </NavLink>
            </li>
            <li>
              <Link to="/properties" className={navLinkClass(isProjectsActive)}>
                Projects
              </Link>
            </li>
            <li>
              <NavLink to="/about" className={({ isActive }) => navLinkClass(isActive)}>
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={({ isActive }) => navLinkClass(isActive)}>
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/properties?saved=1"
            aria-label={`Saved homes (${savedIds.length})`}
            className={`inline-flex items-center gap-2 px-2.5 py-2 text-sm font-semibold transition-colors ${
              isOverHero
                ? isSavedView
                  ? 'text-white'
                  : 'text-white/90 hover:text-white'
                : isSavedView
                  ? 'text-brand-700'
                  : 'text-brand-900 hover:text-brand-700'
            }`}
          >
            <Heart size={15} fill={savedIds.length > 0 ? 'currentColor' : 'none'} />
            <span>Saved</span>
            <span
              className={`inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full text-xs font-bold ${
                isOverHero ? 'bg-white text-brand-900' : 'bg-brand-900 text-white'
              }`}
            >
              {savedIds.length}
            </span>
          </Link>
        </div>

        <button
          type="button"
          className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border cursor-pointer transition-colors ${
            isOverHero
              ? 'border-white/30 bg-brand-950/40 text-white'
              : 'border-paper-200 bg-transparent text-brand-900'
          }`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div
        className={`md:hidden grid transition-all duration-300 ease-out bg-white shadow-lg ${
          menuOpen
            ? 'grid-rows-[1fr] opacity-100 border-t border-paper-200'
            : 'grid-rows-[0fr] opacity-0 pointer-events-none border-t border-transparent'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col gap-2 px-6 pt-4 pb-6">
            <NavLink
              to="/"
              end
              onClick={closeMenu}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive ? 'font-semibold text-brand-900 bg-paper-100' : 'text-paper-600'
                }`
              }
            >
              Home
            </NavLink>
            <Link
              to="/properties"
              onClick={closeMenu}
              className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                isProjectsActive ? 'font-semibold text-brand-900 bg-paper-100' : 'text-paper-600'
              }`}
            >
              Projects
            </Link>
            <NavLink
              to="/about"
              onClick={closeMenu}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive ? 'font-semibold text-brand-900 bg-paper-100' : 'text-paper-600'
                }`
              }
            >
              About Us
            </NavLink>
            <NavLink
              to="/contact"
              onClick={closeMenu}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive ? 'font-semibold text-brand-900 bg-paper-100' : 'text-paper-600'
                }`
              }
            >
              Contact
            </NavLink>
            <Link
              to="/properties?saved=1"
              onClick={closeMenu}
              className={`px-3 py-2 rounded-lg text-sm inline-flex items-center gap-2 transition-colors ${
                isSavedView ? 'font-semibold text-brand-900 bg-paper-100' : 'text-paper-600'
              }`}
            >
              <Heart size={16} />
              <span>Saved Homes ({savedIds.length})</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
