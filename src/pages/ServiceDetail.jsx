import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, CheckCircle2, PhoneCall, ShieldCheck } from 'lucide-react';
import { SERVICES } from '../data/services';

export default function ServiceDetail() {
  const { id } = useParams();
  const ref = useRef(null);
  const [submitted, setSubmitted] = useState(false);

  const service = SERVICES.find((s) => s.id === id) || SERVICES[0];
  const Icon = service.icon;
  const otherServices = SERVICES.filter((s) => s.id !== service.id);

  const handleQuote = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  };

  useEffect(() => {
    setSubmitted(false);
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      gsap.from('.sd-fade', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
      });
    }, ref);
    return () => ctx.revert();
  }, [id]);

  return (
    <div ref={ref} className="bg-white text-slate-900">
      {/* 1. Service-Specific Hero with Unique Background Image */}
      <section className="relative overflow-hidden bg-[#070E1D] pt-36 pb-24 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('${service.image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070E1D]/90 via-[#070E1D]/80 to-[#070E1D]/60" />

        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="sd-fade mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#7DB0FF] uppercase backdrop-blur-sm">
            <Icon className="h-4 w-4 text-[#4D8BFF]" />
            Turbo Moving &amp; More Service
          </div>

          <h1 className="sd-fade mb-4 max-w-3xl text-4xl font-extrabold text-white sm:text-5xl">
            {service.title}
          </h1>

          <p className="sd-fade mb-8 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {service.fullDesc}
          </p>

          <div className="sd-fade flex flex-wrap gap-4">
            <Link
              to="/get-quote"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0057FF] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0057FF]/30 transition hover:bg-[#0041C4]"
            >
              Get a Free Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <PhoneCall className="h-4 w-4" /> Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Sub-Services & Quick Quote Form */}
      <section className="py-24">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-12">
          {/* Left: Included Sub-Services & Guarantees */}
          <div className="lg:col-span-7">
            <span className="mb-2 inline-block text-xs font-bold tracking-widest text-[#0057FF] uppercase">
              What&apos;s Included
            </span>
            <h2 className="mb-6 text-3xl font-extrabold text-[#070E1D]">
              {service.title} Sub-Services
            </h2>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {service.subServices.map((sub, idx) => (
                <div key={sub} className="flex items-center gap-4 py-4">
                  <span className="text-xs font-extrabold text-[#0057FF]">0{idx + 1}</span>
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0057FF]" />
                  <span className="text-base font-semibold text-[#070E1D]">{sub}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl bg-slate-50 p-7">
              <div className="mb-2 flex items-center gap-2.5 text-sm font-bold text-[#070E1D]">
                <ShieldCheck className="h-5 w-5 text-[#0057FF]" />
                Moving at the Speed of Trust
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                Every {service.title.toLowerCase()} job includes a uniformed crew, commercial-grade
                trucks, moving blankets, dollies, and upfront pricing with zero hidden fees.
              </p>
            </div>
          </div>

          {/* Right: Quick Quote Form for This Service */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-[#070E1D] p-8 text-white shadow-xl">
              <span className="mb-2 inline-block text-xs font-bold tracking-widest text-[#7DB0FF] uppercase">
                Fast Estimate
              </span>
              <h3 className="mb-6 text-2xl font-extrabold text-white">
                Book {service.title}
              </h3>

              <form onSubmit={handleQuote} className="space-y-4">
                <input
                  type="text"
                  required
                  placeholder="Your Full Name *"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#0057FF] focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number *"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#0057FF] focus:outline-none"
                />
                <input
                  type="text"
                  required
                  placeholder="Pick-Up Zip / City *"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#0057FF] focus:outline-none"
                />
                <input
                  type="date"
                  required
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white focus:border-[#0057FF] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0057FF] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0041C4]"
                >
                  Request Free Quote <ArrowRight className="h-4 w-4" />
                </button>
                {submitted && (
                  <p className="text-center text-xs font-semibold text-emerald-400">
                    Quote request for {service.title} received! We will call you shortly.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Explore Other Services */}
      <section className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h3 className="mb-8 text-2xl font-extrabold text-[#070E1D]">
            Explore Other Services
          </h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {otherServices.map((s) => {
              const OtherIcon = s.icon;
              return (
                <Link
                  key={s.id}
                  to={`/services/${s.id}`}
                  className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-[#0057FF]"
                >
                  <OtherIcon className="mb-3 h-5 w-5 text-[#0057FF]" />
                  <p className="text-sm font-bold text-[#070E1D] group-hover:text-[#0057FF]">
                    {s.title}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
