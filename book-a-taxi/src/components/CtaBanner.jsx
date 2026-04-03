import { Link } from 'react-router-dom';

export default function CtaBanner({ title, subtitle }) {
  return (
    <section className="bg-cab-yellow py-16">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-8">
        <div>
          <h2 className="font-display text-[clamp(22px,4vw,38px)] font-black tracking-tight text-cab-black leading-tight mb-1">
            {title}
          </h2>
          <p className="text-black/60 text-base">{subtitle}</p>
        </div>
        <Link
          to="/booking"
          className="shrink-0 inline-flex items-center gap-2 font-display font-bold text-base bg-cab-black text-cab-yellow px-8 py-4 rounded-full hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-200"
        >
          Book a Ride →
        </Link>
      </div>
    </section>
  );
}
