import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';

const MILESTONES = [
  { year: '2019', event: 'Company founded in Metro City' },
  { year: '2020', event: 'Expanded to 5 cities' },
  { year: '2022', event: '50,000 rides milestone' },
  { year: '2024', event: 'Launched EV fleet program' },
];

const VALUES = [
  { icon: '🛡️', title: 'Safety First', desc: 'Every driver is background-checked, licensed, and trained to the highest standards.' },
  { icon: '⏰', title: 'Always Punctual', desc: 'We respect your time. Our on-time rate is 97.8% across all bookings.' },
  { icon: '💎', title: 'Premium Quality', desc: 'From booking to arrival, we deliver an experience that exceeds expectations.' },
  { icon: '🌍', title: 'Community Driven', desc: 'We partner with local drivers and support the communities we serve.' },
  { icon: '🤝', title: 'Transparent Pricing', desc: 'No surge pricing surprises. What you see is exactly what you pay.' },
  { icon: '♻️', title: 'Sustainable Rides', desc: 'Growing our EV fleet to reduce emissions across every city we serve.' },
];

const TEAM = [
  { name: 'Marcus J.', role: 'CEO & Co-Founder', emoji: '👨‍💼', bio: '15 years in urban mobility and logistics.' },
  { name: 'Aisha P.', role: 'Head of Operations', emoji: '👩‍💻', bio: 'Ensuring every ride goes perfectly smooth.' },
  { name: 'Leo T.', role: 'Chief Driver Officer', emoji: '🧑‍✈️', bio: 'Training our world-class driver network.' },
  { name: 'Nina R.', role: 'Customer Experience', emoji: '👩‍🎤', bio: 'Making every customer interaction memorable.' },
];

export default function About() {
  return (
    <main>
      <PageHero
        tag="Our Story"
        title="We're Redefining"
        accent="City Rides"
        subtitle="Founded in 2019, Book_A_Taxi was built on one belief: getting around your city should be effortless, safe, and affordable for everyone."
      />

      {/* Mission */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[380px_1fr] gap-20 items-start">

          {/* Visual Card */}
          <div className="bg-cab-grey-100 border border-cab-grey-200 rounded-2xl p-10 lg:sticky lg:top-24 animate-fade-up">
            <p className="font-display text-[100px] font-black leading-none text-cab-yellow tracking-tighter">5</p>
            <p className="font-display text-lg font-bold text-cab-grey-700 mb-8">Years of Excellence</p>
            <div className="flex flex-col gap-0">
              {MILESTONES.map(({ year, event }, i) => (
                <div key={year} className={`flex gap-4 items-start py-3 ${i < MILESTONES.length - 1 ? 'border-b border-cab-grey-200' : ''}`}>
                  <span className="font-display text-xs font-bold text-cab-yellow min-w-[40px]">{year}</span>
                  <span className="text-sm text-cab-grey-700 leading-snug">{event}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Text */}
          <div className="animate-fade-up">
            <span className="inline-block bg-cab-yellow text-cab-black font-display text-[11px] font-bold tracking-[0.12em] uppercase px-4 py-1.5 rounded-full mb-5">
              Our Mission
            </span>
            <h2 className="font-display text-[clamp(28px,4vw,44px)] font-black tracking-tight mb-6">
              Making Every Journey Count
            </h2>
            <p className="text-cab-grey-700 text-base leading-[1.85] mb-4">
              At Book_A_Taxi, we believe transportation is more than just moving from A to B — it's about the experience in between. We've built a platform that connects riders with professional, friendly drivers who take pride in every ride they deliver.
            </p>
            <p className="text-cab-grey-700 text-base leading-[1.85] mb-8">
              Our technology powers seamless booking, real-time tracking, and transparent pricing, so you always know exactly what to expect. No guessing, no stress — just great rides.
            </p>
            <Link to="/booking"
              className="inline-flex font-display font-bold text-sm bg-cab-yellow text-cab-black px-8 py-4 rounded-full hover:bg-cab-yellow-dark hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cab-yellow/30 transition-all">
              Book Your First Ride →
            </Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-cab-grey-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block bg-cab-yellow text-cab-black font-display text-[11px] font-bold tracking-[0.12em] uppercase px-4 py-1.5 rounded-full mb-4">Core Values</span>
            <h2 className="font-display text-[clamp(30px,5vw,52px)] font-black tracking-tight mb-3">What Drives Us</h2>
            <p className="text-cab-grey-700 text-base max-w-md mx-auto">The principles behind every decision we make.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {VALUES.map(({ icon, title, desc }) => (
              <div key={title}
                className="bg-cab-black border border-cab-grey-200 rounded-2xl p-8 hover:border-cab-yellow hover:-translate-y-1 transition-all duration-200">
                <div className="text-4xl mb-4">{icon}</div>
                <h3 className="font-display text-lg font-bold mb-2">{title}</h3>
                <p className="text-cab-grey-700 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block bg-cab-yellow text-cab-black font-display text-[11px] font-bold tracking-[0.12em] uppercase px-4 py-1.5 rounded-full mb-4">The Team</span>
            <h2 className="font-display text-[clamp(30px,5vw,52px)] font-black tracking-tight mb-3">People Behind the Wheel</h2>
            <p className="text-cab-grey-700 text-base max-w-md mx-auto">A passionate team dedicated to making your ride perfect.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TEAM.map(({ name, role, emoji, bio }) => (
              <div key={name}
                className="bg-cab-grey-100 border border-cab-grey-200 rounded-2xl p-8 text-center hover:border-cab-yellow hover:-translate-y-1 transition-all duration-200">
                <div className="text-5xl mb-4">{emoji}</div>
                <h3 className="font-display text-base font-bold mb-1">{name}</h3>
                <p className="text-[11px] font-bold uppercase tracking-widest text-cab-yellow mb-3">{role}</p>
                <p className="text-xs text-cab-grey-700 leading-relaxed">{bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner title="Ride with the best team in the city" subtitle="Safe, reliable, and always on time." />
    </main>
  );
}
