import { useState } from 'react';
import { Link } from 'react-router-dom';

/* ─── Constants ─────────────────────────────────── */
const SERVICE_OPTIONS = [
  { value: 'standard',  label: '🚕 Standard Taxi',   desc: 'Everyday comfort · From $5' },
  { value: 'premium',   label: '🚙 Premium Sedan',    desc: 'Luxury travel · From $15' },
  { value: 'suv',       label: '🚐 SUV & XL',         desc: 'Group rides · From $20' },
  { value: 'airport',   label: '✈️ Airport Transfer', desc: 'Flight-tracked · From $25' },
  { value: 'corporate', label: '🏢 Corporate Ride',   desc: 'Business class · Custom' },
  { value: 'event',     label: '🎉 Event Transport',  desc: 'Special occasions · From $50' },
];

const PAYMENT_METHODS = [
  { value: 'card',     label: '💳 Credit Card' },
  { value: 'paypal',   label: '📱 PayPal' },
  { value: 'cash',     label: '💵 Cash' },
  { value: 'bank',     label: '🏦 Bank Transfer' },
];

const STEP_FIELDS = {
  1: ['firstName', 'lastName', 'email', 'phone'],
  2: ['service', 'pickup', 'dropoff', 'date', 'time', 'passengers'],
  3: ['payment', 'agree'],
};

/* ─── Validation engine ──────────────────────────── */
function validate(f) {
  const e = {};
  // Step 1
  if (!f.firstName.trim())               e.firstName  = 'First name is required.';
  else if (f.firstName.trim().length < 2) e.firstName  = 'Must be at least 2 characters.';
  if (!f.lastName.trim())                e.lastName   = 'Last name is required.';
  const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!f.email.trim())                   e.email      = 'Email address is required.';
  else if (!emailRx.test(f.email))       e.email      = 'Enter a valid email address.';
  const phoneRx = /^[+]?[\d\s\-().]{7,15}$/;
  if (!f.phone.trim())                   e.phone      = 'Phone number is required.';
  else if (!phoneRx.test(f.phone))       e.phone      = 'Enter a valid phone number.';
  // Step 2
  if (!f.service)                        e.service    = 'Please select a service type.';
  if (!f.pickup.trim())                  e.pickup     = 'Pickup location is required.';
  else if (f.pickup.trim().length < 5)   e.pickup     = 'Please enter a full address (min 5 chars).';
  if (!f.dropoff.trim())                 e.dropoff    = 'Drop-off location is required.';
  else if (f.dropoff.trim().length < 5)  e.dropoff    = 'Please enter a full address (min 5 chars).';
  else if (f.pickup.trim().toLowerCase() === f.dropoff.trim().toLowerCase())
                                         e.dropoff    = 'Drop-off must differ from pickup location.';
  if (!f.date)                           e.date       = 'Ride date is required.';
  else {
    const sel = new Date(f.date);
    const today = new Date(); today.setHours(0,0,0,0);
    if (sel < today)                     e.date       = 'Date cannot be in the past.';
  }
  if (!f.time)                           e.time       = 'Pickup time is required.';
  if (!f.passengers)                     e.passengers = 'Number of passengers is required.';
  else if (+f.passengers < 1)            e.passengers = 'At least 1 passenger required.';
  else if (+f.passengers > 12)           e.passengers = 'Maximum 12 passengers.';
  // Step 3
  if (!f.payment)                        e.payment    = 'Please select a payment method.';
  if (!f.agree)                          e.agree      = 'You must accept the terms to proceed.';
  return e;
}

/* ─── Small reusable components ─────────────────── */
const inputBase = (hasErr) =>
  `w-full bg-cab-grey-200 border rounded-xl px-4 py-3.5 text-cab-cream text-sm placeholder-cab-grey-500
   focus:outline-none transition-all focus:ring-2
   ${hasErr
     ? 'border-cab-red focus:border-cab-red focus:ring-cab-red/15'
     : 'border-cab-grey-300 focus:border-cab-yellow focus:ring-cab-yellow/10'}`;

function FieldError({ msg }) {
  if (!msg) return null;
  return (
    <p className="flex items-center gap-1.5 text-cab-red text-xs mt-1 animate-fade-up">
      <span>⚠</span> {msg}
    </p>
  );
}

function Label({ children, required }) {
  return (
    <label className="text-xs font-medium text-cab-grey-700 tracking-wide">
      {children}{required && <span className="text-cab-red ml-0.5">*</span>}
    </label>
  );
}

function Field({ label, error, required, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label required={required}>{label}</Label>
      {children}
      <FieldError msg={error} />
    </div>
  );
}

/* ─── Main component ─────────────────────────────── */
export default function Booking() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    service: '', pickup: '', dropoff: '',
    date: '', time: '', passengers: '1', luggage: 'none',
    payment: '', notes: '', agree: false,
  });
  const [errors, setErrors]   = useState({});
  const [touched, setTouched] = useState({});
  const [step, setStep]       = useState(1);
  const [submitted, setSubmitted] = useState(false);

  /* Live re-validate touched field */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    const updated = { ...form, [name]: val };
    setForm(updated);
    if (touched[name]) {
      const all = validate(updated);
      setErrors(prev => ({ ...prev, [name]: all[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const all = validate(form);
    setErrors(prev => ({ ...prev, [name]: all[name] }));
  };

  /* Validate only this step's fields */
  const stepErrors = (s) => {
    const all = validate(form);
    return Object.fromEntries(STEP_FIELDS[s].filter(k => all[k]).map(k => [k, all[k]]));
  };

  const handleNext = () => {
    const errs = stepErrors(step);
    const newTouched = Object.fromEntries(STEP_FIELDS[step].map(k => [k, true]));
    setTouched(prev => ({ ...prev, ...newTouched }));
    setErrors(prev => ({ ...prev, ...errs }));
    if (Object.keys(errs).length === 0) setStep(s => s + 1);
  };

  const handleBack = () => setStep(s => s - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    const all = validate(form);
    setTouched(Object.fromEntries(Object.keys(form).map(k => [k, true])));
    setErrors(all);
    if (Object.keys(all).length === 0) setSubmitted(true);
  };

  const resetAll = () => {
    setForm({ firstName:'',lastName:'',email:'',phone:'',service:'',pickup:'',dropoff:'',date:'',time:'',passengers:'1',luggage:'none',payment:'',notes:'',agree:false });
    setErrors({}); setTouched({}); setStep(1); setSubmitted(false);
  };

  /* ─── Success screen ─── */
  if (submitted) {
    const svc = SERVICE_OPTIONS.find(s => s.value === form.service);
    return (
      <main className="min-h-screen flex items-center justify-center px-6 pt-[72px] pb-20">
        <div className="bg-cab-grey-100 border border-cab-grey-200 rounded-2xl p-14 max-w-lg w-full text-center flex flex-col items-center gap-5">
          <span className="text-8xl animate-bounce2">🎉</span>
          <h2 className="font-display text-4xl font-black tracking-tight">Booking Confirmed!</h2>
          <p className="text-cab-grey-700 text-sm leading-relaxed">
            Your ride has been booked. A confirmation will be sent to{' '}
            <strong className="text-cab-cream">{form.email}</strong>.
          </p>

          {/* Summary */}
          <div className="w-full bg-cab-grey-200 rounded-xl p-5 text-left flex flex-col gap-2.5">
            {[
              ['Service', svc?.label],
              ['From', form.pickup],
              ['To', form.dropoff],
              ['Date & Time', `${form.date} at ${form.time}`],
              ['Passengers', form.passengers],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 text-sm">
                <span className="text-cab-grey-500 shrink-0">{k}</span>
                <strong className="text-cab-cream text-right font-medium">{v}</strong>
              </div>
            ))}
          </div>

          <div className="flex gap-3 flex-wrap justify-center mt-2">
            <button onClick={resetAll}
              className="font-display font-bold text-sm bg-cab-yellow text-cab-black px-8 py-3.5 rounded-full hover:bg-cab-yellow-dark transition-colors">
              Book Another Ride
            </button>
            <Link to="/"
              className="font-display font-bold text-sm border border-white/25 text-cab-cream px-8 py-3.5 rounded-full hover:border-cab-yellow hover:text-cab-yellow transition-all">
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  /* ─── Progress indicator ─── */
  const STEPS_LABELS = ['Your Details', 'Ride Info', 'Confirm'];

  /* ─── Booking form ─── */
  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-[42vh] flex items-end pt-[72px] bg-cab-grey-100 border-b border-cab-grey-200 overflow-hidden">
        <div className="absolute top-[-20%] right-[-5%] w-[500px] h-[500px] rounded-full bg-cab-yellow/10 blur-[80px] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 py-16 animate-fade-up">
          <span className="inline-block bg-cab-yellow text-cab-black font-display text-[11px] font-bold tracking-[0.12em] uppercase px-4 py-1.5 rounded-full mb-5">
            Reserve Your Seat
          </span>
          <h1 className="font-display text-[clamp(36px,5vw,64px)] font-black tracking-tight leading-[1.05] mb-4">
            Book Your <span className="text-cab-yellow">Perfect Ride</span>
          </h1>
          <p className="text-cab-grey-700 text-base max-w-md leading-relaxed">
            Fill in the details below and we'll match you with the best driver in minutes.
          </p>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-2xl mx-auto">

          {/* ── Progress Bar ── */}
          <div className="flex items-center justify-center mb-10">
            {STEPS_LABELS.map((label, i) => {
              const s = i + 1;
              const active = step === s;
              const done   = step > s;
              return (
                <div key={s} className="flex items-center">
                  <div className="flex flex-col items-center gap-1.5">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-sm transition-all
                      ${done   ? 'bg-cab-green text-white border-2 border-cab-green'
                      : active ? 'bg-cab-yellow text-cab-black border-2 border-cab-yellow'
                      :          'bg-cab-grey-200 text-cab-grey-500 border-2 border-cab-grey-300'}`}>
                      {done ? '✓' : s}
                    </div>
                    <span className={`text-[11px] font-display font-bold hidden sm:block transition-colors
                      ${done ? 'text-cab-green' : active ? 'text-cab-cream' : 'text-cab-grey-500'}`}>
                      {label}
                    </span>
                  </div>
                  {s < 3 && (
                    <div className={`w-16 sm:w-24 h-0.5 mx-2 mb-5 transition-colors ${done ? 'bg-cab-green' : 'bg-cab-grey-300'}`} />
                  )}
                </div>
              );
            })}
          </div>

          {/* ── Form Card ── */}
          <div className="bg-cab-grey-100 border border-cab-grey-200 rounded-2xl p-8 sm:p-10">
            <form onSubmit={handleSubmit} noValidate>

              {/* ══ STEP 1 — Personal Info ══ */}
              {step === 1 && (
                <div className="flex flex-col gap-5 animate-fade-up">
                  <div className="mb-2">
                    <h2 className="font-display text-2xl font-black tracking-tight mb-1">Personal Information</h2>
                    <p className="text-cab-grey-700 text-sm">Tell us a bit about yourself so we can prepare your ride.</p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="First Name" error={touched.firstName && errors.firstName} required>
                      <input name="firstName" value={form.firstName} onChange={handleChange} onBlur={handleBlur}
                        type="text" placeholder="John" className={inputBase(touched.firstName && errors.firstName)} />
                    </Field>
                    <Field label="Last Name" error={touched.lastName && errors.lastName} required>
                      <input name="lastName" value={form.lastName} onChange={handleChange} onBlur={handleBlur}
                        type="text" placeholder="Smith" className={inputBase(touched.lastName && errors.lastName)} />
                    </Field>
                  </div>

                  <Field label="Email Address" error={touched.email && errors.email} required>
                    <input name="email" value={form.email} onChange={handleChange} onBlur={handleBlur}
                      type="email" placeholder="john@example.com" className={inputBase(touched.email && errors.email)} />
                  </Field>

                  <Field label="Phone Number" error={touched.phone && errors.phone} required>
                    <input name="phone" value={form.phone} onChange={handleChange} onBlur={handleBlur}
                      type="tel" placeholder="+1 (555) 000-0000" className={inputBase(touched.phone && errors.phone)} />
                  </Field>
                </div>
              )}

              {/* ══ STEP 2 — Ride Details ══ */}
              {step === 2 && (
                <div className="flex flex-col gap-5 animate-fade-up">
                  <div className="mb-2">
                    <h2 className="font-display text-2xl font-black tracking-tight mb-1">Ride Details</h2>
                    <p className="text-cab-grey-700 text-sm">Where are you headed and when?</p>
                  </div>

                  {/* Service selector */}
                  <div className="flex flex-col gap-1.5">
                    <Label required>Service Type</Label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {SERVICE_OPTIONS.map(({ value, label, desc }) => (
                        <label key={value}
                          className={`flex flex-col gap-1 p-3.5 rounded-xl border cursor-pointer transition-all
                            ${form.service === value
                              ? 'border-cab-yellow bg-cab-yellow/8'
                              : 'border-cab-grey-300 bg-cab-grey-200 hover:border-cab-yellow/50'}`}>
                          <input type="radio" name="service" value={value} checked={form.service === value}
                            onChange={handleChange} onBlur={handleBlur} className="hidden" />
                          <span className="font-display text-xs font-bold leading-tight">{label}</span>
                          <span className="text-[11px] text-cab-grey-500">{desc}</span>
                        </label>
                      ))}
                    </div>
                    <FieldError msg={touched.service && errors.service} />
                  </div>

                  <Field label="Pickup Location" error={touched.pickup && errors.pickup} required>
                    <input name="pickup" value={form.pickup} onChange={handleChange} onBlur={handleBlur}
                      type="text" placeholder="e.g. 123 Main Street, Metro City"
                      className={inputBase(touched.pickup && errors.pickup)} />
                  </Field>

                  <Field label="Drop-off Location" error={touched.dropoff && errors.dropoff} required>
                    <input name="dropoff" value={form.dropoff} onChange={handleChange} onBlur={handleBlur}
                      type="text" placeholder="e.g. Metro City Airport, Terminal 2"
                      className={inputBase(touched.dropoff && errors.dropoff)} />
                  </Field>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Field label="Ride Date" error={touched.date && errors.date} required>
                      <input name="date" value={form.date} onChange={handleChange} onBlur={handleBlur}
                        type="date" min={new Date().toISOString().split('T')[0]}
                        className={inputBase(touched.date && errors.date)} />
                    </Field>
                    <Field label="Pickup Time" error={touched.time && errors.time} required>
                      <input name="time" value={form.time} onChange={handleChange} onBlur={handleBlur}
                        type="time" className={inputBase(touched.time && errors.time)} />
                    </Field>
                    <Field label="Passengers" error={touched.passengers && errors.passengers} required>
                      <select name="passengers" value={form.passengers} onChange={handleChange} onBlur={handleBlur}
                        className={inputBase(touched.passengers && errors.passengers)}>
                        {[...Array(12)].map((_, i) => (
                          <option key={i+1} value={i+1}>{i+1} {i === 0 ? 'Passenger' : 'Passengers'}</option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Field label="Luggage">
                    <select name="luggage" value={form.luggage} onChange={handleChange}
                      className={inputBase(false)}>
                      <option value="none">No luggage</option>
                      <option value="carry-on">Carry-on only</option>
                      <option value="standard">1–2 Standard bags</option>
                      <option value="large">3+ Large bags</option>
                    </select>
                  </Field>

                  <Field label="Special Requests (optional)">
                    <textarea name="notes" value={form.notes} onChange={handleChange}
                      rows="3" placeholder="Child seat, wheelchair access, preferred route..."
                      className={inputBase(false) + ' resize-y'} />
                  </Field>
                </div>
              )}

              {/* ══ STEP 3 — Confirm & Pay ══ */}
              {step === 3 && (
                <div className="flex flex-col gap-6 animate-fade-up">
                  <div className="mb-2">
                    <h2 className="font-display text-2xl font-black tracking-tight mb-1">Confirm & Pay</h2>
                    <p className="text-cab-grey-700 text-sm">Review your booking and select a payment method.</p>
                  </div>

                  {/* Summary */}
                  <div className="bg-cab-grey-200 rounded-xl overflow-hidden">
                    <div className="bg-cab-grey-300/50 px-5 py-3 flex items-center justify-between">
                      <p className="font-display text-xs font-bold uppercase tracking-widest text-cab-yellow">Booking Summary</p>
                      <button type="button" onClick={() => setStep(1)}
                        className="font-display text-xs font-bold text-cab-grey-700 hover:text-cab-yellow transition-colors">
                        ✏️ Edit
                      </button>
                    </div>
                    <div className="p-5 flex flex-col gap-2.5">
                      {[
                        ['Passenger', `${form.firstName} ${form.lastName}`],
                        ['Email',     form.email],
                        ['Phone',     form.phone],
                        ['Service',   SERVICE_OPTIONS.find(s => s.value === form.service)?.label || '—'],
                        ['From',      form.pickup || '—'],
                        ['To',        form.dropoff || '—'],
                        ['Date & Time', form.date ? `${form.date} at ${form.time}` : '—'],
                        ['Passengers', form.passengers],
                        ...(form.notes ? [['Notes', form.notes]] : []),
                      ].map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-4 text-sm">
                          <span className="text-cab-grey-500 shrink-0 min-w-[90px]">{k}</span>
                          <strong className="text-cab-cream text-right font-medium">{v}</strong>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Payment */}
                  <div className="flex flex-col gap-2">
                    <Label required>Payment Method</Label>
                    <div className="grid grid-cols-2 gap-3">
                      {PAYMENT_METHODS.map(({ value, label }) => (
                        <label key={value}
                          className={`flex items-center justify-center gap-2 p-3.5 rounded-xl border cursor-pointer transition-all font-display text-sm font-bold
                            ${form.payment === value
                              ? 'border-cab-yellow bg-cab-yellow/8 text-cab-yellow'
                              : 'border-cab-grey-300 bg-cab-grey-200 text-cab-grey-700 hover:border-cab-yellow/50'}`}>
                          <input type="radio" name="payment" value={value} checked={form.payment === value}
                            onChange={handleChange} onBlur={handleBlur} className="hidden" />
                          {label}
                        </label>
                      ))}
                    </div>
                    <FieldError msg={touched.payment && errors.payment} />
                  </div>

                  {/* Terms checkbox */}
                  <div>
                    <label className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-colors
                      ${touched.agree && errors.agree ? 'border-cab-red bg-cab-red/5' : 'border-cab-grey-300 bg-cab-grey-200 hover:border-cab-yellow/50'}`}>
                      <input type="checkbox" name="agree" checked={form.agree}
                        onChange={handleChange} onBlur={handleBlur}
                        className="mt-0.5 w-4 h-4 accent-[#F5C518] shrink-0 cursor-pointer" />
                      <span className="text-sm text-cab-grey-700 leading-relaxed">
                        I agree to the{' '}
                        <a href="#!" className="text-cab-yellow hover:underline">Terms of Service</a>
                        {' '}and{' '}
                        <a href="#!" className="text-cab-yellow hover:underline">Privacy Policy</a>.
                        I confirm all details above are accurate.
                      </span>
                    </label>
                    <FieldError msg={touched.agree && errors.agree} />
                  </div>
                </div>
              )}

              {/* ── Navigation buttons ── */}
              <div className={`flex gap-3 pt-6 mt-6 border-t border-cab-grey-200 ${step > 1 ? 'justify-between' : 'justify-end'}`}>
                {step > 1 && (
                  <button type="button" onClick={handleBack}
                    className="font-display font-bold text-sm border border-white/25 text-cab-cream px-7 py-3.5 rounded-full hover:border-cab-yellow hover:text-cab-yellow transition-all">
                    ← Back
                  </button>
                )}
                {step < 3 ? (
                  <button type="button" onClick={handleNext}
                    className="font-display font-bold text-sm bg-cab-yellow text-cab-black px-8 py-3.5 rounded-full hover:bg-cab-yellow-dark hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cab-yellow/25 transition-all">
                    Next Step →
                  </button>
                ) : (
                  <button type="submit"
                    className="font-display font-bold text-base bg-cab-yellow text-cab-black px-10 py-4 rounded-full hover:bg-cab-yellow-dark hover:-translate-y-0.5 hover:shadow-xl hover:shadow-cab-yellow/30 transition-all">
                    🎉 Confirm Booking
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-2.5 justify-center mt-6">
            {['🔒 Secure Booking', '⚡ Instant Confirmation', '📞 24/7 Support', '💰 No Hidden Fees'].map(b => (
              <span key={b}
                className="text-xs text-cab-grey-500 bg-cab-grey-100 border border-cab-grey-200 px-4 py-2 rounded-full">
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
