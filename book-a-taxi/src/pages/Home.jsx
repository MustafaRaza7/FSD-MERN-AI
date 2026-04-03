import { Link } from 'react-router-dom';
import CtaBanner from '../components/CtaBanner';

const STATS = [
  { value: '50K+', label: 'Happy Riders' },
  { value: '200+', label: 'Expert Drivers' },
  { value: '4.9★', label: 'Average Rating' },
  { value: '24/7', label: 'Always Available' },
];

const STEPS = [
  { step: '01', icon: '📍', title: 'Set Your Pickup', desc: 'Enter your pickup and drop-off locations with our smart address search.' },
  { step: '02', icon: '🚗', title: 'Choose Your Ride', desc: 'Pick from Standard, Premium, SUV, or Airport transfer options.' },
  { step: '03', icon: '✅', title: 'Confirm & Ride', desc: 'Confirm your booking and a driver will reach you in minutes.' },
];

const SERVICES_PREVIEW = [
  { icon: '🚕', title: 'Standard Taxi', desc: 'Comfortable everyday rides at unbeatable prices.', price: 'From $5' },
  { icon: '🚙', title: 'Premium Sedan', desc: 'Luxury vehicles for business and special occasions.', price: 'From $15' },
  { icon: '🚐', title: 'SUV & XL', desc: 'Space for groups and extra luggage on any journey.', price: 'From $20' },
  { icon: '✈️', title: 'Airport Transfer', desc: 'Reliable airport pickups and drop-offs tracked live.', price: 'From $25' },
];

const TESTIMONIALS = [
  { name: 'Sarah M.', role: 'Business Executive', text: 'Book_A_Taxi has completely changed how I get around. Always on time, spotless cars!', stars: 5 },
  { name: 'James K.', role: 'Frequent Traveller', text: 'Airport runs used to stress me out. Now I just book and relax. Incredible service.', stars: 5 },
  { name: 'Priya L.', role: 'Daily Commuter', text: 'The drivers are so professional and the app is super easy to use. 10/10!', stars: 5 },
];

export default function Home() {
  const today = new Date().toISOString().split('T')[0];

  return (
    <main>
      {/* ========== HERO ========== */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-[72px]">
        {/* Grid bg */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(245,197,24,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(245,197,24,0.04) 1px,transparent 1px)',
            backgroundSize: '60px 60px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%,black 40%,transparent 100%)',
          }} />
        {/* Glow */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-cab-yellow/10 blur-[80px] pointer-events-none" />

        {/* Content */}
        <div className="max-w-6xl mx-auto px-6 w-full grid lg:grid-cols-[1fr_420px] gap-16 items-center py-20">
          {/* Left */}
          <div className="animate-fade-up">
            <span className="inline-block bg-cab-yellow text-cab-black font-display text-[11px] font-bold tracking-[0.12em] uppercase px-4 py-1.5 rounded-full mb-7">
              🚀 Fast. Safe. Reliable.
            </span>
            <h1 className="font-display text-[clamp(52px,8vw,92px)] font-black tracking-[-0.04em] leading-[1.0] mb-6">
              Your Ride,<br />
              <span className="text-cab-yellow">Your Rules.</span>
            </h1>
            <p className="text-cab-grey-700 text-lg leading-relaxed mb-10 max-w-[460px]">
              Book a taxi in seconds. No surge pricing surprises, no hidden fees — just a comfortable ride from point A to B.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/booking"
                className="inline-flex items-center gap-2 font-display font-bold text-base bg-cab-yellow text-cab-black px-10 py-5 rounded-full hover:bg-cab-yellow-dark hover:-translate-y-0.5 hover:shadow-xl hover:shadow-cab-yellow/30 transition-all duration-200">
                Book Now →
              </Link>
              <Link to="/services"
                className="inline-flex items-center gap-2 font-display font-bold text-base border border-white/25 text-cab-cream px-10 py-5 rounded-full hover:border-cab-yellow hover:text-cab-yellow hover:-translate-y-0.5 transition-all duration-200">
                Explore Services
              </Link>
            </div>
          </div>

          {/* Quick Book Card */}
          <div className="animate-fade-up bg-cab-grey-100 border border-cab-grey-200 rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
            <div className="bg-cab-yellow px-6 py-4">
              <span className="font-display text-xs font-black uppercase tracking-[0.1em] text-cab-black">⚡ Quick Book</span>
            </div>
            <div className="p-6 flex flex-col gap-4">
              {[
                { label: '📍 Pickup Location', placeholder: 'Enter pickup address', type: 'text' },
                { label: '🏁 Drop-off Location', placeholder: 'Enter destination', type: 'text' },
              ].map(({ label, placeholder, type }) => (
                <div key={label} className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-medium uppercase tracking-wider text-cab-grey-500">{label}</label>
                  <input type={type} placeholder={placeholder}
                    className="bg-cab-grey-200 border border-cab-grey-300 rounded-xl px-4 py-3 text-cab-cream text-sm placeholder-cab-grey-500 focus:outline-none focus:border-cab-yellow focus:ring-2 focus:ring-cab-yellow/10 transition-all" />
                </div>
              ))}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: '📅 Date', type: 'date', def: today },
                  { label: '🕐 Time', type: 'time', def: '09:00' },
                ].map(({ label, type, def }) => (
                  <div key={label} className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-medium uppercase tracking-wider text-cab-grey-500">{label}</label>
                    <input type={type} defaultValue={def}
                      className="bg-cab-grey-200 border border-cab-grey-300 rounded-xl px-4 py-3 text-cab-cream text-sm focus:outline-none focus:border-cab-yellow focus:ring-2 focus:ring-cab-yellow/10 transition-all" />
                  </div>
                ))}
              </div>
              <Link to="/booking"
                className="w-full text-center font-display font-bold text-sm bg-cab-yellow text-cab-black py-3.5 rounded-full hover:bg-cab-yellow-dark transition-colors mt-1">
                Find My Ride
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-2 md:grid-cols-4 border-t border-cab-grey-200">
          {STATS.map(({ value, label }, i) => (
            <div key={label}
              className={`flex flex-col items-center gap-1 py-7 text-center ${i < 3 ? 'border-r border-cab-grey-200' : ''}`}>
              <span className="font-display text-3xl font-black text-cab-yellow tracking-tight">{value}</span>
              <span className="text-xs text-cab-grey-500">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ========== HOW IT WORKS ========== */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block bg-cab-yellow text-cab-black font-display text-[11px] font-bold tracking-[0.12em] uppercase px-4 py-1.5 rounded-full mb-4">
              Simple Process
            </span>
            <h2 className="font-display text-[clamp(30px,5vw,52px)] font-black tracking-tight mb-3">How It Works</h2>
            <p className="text-cab-grey-700 text-base max-w-md mx-auto">Get from booking to boarding in just three easy steps.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 relative">
            {STEPS.map(({ step, icon, title, desc }, i) => (
              <div key={step} className="relative bg-cab-grey-100 border border-cab-grey-200 rounded-2xl p-9 hover:border-cab-yellow hover:-translate-y-1 transition-all duration-200">
                <p className="font-display text-[11px] font-black uppercase tracking-widest text-cab-yellow mb-5">{step}</p>
                <div className="text-[42px] mb-4">{icon}</div>
                <h3 className="font-display text-xl font-bold mb-3">{title}</h3>
                <p className="text-cab-grey-700 text-sm leading-relaxed">{desc}</p>
                {i < 2 && (
                  <span className="hidden md:block absolute top-1/2 -right-4 -translate-y-1/2 text-2xl text-cab-yellow z-10">→</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SERVICES PREVIEW ========== */}
      <section className="py-24 bg-cab-grey-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block bg-cab-yellow text-cab-black font-display text-[11px] font-bold tracking-[0.12em] uppercase px-4 py-1.5 rounded-full mb-4">
              What We Offer
            </span>
            <h2 className="font-display text-[clamp(30px,5vw,52px)] font-black tracking-tight">Rides for Every Need</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES_PREVIEW.map(({ icon, title, desc, price }) => (
              <div key={title}
                className="bg-cab-black border border-cab-grey-200 rounded-2xl p-7 flex flex-col hover:border-cab-yellow hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40 transition-all duration-200">
                <div className="text-4xl mb-4">{icon}</div>
                <h3 className="font-display text-lg font-bold mb-2">{title}</h3>
                <p className="text-cab-grey-700 text-sm leading-relaxed flex-1 mb-5">{desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-cab-yellow">{price}</span>
                  <Link to="/booking"
                    className="text-xs font-display font-bold bg-cab-grey-200 text-cab-cream px-3 py-1.5 rounded-full hover:bg-cab-yellow hover:text-cab-black transition-all">
                    Book →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services"
              className="inline-flex font-display font-bold text-sm border border-white/25 text-cab-cream px-8 py-3.5 rounded-full hover:border-cab-yellow hover:text-cab-yellow transition-all">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIALS ========== */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block bg-cab-yellow text-cab-black font-display text-[11px] font-bold tracking-[0.12em] uppercase px-4 py-1.5 rounded-full mb-4">
              Testimonials
            </span>
            <h2 className="font-display text-[clamp(30px,5vw,52px)] font-black tracking-tight">Riders Love Us</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(({ name, role, text, stars }) => (
              <div key={name}
                className="bg-cab-grey-100 border border-cab-grey-200 rounded-2xl p-8 hover:border-cab-yellow transition-colors">
                <div className="text-cab-yellow tracking-widest text-lg mb-4">{'★'.repeat(stars)}</div>
                <p className="text-cab-grey-700 text-sm leading-[1.85] italic mb-6">"{text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-cab-yellow flex items-center justify-center font-display font-black text-lg text-cab-black shrink-0">
                    {name[0]}
                  </div>
                  <div>
                    <p className="font-display font-bold text-sm">{name}</p>
                    <p className="text-xs text-cab-grey-500">{role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner title="Ready for your next ride?" subtitle="Join 50,000+ happy riders who trust Book_A_Taxi daily." />
    </main>
  );
}
