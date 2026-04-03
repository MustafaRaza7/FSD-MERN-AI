import { Link } from 'react-router-dom';

const PAGES = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/booking', label: 'Book a Ride' },
  { to: '/contact', label: 'Contact' },
];

const SERVICES = ['Standard Taxi', 'Premium Sedan', 'SUV & XL', 'Airport Transfer', 'Corporate Rides', 'Event Transport'];

export default function Footer() {
  return (
    <footer className="bg-cab-grey-100 border-t border-cab-grey-200 pt-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-cab-grey-200">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="font-display text-xl font-black tracking-tight flex items-center gap-2 mb-4">
              <span>🚕</span>
              <span>Book<span className="text-cab-yellow">_A_</span>Taxi</span>
            </Link>
            <p className="text-cab-grey-500 text-sm leading-relaxed mb-6 max-w-[240px]">
              Your city. Your ride. Always on time, always reliable.
            </p>
            <div className="flex gap-2">
              {['𝕏', 'f', 'in', '▶'].map((icon, i) => (
                <a key={i} href="#!"
                  className="w-9 h-9 rounded-full border border-cab-grey-300 flex items-center justify-center text-xs text-cab-grey-700 hover:border-cab-yellow hover:text-cab-yellow transition-all hover:-translate-y-0.5">
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigate */}
          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-cab-grey-500 mb-5">Navigate</h4>
            <ul className="flex flex-col gap-2.5">
              {PAGES.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-cab-grey-700 hover:text-cab-yellow transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-cab-grey-500 mb-5">Services</h4>
            <ul className="flex flex-col gap-2.5">
              {SERVICES.map(s => (
                <li key={s}>
                  <Link to="/services" className="text-sm text-cab-grey-700 hover:text-cab-yellow transition-colors">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-cab-grey-500 mb-5">Contact</h4>
            <ul className="flex flex-col gap-3">
              {[
                ['📍', '123 Taxi Lane, Metro City'],
                ['📞', '+1 (800) TAX-IRIDE'],
                ['✉️', 'hello@bookatxi.com'],
                ['🕐', '24/7 Always Available'],
              ].map(([icon, text]) => (
                <li key={text} className="flex items-start gap-2 text-sm text-cab-grey-700">
                  <span>{icon}</span><span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cab-grey-500">
          <p>© {new Date().getFullYear()} Book_A_Taxi. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(t => (
              <a key={t} href="#!" className="hover:text-cab-yellow transition-colors">{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
