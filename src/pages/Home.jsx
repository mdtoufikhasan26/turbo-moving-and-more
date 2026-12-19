import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Check, ChevronDown, ChevronLeft, ChevronRight, MapPin, PhoneCall, Quote, ShieldCheck, Star } from 'lucide-react';
import { SERVICES } from '../data/services';

const FEATURED_MOVES = [
  {
    title: 'Residential Home Relocations',
    location: 'Local & Regional',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Commercial & Office Moves',
    location: 'Zero-Downtime',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Full Packing & Crating',
    location: 'White-Glove Care',
    image:
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Furniture Delivery & Setup',
    location: 'Same-Week',
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Cleanouts & Free Eviction Pick Up',
    location: 'Fast Dispatch',
    image:
      'https://images.unsplash.com/photo-1730154838368-c37b1fdebcf6?auto=format&fit=crop&w=900&q=80',
  },
];

const TESTIMONIALS = [
  {
    name: 'Marcus T.',
    role: 'Residential Move',
    quote:
      'Turbo Moving & More made our 3-bedroom move effortless. The crew was fast, polite, and not a single item was scratched.',
  },
  {
    name: 'Elena R.',
    role: 'Property Manager',
    quote:
      'Their Free Eviction Pick Up and cleanout service is a lifesaver. Always on schedule and leaves the curb spotless.',
  },
  {
    name: 'David K.',
    role: 'Commercial Relocation',
    quote:
      'We relocated our entire office over the weekend with zero downtime on Monday morning. Truly moving at the speed of trust.',
  },
];

const FAQS = [
  {
    q: 'How far in advance should I book my move?',
    a: 'We recommend booking 1–2 weeks ahead for weekends, though we also offer same-week availability for urgent moves, deliveries, and cleanouts.',
  },
  {
    q: 'Are there any hidden fees or surprise charges?',
    a: 'Never. We provide clear, upfront estimates based on your inventory, distance, and service needs so you know the exact cost before moving day.',
  },
  {
    q: 'Do you bring your own packing supplies and equipment?',
    a: 'Yes. Every truck arrives stocked with heavy-duty moving blankets, dollies, straps, and shrink wrap. Full packing boxes and materials are available with our Packing Services.',
  },
  {
    q: 'How does your Free Eviction Pick Up service work?',
    a: 'Landlords and property managers can schedule a fast curbside set-out pick up at zero cost for qualifying eviction items.',
  },
];

const ARTICLES = [
  {
    num: '1.',
    date: 'Moving Guide',
    title: 'How to Pack Fragile Items Like a Pro',
    featured: false,
  },
  {
    num: '2.',
    date: 'Checklist',
    title: 'Your Ultimate 2-Week Moving Checklist',
    featured: true,
  },
  {
    num: '3.',
    date: 'Property & Office',
    title: 'Preparing an Office or Rental for Turnaround',
    featured: false,
  },
];

export default function Home() {
  const rootRef = useRef(null);
  const [heroSubmitted, setHeroSubmitted] = useState(false);
  const [activeMove, setActiveMove] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  const prevTestimonial = () =>
    setActiveTestimonial((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  const nextTestimonial = () =>
    setActiveTestimonial((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));

  const handleHeroQuote = (e) => {
    e.preventDefault();
    setHeroSubmitted(true);
    e.target.reset();
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-animate', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="bg-white text-slate-900">
      {/* 1. Hero Section (100vh Centered Text + Full-Bleed BG Image + 1-Row Quote Form) */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-[#070E1D] pt-28 pb-20 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1730154838368-c37b1fdebcf6?auto=format&fit=crop&w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070E1D]/70 via-[#070E1D]/65 to-[#070E1D]/85" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <div className="hero-animate mb-5 inline-flex items-center gap-2 border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#7DB0FF] uppercase backdrop-blur-sm">
            <ShieldCheck className="h-4 w-4 text-[#0057FF]" />
            Moving at the Speed of Trust
          </div>

          <h1 className="hero-animate mx-auto mb-5 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Reliable Moving <span className="text-[#4D8BFF]">&amp; Hauling Solutions</span>
          </h1>

          <p className="hero-animate mx-auto mb-10 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Residential &amp; commercial moving, full packing, furniture delivery, cleanouts, and
            free eviction pick up—handled with speed and care.
          </p>

          {/* 1-Row Get Quote Form */}
          <form
            onSubmit={handleHeroQuote}
            className="hero-animate mx-auto max-w-4xl rounded-xl bg-white p-2 shadow-2xl"
          >
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              <input
                type="text"
                required
                placeholder="Pick-Up Zip / City"
                className="w-full rounded-lg bg-slate-100 px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-500 focus:bg-white focus:ring-2 focus:ring-[#0057FF]/30 focus:outline-none"
              />
              <input
                type="text"
                required
                placeholder="Drop-Off Zip / City"
                className="w-full rounded-lg bg-slate-100 px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-500 focus:bg-white focus:ring-2 focus:ring-[#0057FF]/30 focus:outline-none"
              />
              <select
                required
                className="w-full rounded-lg bg-slate-100 px-3.5 py-3 text-sm text-slate-700 focus:bg-white focus:ring-2 focus:ring-[#0057FF]/30 focus:outline-none"
              >
                <option value="">Service...</option>
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0057FF] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0041C4]"
              >
                Get Quote <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            {heroSubmitted && (
              <p className="mt-2 text-center text-xs font-semibold text-emerald-700">
                Quote request received! Our team will contact you shortly.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* 2. About / Intro Section (Centered Header + Slanted Accent Photo) */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-16 text-center">
            <div className="mx-auto mb-4 flex h-8 w-8 -skew-x-12 items-center justify-center bg-[#0057FF] text-xs font-extrabold text-white">
              T
            </div>
            <p className="text-xs font-bold tracking-widest text-slate-400 uppercase">
              Welcome to Turbo Moving &amp; More
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#070E1D] sm:text-4xl">
              Right People to Deliver Unique <br className="hidden sm:block" /> Moving Solutions
            </h2>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h3 className="mb-3 text-xl font-bold text-[#070E1D]">Our Goal is to Be Better</h3>
              <p className="mb-6 text-sm leading-relaxed text-slate-600">
                We take the stress out of moving, delivery, and property cleanouts. Our trained
                professionals use commercial-grade trucks, heavy-duty blankets, and proven loading
                techniques to protect your property from start to finish.
              </p>

              <h4 className="mb-3 text-sm font-bold tracking-wider text-[#070E1D] uppercase">
                Our Promise
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-600">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#0057FF]" />
                  Upfront, transparent pricing with zero hidden fees
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#0057FF]" />
                  On-time arrival windows &amp; same-week availability
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#0057FF]" />
                  Licensed, insured, and equipped for any size job
                </li>
              </ul>
            </div>

            <div className="relative lg:col-span-6">
              <div className="absolute -top-3 right-8 h-3 w-28 -skew-x-12 bg-[#0057FF]" />
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                alt="Turbo Moving & More Team"
                className="w-full rounded-xl object-cover shadow-lg"
              />
              <div className="absolute -bottom-3 left-8 h-3 w-28 -skew-x-12 bg-[#0057FF]" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Dark "What We Handle" Horizontal Pill Tabs + Featured Showcase */}
      <section className="bg-[#070E1D] py-24 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-xs font-bold tracking-widest text-[#7DB0FF] uppercase">
                Core Capabilities
              </p>
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">What We Handle</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {FEATURED_MOVES.map((item, idx) => {
                const isActive = idx === activeMove;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActiveMove(idx)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      isActive
                        ? 'bg-[#0057FF] text-white'
                        : 'border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    0{idx + 1}. {item.location}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0F1A33]">
            <img
              src={FEATURED_MOVES[activeMove].image}
              alt={FEATURED_MOVES[activeMove].title}
              className="h-80 w-full object-cover opacity-80 sm:h-96"
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#070E1D] via-[#070E1D]/40 to-transparent p-8 sm:p-10">
              <span className="mb-2 inline-block w-fit rounded bg-[#0057FF] px-3 py-1 text-xs font-bold tracking-wider text-white uppercase">
                {FEATURED_MOVES[activeMove].location}
              </span>
              <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
                {FEATURED_MOVES[activeMove].title}
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Exclusive Services (Clean Open Grid with Slanted Icon Badges) */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-16 text-center">
            <div className="mx-auto mb-4 flex h-8 w-8 -skew-x-12 items-center justify-center bg-[#0057FF] text-xs font-extrabold text-white">
              S
            </div>
            <p className="text-xs font-bold tracking-widest text-slate-400 uppercase">
              What We Offer
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#070E1D] sm:text-4xl">
              Exclusive Services
            </h2>
          </div>

          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.id} className="border-b border-slate-200 pb-6">
                  <h3 className="mb-2 text-lg font-bold text-[#070E1D]">{service.title}</h3>
                  <p className="mb-5 text-sm leading-relaxed text-slate-500">
                    {service.shortDesc}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-14 -skew-x-12 items-center justify-center bg-slate-100 text-[#0057FF]">
                      <Icon className="h-5 w-5 skew-x-12" />
                    </div>
                    <Link
                      to={`/services/${service.id}`}
                      className="text-xs font-bold text-[#0057FF] hover:underline"
                    >
                      Learn More &rarr;
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#070E1D] hover:text-[#0057FF]"
            >
              View All Services
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0057FF] text-white">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. How It Works (Clean 3-Step Horizontal Process) */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-xs font-bold tracking-widest text-[#0057FF] uppercase">
                Simple Process
              </p>
              <h2 className="text-3xl font-extrabold text-[#070E1D] sm:text-4xl">
                How Your Move Works
              </h2>
            </div>
            <Link
              to="/get-quote"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0057FF] hover:underline"
            >
              Start Your Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            <div className="border-t-2 border-[#0057FF] pt-6">
              <span className="inline-flex h-8 w-10 -skew-x-12 items-center justify-center bg-[#0057FF] text-xs font-extrabold text-white">
                <span className="skew-x-12">01</span>
              </span>
              <h3 className="mt-4 mb-2 text-xl font-bold text-[#070E1D]">Request a Free Quote</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Share your pick-up, drop-off, and service needs in under 2 minutes for a clear,
                upfront estimate.
              </p>
            </div>

            <div className="border-t-2 border-[#0057FF] pt-6">
              <span className="inline-flex h-8 w-10 -skew-x-12 items-center justify-center bg-[#0057FF] text-xs font-extrabold text-white">
                <span className="skew-x-12">02</span>
              </span>
              <h3 className="mt-4 mb-2 text-xl font-bold text-[#070E1D]">We Pack, Pad &amp; Load</h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Our uniformed crew arrives on time with heavy-duty blankets, dollies, and floor
                protection.
              </p>
            </div>

            <div className="border-t-2 border-[#0057FF] pt-6">
              <span className="inline-flex h-8 w-10 -skew-x-12 items-center justify-center bg-[#0057FF] text-xs font-extrabold text-white">
                <span className="skew-x-12">03</span>
              </span>
              <h3 className="mt-4 mb-2 text-xl font-bold text-[#070E1D]">
                Safe Delivery &amp; Placement
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Your belongings are transported securely and placed in the exact room you want.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Client Testimonials Carousel */}
      <section className="bg-[#070E1D] py-24 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="mb-2 text-xs font-bold tracking-widest text-[#7DB0FF] uppercase">
            Client Reviews
          </p>
          <h2 className="mb-12 text-3xl font-extrabold text-white sm:text-4xl">
            Trusted by Homeowners &amp; Businesses
          </h2>

          <div className="relative rounded-2xl border border-white/10 bg-[#0F1A33] px-8 py-12 sm:px-14">
            <Quote className="mx-auto mb-6 h-10 w-10 text-[#0057FF]/60" />

            <div className="mb-5 flex justify-center gap-1 text-[#4D8BFF]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>

            <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed font-medium text-slate-200 sm:text-xl">
              "{TESTIMONIALS[activeTestimonial].quote}"
            </p>

            <div>
              <p className="text-base font-bold text-white">
                {TESTIMONIALS[activeTestimonial].name}
              </p>
              <p className="text-xs text-[#7DB0FF]">{TESTIMONIALS[activeTestimonial].role}</p>
            </div>

            {/* Carousel Controls */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={prevTestimonial}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#0057FF] hover:bg-[#0057FF]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex gap-2">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => setActiveTestimonial(idx)}
                    aria-label={`Go to testimonial ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === activeTestimonial ? 'w-8 bg-[#0057FF]' : 'w-2.5 bg-white/25'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextTestimonial}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#0057FF] hover:bg-[#0057FF]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="mb-10 text-center">
            <p className="mb-2 text-xs font-bold tracking-widest text-[#0057FF] uppercase">FAQ</p>
            <h2 className="text-3xl font-extrabold text-[#070E1D] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between py-5 text-left text-sm font-bold text-[#070E1D] sm:text-base"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#0057FF] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm leading-relaxed text-slate-600">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Recent Articles (Numbered 1, 2, 3 with Featured Blue Highlight) */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-14 text-center">
            <div className="mx-auto mb-4 flex h-8 w-8 -skew-x-12 items-center justify-center bg-[#0057FF] text-xs font-extrabold text-white">
              B
            </div>
            <p className="text-xs font-bold tracking-widest text-slate-400 uppercase">
              Blog &amp; News
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#070E1D] sm:text-4xl">
              Recent Articles
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {ARTICLES.map((art) => (
              <Link
                key={art.title}
                to="/blog"
                className={`block rounded-xl p-8 transition hover:-translate-y-1 ${
                  art.featured
                    ? 'bg-[#0057FF] text-white shadow-lg shadow-[#0057FF]/25'
                    : 'bg-slate-50 text-[#070E1D] hover:bg-slate-100'
                }`}
              >
                <span
                  className={`mb-4 block text-2xl font-extrabold ${
                    art.featured ? 'text-white' : 'text-[#0057FF]'
                  }`}
                >
                  {art.num}
                </span>
                <p
                  className={`mb-2 text-xs font-semibold uppercase ${
                    art.featured ? 'text-white/80' : 'text-slate-400'
                  }`}
                >
                  {art.date}
                </p>
                <h3 className="text-lg font-bold">{art.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Eye-Catching Final CTA & Contact Band */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0057FF] to-[#0039A6] py-20 text-white">
        <div className="pointer-events-none absolute top-0 right-12 h-full w-40 -skew-x-12 bg-white/10 hidden lg:block" />
        <div className="pointer-events-none absolute top-0 right-60 h-full w-16 -skew-x-12 bg-white/5 hidden lg:block" />

        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 px-6 text-center md:flex-row md:text-left">
          <div>
            <span className="mb-2 inline-block text-xs font-bold tracking-widest text-white/80 uppercase">
              Get in Touch &bull; Mon – Sat: 7:00 AM – 7:00 PM
            </span>
            <h2 className="mb-2 text-3xl font-extrabold text-white sm:text-4xl">
              Ready to Move at the Speed of Trust?
            </h2>
            <p className="max-w-xl text-sm text-white/90 sm:text-base">
              Request a fast, free quote today or reach out to our team for residential, commercial,
              packing, delivery, or cleanout services.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3.5">
            <Link
              to="/get-quote"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#0057FF] shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-50"
            >
              Get Free Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <PhoneCall className="h-4 w-4" /> Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
