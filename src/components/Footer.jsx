import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, ShieldCheck } from 'lucide-react';
import { SERVICES } from '../data/services';

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscribed(true);
    e.target.reset();
  };

  return (
    <footer className="bg-[#070E1D] text-slate-300">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-10">
        {/* Top Row: Brand + Newsletter */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-12 lg:flex-row lg:items-center">
          <div className="flex items-center gap-3.5">
            <img
              src="/assets/logo.jpg"
              alt="Turbo Moving & More Logo"
              className="h-12 w-12 rounded-xl border border-white/15 object-cover"
            />
            <div>
              <h4 className="text-lg font-extrabold text-white">Turbo Moving &amp; More</h4>
              <p className="text-xs font-semibold tracking-wider text-[#7DB0FF] uppercase">
                Moving at the Speed of Trust
              </p>
            </div>
          </div>

          <form onSubmit={handleSubscribe} className="w-full max-w-md">
            <p className="mb-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Get Moving Tips &amp; Seasonal Offers
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                required
                placeholder="Enter your email..."
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-[#0057FF] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#0057FF] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0041C4]"
              >
                Join <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            {subscribed && (
              <p className="mt-2 text-xs font-medium text-emerald-400">
                Thanks for subscribing!
              </p>
            )}
          </form>
        </div>

        {/* Middle Grid */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h5 className="mb-4 text-xs font-bold tracking-widest text-white uppercase">
              Company
            </h5>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/blog" className="transition hover:text-white">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="mb-4 text-xs font-bold tracking-widest text-white uppercase">
              Our Services
            </h5>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link to="/services" className="transition hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="mb-4 text-xs font-bold tracking-widest text-white uppercase">
              Hours &amp; Support
            </h5>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#4D8BFF]" />
                <span>Mon – Sat: 7:00 AM – 7:00 PM</span>
              </li>
              <li className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#4D8BFF]" />
                <span>Licensed &amp; Insured Crew</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0F1A33] p-6">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#7DB0FF] uppercase">
                Free Estimates
              </p>
              <p className="mt-1 text-base font-bold text-white">
                Planning a move or cleanout?
              </p>
            </div>
            <Link
              to="/get-quote"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0057FF] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#0041C4]"
            >
              Get Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <span>&copy; 2026 Turbo Moving &amp; More. All rights reserved.</span>
          <span>Moving at the Speed of Trust</span>
        </div>
      </div>
    </footer>
  );
}
