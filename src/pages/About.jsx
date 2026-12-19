import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Award, CheckCircle2, Clock, PhoneCall, ShieldCheck, Truck } from 'lucide-react';

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Dependability & Trust',
    desc: 'We show up on time within your scheduled window and communicate clearly at every step of your move.',
  },
  {
    icon: Award,
    title: 'Careful Handling',
    desc: 'Every item—from fragile heirlooms to heavy office equipment—is padded, wrapped, and secured.',
  },
  {
    icon: Clock,
    title: 'Honest, Upfront Pricing',
    desc: 'Zero hidden fees or surprise charges. You get a clear, straightforward estimate before moving day.',
  },
];

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-fade', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="bg-white text-slate-900">
      {/* 1. Page Header */}
      <section className="bg-gradient-to-br from-[#070E1D] to-[#0F1F42] pt-36 pb-20 text-center text-white">
        <div className="mx-auto max-w-3xl px-6">
          <span className="about-fade mb-3 inline-block text-xs font-bold tracking-widest text-[#7DB0FF] uppercase">
            Who We Are
          </span>
          <h1 className="about-fade mb-4 text-4xl font-extrabold sm:text-5xl">
            About Turbo Moving &amp; More
          </h1>
          <p className="about-fade text-base text-slate-300 sm:text-lg">
            Driven by reliability, speed, and respect for every home, office, and property we serve.
          </p>
        </div>
      </section>

      {/* 2. Our Story & Mission */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12">
          <div className="about-fade lg:col-span-6">
            <span className="mb-2 inline-block text-xs font-bold tracking-widest text-[#0057FF] uppercase">
              Our Story
            </span>
            <h2 className="mb-4 text-3xl font-extrabold text-[#070E1D] sm:text-4xl">
              Moving at the Speed of Trust
            </h2>
            <p className="mb-4 leading-relaxed text-slate-600">
              Turbo Moving &amp; More was founded with a simple mission: to take the stress out of
              moving, delivery, and property cleanouts. Whether you are relocating your family home,
              moving an entire office, or need a reliable crew for furniture delivery and free
              eviction pick ups, we show up on time and get the job done right.
            </p>
            <p className="mb-8 leading-relaxed text-slate-600">
              Our trained professionals use commercial-grade trucks, heavy-duty moving blankets,
              and proven loading techniques to protect your property from start to finish.
            </p>

            <div className="mb-8 grid grid-cols-2 gap-3 text-sm font-medium text-slate-700">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#0057FF]" /> Licensed &amp; Insured
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#0057FF]" /> Uniformed Crew
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#0057FF]" /> Commercial-Grade Trucks
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#0057FF]" /> No Hidden Fees
              </span>
            </div>

            <Link
              to="/get-quote"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0057FF] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#0041C4]"
            >
              Get a Free Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="about-fade relative lg:col-span-6">
            <div className="absolute -top-3 right-8 h-3 w-28 -skew-x-12 bg-[#0057FF]" />
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
              alt="Turbo Moving & More Residential & Commercial Service"
              className="w-full rounded-2xl object-cover shadow-xl"
            />
            <div className="absolute -bottom-3 left-8 h-3 w-28 -skew-x-12 bg-[#0057FF]" />
          </div>
        </div>
      </section>

      {/* 3. Trust Stats */}
      <section className="border-y border-slate-200 bg-slate-50 py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 text-center md:grid-cols-4">
          <div>
            <p className="text-3xl font-extrabold text-[#070E1D]">100%</p>
            <p className="mt-1 text-sm font-medium text-slate-500">Satisfaction Focus</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-[#070E1D]">6 Core</p>
            <p className="mt-1 text-sm font-medium text-slate-500">Specialized Services</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-[#070E1D]">On-Time</p>
            <p className="mt-1 text-sm font-medium text-slate-500">Arrival Windows</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-[#0057FF]">Free</p>
            <p className="mt-1 text-sm font-medium text-slate-500">Upfront Estimates</p>
          </div>
        </div>
      </section>

      {/* 4. Core Values */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-14 text-center">
            <span className="mb-2 inline-block text-xs font-bold tracking-widest text-[#0057FF] uppercase">
              Our Values
            </span>
            <h2 className="text-3xl font-extrabold text-[#070E1D] sm:text-4xl">
              What Sets Us Apart
            </h2>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            {VALUES.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="border-t-2 border-[#0057FF] pt-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#0057FF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-[#070E1D]">{v.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Our Fleet & Equipment */}
      <section className="bg-[#070E1D] py-20 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-10 px-6 md:flex-row">
          <div className="max-w-xl">
            <span className="mb-2 inline-block text-xs font-bold tracking-widest text-[#7DB0FF] uppercase">
              Equipped for Every Move
            </span>
            <h2 className="mb-4 text-3xl font-extrabold text-white">
              Commercial-Grade Trucks &amp; Protective Gear
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Every Turbo Moving &amp; More truck is stocked with heavy-duty moving blankets,
              appliance dollies, tie-down straps, shrink wrap, and floor runners so your home and
              furniture stay spotless.
            </p>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0F1A33] px-8 py-6">
            <Truck className="h-10 w-10 text-[#4D8BFF]" />
            <div>
              <p className="text-lg font-bold text-white">Ready to Roll</p>
              <p className="text-xs text-slate-400">Mon – Sat: 7:00 AM – 7:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Final CTA */}
      <section className="bg-[#0057FF] py-16 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 px-6 text-center md:flex-row md:text-left">
          <div>
            <h2 className="mb-2 text-3xl font-extrabold text-white">
              Ready to Move with a Team You Can Trust?
            </h2>
            <p className="max-w-xl text-sm text-white/90 sm:text-base">
              Request a free quote today or contact our team with any questions.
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
