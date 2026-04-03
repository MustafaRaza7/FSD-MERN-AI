import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const isActive = (to) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-all duration-300
      ${scrolled ? 'bg-cab-black/90 backdrop-blur-xl border-b border-white/10 shadow-xl shadow-black/40' : ''}`}>

      {/* Desktop bar */}
      <div className="max-w-6xl mx-auto px-6 h-full flex items-center gap-10">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-black tracking-tight shrink-0">
          <span className="text-2xl">🚕</span>
          <span>
            Book<span className="text-cab-yellow">_A_</span>Taxi
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1 flex-1">
          {NAV_LINKS.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                className={`font-display text-sm font-medium px-4 py-2 rounded-full transition-all duration-200
                  ${isActive(to)
                    ? 'text-cab-yellow bg-cab-yellow/10'
                    : 'text-cab-grey-700 hover:text-cab-cream hover:bg-white/8'}`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link
          to="/booking"
          className="hidden md:inline-flex items-center gap-2 font-display text-sm font-bold px-6 py-2.5 rounded-full bg-cab-yellow text-cab-black hover:bg-cab-yellow-dark transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cab-yellow/30 shrink-0"
        >
          Book a Ride
        </Link>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          className="md:hidden ml-auto flex flex-col gap-[5px] p-2"
        >
          <span className={`block w-6 h-0.5 bg-cab-cream transition-all duration-200 origin-center
            ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`block w-6 h-0.5 bg-cab-cream transition-all duration-200
            ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-cab-cream transition-all duration-200 origin-center
            ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden bg-cab-grey-100 border-b border-cab-grey-200 overflow-hidden transition-all duration-500
        ${menuOpen ? 'max-h-96' : 'max-h-0'}`}>
        <ul className="flex flex-col gap-1 p-4 pb-6">
          {NAV_LINKS.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                className={`block font-display font-medium text-base px-4 py-3 rounded-xl transition-all
                  ${isActive(to) ? 'text-cab-yellow bg-cab-yellow/8' : 'text-cab-grey-700 hover:text-cab-yellow'}`}
              >
                {label}
              </Link>
            </li>
          ))}
          <li className="mt-2">
            <Link
              to="/booking"
              className="block text-center font-display font-bold text-sm bg-cab-yellow text-cab-black px-6 py-3 rounded-full hover:bg-cab-yellow-dark transition-colors"
            >
              Book a Ride
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
