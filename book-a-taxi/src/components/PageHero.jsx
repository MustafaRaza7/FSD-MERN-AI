export default function PageHero({ tag, title, accent, subtitle }) {
  return (
    <section className="relative min-h-[50vh] flex items-end pt-[72px] bg-cab-grey-100 border-b border-cab-grey-200 overflow-hidden">
      {/* Glow */}
      <div className="absolute top-[-20%] right-[-5%] w-[500px] h-[500px] rounded-full bg-cab-yellow/10 blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 py-20 animate-fade-up">
        <span className="inline-block bg-cab-yellow text-cab-black font-display text-[11px] font-bold tracking-[0.12em] uppercase px-4 py-1.5 rounded-full mb-5">
          {tag}
        </span>
        <h1 className="font-display text-[clamp(38px,6vw,72px)] font-black tracking-tight leading-[1.05] mb-5">
          {title}<br />
          <span className="text-cab-yellow">{accent}</span>
        </h1>
        {subtitle && (
          <p className="text-cab-grey-700 text-lg leading-relaxed max-w-[560px]">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
