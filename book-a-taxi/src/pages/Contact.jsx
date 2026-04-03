import { useState } from 'react';
import PageHero from '../components/PageHero';

const CONTACT_INFO = [
  { icon: '📍', title: 'Visit Us', detail: '123 Taxi Lane, Metro City, MC 10001' },
  { icon: '📞', title: 'Call Us', detail: '+1 (800) TAX-IRIDE' },
  { icon: '✉️', title: 'Email Us', detail: 'hello@bookatxi.com' },
  { icon: '🕐', title: 'Hours', detail: 'Open 24 hours, 7 days a week' },
];

const inputCls = `w-full bg-cab-grey-200 border border-cab-grey-300 rounded-xl px-4 py-3.5 text-cab-cream text-sm placeholder-cab-grey-500
  focus:outline-none focus:border-cab-yellow focus:ring-2 focus:ring-cab-yellow/10 transition-all`;

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => { e.preventDefault(); setSent(true); };

  return (
    <main>
      <PageHero
        tag="Get In Touch"
        title="We'd Love to"
        accent="Hear from You"
        subtitle="Have a question, feedback, or need support? Our team is ready to help you any time."
      />

      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[360px_1fr] gap-16 items-start">

          {/* Info Panel */}
          <div className="animate-fade-up">
            <h2 className="font-display text-2xl font-black tracking-tight mb-2">Contact Information</h2>
            <p className="text-cab-grey-700 text-sm mb-8">Reach us through any of the channels below.</p>

            <div className="flex flex-col gap-4 mb-10">
              {CONTACT_INFO.map(({ icon, title, detail }) => (
                <div key={title}
                  className="flex gap-4 items-start bg-cab-grey-100 border border-cab-grey-200 rounded-xl p-5 hover:border-cab-yellow transition-colors">
                  <span className="text-2xl shrink-0">{icon}</span>
                  <div>
                    <p className="font-display text-[10px] font-bold uppercase tracking-widest text-cab-yellow mb-1">{title}</p>
                    <p className="text-sm text-cab-grey-700">{detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[11px] font-bold uppercase tracking-widest text-cab-grey-500 mb-3">Follow us</p>
            <div className="flex gap-2 flex-wrap">
              {['𝕏 Twitter', 'f Facebook', 'in LinkedIn'].map(s => (
                <a key={s} href="#!"
                  className="font-display text-xs font-bold border border-cab-grey-300 text-cab-grey-700 px-4 py-2 rounded-full hover:border-cab-yellow hover:text-cab-yellow transition-all">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-cab-grey-100 border border-cab-grey-200 rounded-2xl p-10 animate-fade-up">
            {sent ? (
              <div className="flex flex-col items-center text-center gap-5 py-12">
                <span className="text-7xl animate-bounce2">🎉</span>
                <h3 className="font-display text-3xl font-black">Message Sent!</h3>
                <p className="text-cab-grey-700 text-sm max-w-xs leading-relaxed">
                  Thanks for reaching out. We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="font-display font-bold text-sm bg-cab-yellow text-cab-black px-8 py-3.5 rounded-full hover:bg-cab-yellow-dark transition-colors mt-2">
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <h2 className="font-display text-2xl font-black tracking-tight mb-2">Send a Message</h2>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-cab-grey-700 tracking-wide">Your Name</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange}
                      placeholder="John Smith" required className={inputCls} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-cab-grey-700 tracking-wide">Email Address</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange}
                      placeholder="john@email.com" required className={inputCls} />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-cab-grey-700 tracking-wide">Subject</label>
                  <select name="subject" value={form.subject} onChange={handleChange} required className={inputCls}>
                    <option value="">Select a subject</option>
                    {['General Inquiry', 'Booking Support', 'Driver Partnership', 'Corporate Accounts', 'Feedback & Complaints', 'Other'].map(o => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-cab-grey-700 tracking-wide">Your Message</label>
                  <textarea name="message" value={form.message} onChange={handleChange}
                    rows="5" placeholder="Tell us how we can help..." required className={inputCls + ' resize-y'} />
                </div>

                <button type="submit"
                  className="w-full font-display font-bold text-sm bg-cab-yellow text-cab-black py-4 rounded-full hover:bg-cab-yellow-dark hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cab-yellow/30 transition-all mt-1">
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
