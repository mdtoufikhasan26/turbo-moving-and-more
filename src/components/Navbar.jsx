import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { SERVICES } from '../data/services';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isTransparent = !scrolled && !open;

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        isTransparent
          ? 'bg-transparent'
          : 'border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src="/assets/logo.jpg"
            alt="Turbo Moving & More Logo"
            className="h-12 w-12 rounded-xl border border-white/20 object-cover"
          />
          <div className="flex flex-col">
            <span
              className={`text-lg font-extrabold tracking-tight transition-colors ${
                isTransparent ? 'text-white' : 'text-[#070E1D]'
              }`}
            >
              Turbo Moving &amp; More
            </span>
            <span
              className={`text-[11px] font-semibold tracking-wider uppercase transition-colors ${
                isTransparent ? 'text-[#7DB0FF]' : 'text-[#0057FF]'
              }`}
            >
              Moving at the Speed of Trust
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) =>
            item.label === 'Services' ? (
              <div
                key={item.to}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `relative inline-flex items-center gap-1 text-sm font-semibold transition-colors ${
                      isActive
                        ? isTransparent
                          ? 'text-white'
                          : 'text-[#0057FF]'
                        : isTransparent
                          ? 'text-slate-200 hover:text-white'
                          : 'text-slate-600 hover:text-[#0057FF]'
                    }`
                  }
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5" />
                </NavLink>

                {servicesOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4">
                    <div className="grid w-[760px] grid-cols-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
                      {/* Left: 2-Column Services Grid */}
                      <div className="col-span-8 grid grid-cols-2 gap-2 p-5">
                        {SERVICES.map((s) => {
                          const Icon = s.icon;
                          return (
                            <Link
                              key={s.id}
                              to={`/services/${s.id}`}
                              onClick={() => setServicesOpen(false)}
                              className="group flex items-start gap-3 rounded-xl p-3 transition hover:bg-[#EEF4FF]"
                            >
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EEF4FF] text-[#0057FF] transition group-hover:bg-[#0057FF] group-hover:text-white">
                                <Icon className="h-4 w-4" />
                              </div>
                              <div>
                                <p className="text-sm font-bold text-[#070E1D] group-hover:text-[#0057FF]">
                                  {s.title}
                                </p>
                                <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">
                                  {s.shortDesc}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>

                      {/* Right: Featured Visual Panel */}
                      <div className="col-span-4 flex flex-col justify-between bg-[#070E1D] p-5 text-white">
                        <div>
                          <img
                            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80"
                            alt="Turbo Moving & More"
                            className="mb-4 h-28 w-full rounded-lg object-cover"
                          />
                          <p className="text-xs font-bold tracking-wider text-[#7DB0FF] uppercase">
                            Fast &amp; Insured
                          </p>
                          <p className="mt-1 text-sm font-bold text-white">
                            Need a custom moving quote today?
                          </p>
                        </div>
                        <Link
                          to="/get-quote"
                          onClick={() => setServicesOpen(false)}
                          className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0057FF] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#0041C4]"
                        >
                          Get Free Quote <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative text-sm font-semibold transition-colors ${
                    isActive
                      ? isTransparent
                        ? 'text-white after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-[#4D8BFF]'
                        : 'text-[#0057FF] after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-[#0057FF]'
                      : isTransparent
                        ? 'text-slate-200 hover:text-white'
                        : 'text-slate-600 hover:text-[#0057FF]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="hidden md:block">
          <Link
            to="/get-quote"
            className="inline-flex items-center justify-center rounded-lg bg-[#0057FF] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#0057FF]/25 transition hover:-translate-y-0.5 hover:bg-[#0041C4]"
          >
            Get Quote
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className={`rounded-lg p-2 md:hidden ${
            isTransparent ? 'text-white hover:bg-white/10' : 'text-[#070E1D] hover:bg-slate-100'
          }`}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-6 py-5 shadow-lg md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) =>
              item.label === 'Services' ? (
                <div key={item.to}>
                  <div className="flex items-center justify-between">
                    <NavLink
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `text-base font-semibold ${isActive ? 'text-[#0057FF]' : 'text-slate-700'}`
                      }
                    >
                      {item.label}
                    </NavLink>
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      aria-label="Toggle Services Submenu"
                      className="rounded-lg p-1 text-slate-600 hover:bg-slate-100"
                    >
                      <ChevronDown
                        className={`h-5 w-5 transition-transform ${
                          mobileServicesOpen ? 'rotate-180 text-[#0057FF]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {mobileServicesOpen && (
                    <div className="mt-2.5 ml-3 flex flex-col gap-2 border-l-2 border-[#0057FF]/30 pl-3">
                      {SERVICES.map((s) => {
                        const Icon = s.icon;
                        return (
                          <Link
                            key={s.id}
                            to={`/services/${s.id}`}
                            onClick={() => {
                              setOpen(false);
                              setMobileServicesOpen(false);
                            }}
                            className="flex items-center gap-2.5 py-1 text-sm font-medium text-slate-600 hover:text-[#0057FF]"
                          >
                            <Icon className="h-4 w-4 shrink-0 text-[#0057FF]" />
                            <span>{s.title}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `text-base font-semibold ${isActive ? 'text-[#0057FF]' : 'text-slate-700'}`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
            <Link
              to="/get-quote"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#0057FF] px-5 py-3 text-sm font-semibold text-white"
            >
              Get Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
