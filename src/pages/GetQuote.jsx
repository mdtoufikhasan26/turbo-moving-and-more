import { useState } from 'react';
import { ArrowRight, Calendar, CheckCircle2, MapPin, ShieldCheck, Truck } from 'lucide-react';
import { SERVICES } from '../data/services';

const LOAD_SIZES = [
  'Single Item / Small Load',
  '1–2 Bedroom',
  '3–4 Bedroom',
  'Office / Commercial',
  'Full Cleanout',
];

export default function GetQuote() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState(SERVICES[0].id);
  const [selectedSize, setSelectedSize] = useState(LOAD_SIZES[1]);

  const activeService = SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];
  const ActiveIcon = activeService.icon;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  };

  return (
    <div className="bg-white text-slate-900">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#070E1D] to-[#0F1F42] pt-36 pb-20 text-center text-white">
        <div className="mx-auto max-w-3xl px-6">
          <span className="mb-3 inline-block text-xs font-bold tracking-widest text-[#7DB0FF] uppercase">
            Free &bull; No-Obligation Estimate
          </span>
          <h1 className="mb-4 text-4xl font-extrabold sm:text-5xl">Get a Free Moving Quote</h1>
          <p className="text-base text-slate-300 sm:text-lg">
            Select your service, enter your move details, and receive a fast, transparent estimate.
          </p>
        </div>
      </section>

      {/* Split Quote Builder */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl lg:grid-cols-12">
            {/* Left: Dynamic Service Preview & Guarantees */}
            <div className="relative flex flex-col justify-between overflow-hidden bg-[#070E1D] p-10 text-white lg:col-span-5">
              <div className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 -skew-x-12 bg-[#0057FF]/20" />

              <div>
                <p className="mb-4 text-xs font-bold tracking-widest text-[#7DB0FF] uppercase">
                  Selected Service
                </p>

                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0057FF] text-white">
                  <ActiveIcon className="h-7 w-7" />
                </div>

                <h2 className="mb-3 text-2xl font-extrabold text-white">
                  {activeService.title}
                </h2>
                <p className="mb-6 text-sm leading-relaxed text-slate-300">
                  {activeService.fullDesc}
                </p>

                <div className="space-y-2.5 border-t border-white/10 pt-5">
                  <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                    Included Sub-Services
                  </p>
                  {activeService.subServices.slice(0, 4).map((sub) => (
                    <div key={sub} className="flex items-center gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4D8BFF]" />
                      <span>{sub}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 space-y-3 border-t border-white/10 pt-6 text-xs text-slate-300">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-[#4D8BFF]" />
                  <span>Licensed &amp; Insured &bull; Zero Hidden Fees</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Truck className="h-4 w-4 text-[#4D8BFF]" />
                  <span>Commercial-Grade Trucks &amp; Moving Blankets</span>
                </div>
              </div>
            </div>

            {/* Right: Quote Form */}
            <div className="p-8 sm:p-12 lg:col-span-7">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Service Selector */}
                <div>
                  <label className="mb-2 block text-xs font-bold tracking-wider text-slate-500 uppercase">
                    1. Choose Service *
                  </label>
                  <select
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800 focus:border-[#0057FF] focus:bg-white focus:outline-none"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Load Size Pills */}
                <div>
                  <label className="mb-2 block text-xs font-bold tracking-wider text-slate-500 uppercase">
                    2. Property / Load Size
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {LOAD_SIZES.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                          selectedSize === size
                            ? 'bg-[#0057FF] text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Locations & Date */}
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-500 uppercase">
                      Pick-Up Zip *
                    </label>
                    <div className="relative">
                      <MapPin className="absolute top-3.5 left-3 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        required
                        placeholder="Origin zip"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pr-3 pl-9 text-sm focus:border-[#0057FF] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-500 uppercase">
                      Drop-Off Zip
                    </label>
                    <div className="relative">
                      <MapPin className="absolute top-3.5 left-3 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Destination zip"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pr-3 pl-9 text-sm focus:border-[#0057FF] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-500 uppercase">
                      Move Date *
                    </label>
                    <div className="relative">
                      <Calendar className="absolute top-3.5 left-3 h-4 w-4 text-slate-400" />
                      <input
                        type="date"
                        required
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pr-3 pl-9 text-sm focus:border-[#0057FF] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-500 uppercase">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#0057FF] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-500 uppercase">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(555) 123-4567"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#0057FF] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-500 uppercase">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#0057FF] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-500 uppercase">
                    Additional Details
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Stairs, heavy items, packing needs, or special instructions..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#0057FF] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0057FF] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#0057FF]/25 transition hover:bg-[#0041C4]"
                >
                  Request Free Quote <ArrowRight className="h-4 w-4" />
                </button>

                {submitted && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
                    Thank you! Your quote request for <strong>{activeService.title}</strong> (
                    {selectedSize}) has been received. Our team will contact you shortly.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
