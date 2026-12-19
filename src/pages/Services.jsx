import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, CheckCircle2, PhoneCall } from 'lucide-react';
import { SERVICES } from '../data/services';

export default function Services() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.svc-fade', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="bg-white text-slate-900">
      {/* 1. Hero Header */}
      <section className="bg-gradient-to-br from-[#070E1D] to-[#0F1F42] pt-36 pb-20 text-center text-white">
        <div className="mx-auto max-w-4xl px-6">
          <span className="svc-fade mb-3 inline-block text-xs font-bold tracking-widest text-[#7DB0FF] uppercase">
            What We Do
          </span>
          <h1 className="svc-fade mb-4 text-4xl font-extrabold sm:text-5xl">
            Our Moving &amp; Hauling Services
          </h1>
          <p className="svc-fade mx-auto mb-10 max-w-2xl text-base text-slate-300 sm:text-lg">
            Every service is backed by trained professionals, commercial-grade equipment, and
            transparent upfront pricing.
          </p>

          {/* Quick Jump Pills */}
          <div className="svc-fade flex flex-wrap justify-center gap-2">
            {SERVICES.map((s, idx) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-[#0057FF] hover:bg-[#0057FF] hover:text-white"
              >
                0{idx + 1}. {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Editorial Alternating Service Rows */}
      <section className="divide-y divide-slate-200">
        {SERVICES.map((service, idx) => {
          const Icon = service.icon;
          const isEven = idx % 2 === 1;

          return (
            <div
              key={service.id}
              id={service.id}
              className={`scroll-mt-24 py-20 ${isEven ? 'bg-slate-50' : 'bg-white'}`}
            >
              <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-12">
                {/* Left: Title & Description */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : ''}`}>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="inline-flex h-8 w-10 -skew-x-12 items-center justify-center bg-[#0057FF] text-xs font-extrabold text-white">
                      <span className="skew-x-12">0{idx + 1}</span>
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#0057FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h2 className="mb-3 text-3xl font-extrabold text-[#070E1D]">{service.title}</h2>
                  <p className="mb-6 text-base leading-relaxed text-slate-600">
                    {service.fullDesc}
                  </p>

                  <Link
                    to={`/services/${service.id}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0057FF] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#0057FF]/20 transition hover:bg-[#0041C4]"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                {/* Right: Image + Sub-Services */}
                <div className={`space-y-6 lg:col-span-6 ${isEven ? 'lg:order-1' : ''}`}>
                  <div className="relative overflow-hidden rounded-2xl shadow-lg">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-64 w-full object-cover sm:h-72"
                    />
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                    <p className="mb-3 text-xs font-bold tracking-widest text-[#0057FF] uppercase">
                      Included Sub-Services
                    </p>
                    <ul className="grid gap-2.5 sm:grid-cols-2">
                      {service.subServices.map((sub) => (
                        <li
                          key={sub}
                          className="flex items-center gap-2.5 text-sm font-medium text-slate-700"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0057FF]" />
                          <span>{sub}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* 3. Final CTA */}
      <section className="bg-[#0057FF] py-16 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 px-6 text-center md:flex-row md:text-left">
          <div>
            <h2 className="mb-2 text-3xl font-extrabold text-white">
              Need a Custom Moving or Cleanout Plan?
            </h2>
            <p className="max-w-xl text-sm text-white/90 sm:text-base">
              Tell us what you need moved, packed, or cleared out and we will build a tailored
              quote.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/get-quote"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#0057FF] transition hover:bg-slate-100"
            >
              Get Free Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <PhoneCall className="h-4 w-4" /> Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
