import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';

const SERVICES = [
  { icon: '🚕', name: 'Standard Taxi', price: 'From $5', badge: 'Most Popular', desc: 'Comfortable, air-conditioned vehicles perfect for everyday city commutes and short trips.', features: ['Sedan vehicle', 'Up to 4 passengers', 'AC & heating', 'Real-time tracking', 'Driver rating system'] },
  { icon: '🚙', name: 'Premium Sedan', price: 'From $15', badge: 'Business Choice', desc: 'Luxury rides in high-end vehicles for business travel, client meetings, and special occasions.', features: ['Luxury sedan', 'Up to 3 passengers', 'Wi-Fi on board', 'Complimentary water', 'Professional driver'] },
  { icon: '🚐', name: 'SUV & XL', price: 'From $20', badge: 'Groups & Families', desc: 'Spacious SUVs and XL vehicles ideal for group travel, family outings, and large luggage.', features: ['SUV / minivan', 'Up to 7 passengers', 'Extra luggage space', 'Child seat available', 'Group discounts'] },
  { icon: '✈️', name: 'Airport Transfer', price: 'From $25', badge: 'Airport Special', desc: 'Stress-free airport pickups and drop-offs with flight tracking and meet-and-greet service.', features: ['Flight monitoring', 'Meet & greet', 'Free wait time (60 min)', 'Fixed pricing', '24/7 availability'] },
  { icon: '🏢', name: 'Corporate Rides', price: 'Custom quote', badge: 'Corporate', desc: 'Tailored corporate transportation solutions with monthly invoicing and dedicated account management.', features: ['Dedicated fleet', 'Monthly billing', 'Priority support', 'Multiple users', 'Expense reports'] },
  { icon: '🎉', name: 'Event Transport', price: 'From $50', badge: 'Special Events', desc: 'Professional transport for weddings, parties, concerts, and corporate events.', features: ['Decorated vehicles', 'Champagne option', 'Group booking', 'Red carpet arrival', 'Flexible scheduling'] },
];

const WHY = [
  { icon: '🔒', label: 'Secure Payments', sub: 'All major cards, PayPal & cash accepted' },
  { icon: '📡', label: 'Live Tracking', sub: 'Watch your driver approach in real-time' },
  { icon: '🌟', label: 'Top-Rated Drivers', sub: 'Average 4.9 stars across 50,000+ rides' },
  { icon: '📞', label: '24/7 Support', sub: 'Human support anytime you need us' },
];

const FAQS = [
  { q: 'How do I cancel a booking?', a: 'You can cancel a booking up to 15 minutes before pickup with no charge through the booking page or by calling our support line.' },
  { q: 'Is there a luggage limit?', a: 'Standard and Premium rides allow up to 2 standard bags. SUV & XL rides have no luggage restrictions.' },
  { q: 'Are your drivers background-checked?', a: 'Absolutely. Every driver undergoes a comprehensive background check, driving record review, and in-person interview before joining our fleet.' },
  { q: 'Can I book in advance?', a: 'Yes! You can schedule a ride up to 30 days in advance through the booking form with your preferred date and time.' },
];

export default function Services() {
  return (
    <main>
      <PageHero
        tag="Our Fleet"
        title="A Ride for"
        accent="Every Journey"
        subtitle="From quick city hops to executive transfers — choose the ride that perfectly matches your needs and budget."
      />

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map(({ icon, name, price, badge, desc, features }) => (
              <div key={name}
                className="bg-cab-grey-100 border border-cab-grey-200 rounded-2xl p-8 flex flex-col hover:border-cab-yellow hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30 transition-all duration-200">
                <div className="flex items-start justify-between mb-1">
                  <span className="text-5xl">{icon}</span>
                  <span className="font-display text-[10px] font-bold uppercase tracking-wider bg-cab-yellow/12 text-cab-yellow border border-cab-yellow/30 px-3 py-1 rounded-full">
                    {badge}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-black tracking-tight mt-4 mb-1">{name}</h3>
                <p className="font-display text-3xl font-black text-cab-yellow tracking-tight mb-3">{price}</p>
                <p className="text-cab-grey-700 text-sm leading-relaxed mb-5">{desc}</p>
                <ul className="flex flex-col gap-2 flex-1 mb-6">
                  {features.map(f => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-cab-grey-700">
                      <span className="text-cab-yellow font-bold text-base">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link to="/booking"
                  className="block text-center font-display font-bold text-sm bg-cab-yellow text-cab-black py-3.5 rounded-full hover:bg-cab-yellow-dark transition-colors mt-auto">
                  Book This Ride
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-24 bg-cab-grey-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block bg-cab-yellow text-cab-black font-display text-[11px] font-bold tracking-[0.12em] uppercase px-4 py-1.5 rounded-full mb-4">Why Book_A_Taxi</span>
            <h2 className="font-display text-[clamp(30px,5vw,52px)] font-black tracking-tight">Built Around You</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY.map(({ icon, label, sub }) => (
              <div key={label}
                className="text-center bg-cab-black border border-cab-grey-200 rounded-2xl p-8 hover:border-cab-yellow hover:-translate-y-1 transition-all duration-200">
                <span className="text-5xl block mb-4">{icon}</span>
                <p className="font-display font-bold text-base mb-2">{label}</p>
                <p className="text-sm text-cab-grey-700">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block bg-cab-yellow text-cab-black font-display text-[11px] font-bold tracking-[0.12em] uppercase px-4 py-1.5 rounded-full mb-4">FAQ</span>
            <h2 className="font-display text-[clamp(30px,5vw,52px)] font-black tracking-tight">Common Questions</h2>
          </div>
          <div className="flex flex-col">
            {FAQS.map(({ q, a }, i) => (
              <div key={q} className={`py-7 ${i < FAQS.length - 1 ? 'border-b border-cab-grey-200' : ''}`}>
                <h4 className="font-display text-lg font-bold mb-3">{q}</h4>
                <p className="text-cab-grey-700 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner title="Ready to experience the difference?" subtitle="Book your first ride in under 60 seconds." />
    </main>
  );
}
