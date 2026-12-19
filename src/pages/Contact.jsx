import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Mail, MapPin, MessageSquare, ShieldCheck } from 'lucide-react';

const TOPICS = [
  'General Inquiry',
  'Residential / Commercial Move',
  'Furniture Delivery',
  'Free Eviction Pick Up',
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0]);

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
            We Are Here to Help
          </span>
          <h1 className="mb-4 text-4xl font-extrabold sm:text-5xl">Contact Us</h1>
          <p className="text-base text-slate-300 sm:text-lg">
            Have a question about scheduling, packing, or a free eviction pick up? Reach out and
            our team will respond promptly.
          </p>
        </div>
      </section>

      {/* Main Split Contact Section */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl lg:grid-cols-12">
            {/* Left Dark Info Panel */}
            <div className="relative flex flex-col justify-between overflow-hidden bg-[#070E1D] p-10 text-white lg:col-span-5">
              <div className="pointer-events-none absolute -right-10 -bottom-10 h-48 w-48 -skew-x-12 bg-[#0057FF]/25" />

              <div>
                <span className="mb-2 inline-block text-xs font-bold tracking-widest text-[#7DB0FF] uppercase">
                  Direct Support
                </span>
                <h2 className="mb-4 text-2xl font-extrabold text-white sm:text-3xl">
                  Let&apos;s Talk About Your Move
                </h2>
                <p className="mb-8 text-sm leading-relaxed text-slate-300">
                  Whether it&apos;s a single-item delivery or a full home or office relocation, we
                  are ready to help.
                </p>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0057FF]/20 text-[#4D8BFF]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-bold text-white">Business Hours</p>
                      <p className="text-slate-400">Mon – Sat: 7:00 AM – 7:00 PM</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0057FF]/20 text-[#4D8BFF]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-bold text-white">Service Coverage</p>
                      <p className="text-slate-400">Local &amp; Regional Moves &amp; Cleanouts</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0057FF]/20 text-[#4D8BFF]">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-bold text-white">Licensed &amp; Insured</p>
                      <p className="text-slate-400">Upfront pricing with zero hidden fees</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-10 border-t border-white/10 pt-6">
                <p className="mb-2 text-xs text-slate-400">Need a full moving estimate?</p>
                <Link
                  to="/get-quote"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#7DB0FF] hover:text-white"
                >
                  Go to Get Quote <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Form Panel */}
            <div className="p-8 sm:p-12 lg:col-span-7">
              <div className="mb-6 flex items-center gap-2.5">
                <MessageSquare className="h-5 w-5 text-[#0057FF]" />
                <h3 className="text-xl font-bold text-[#070E1D]">Send Us a Message</h3>
              </div>

              {/* Topic Selector Pills */}
              <div className="mb-6">
                <p className="mb-2.5 text-xs font-bold tracking-wider text-slate-400 uppercase">
                  Select Topic
                </p>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setSelectedTopic(topic)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                        selectedTopic === topic
                          ? 'bg-[#0057FF] text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-600 uppercase">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Smith"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#0057FF] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-600 uppercase">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="(555) 123-4567"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#0057FF] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-600 uppercase">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute top-3.5 left-3.5 h-4 w-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pr-4 pl-10 text-sm focus:border-[#0057FF] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-600 uppercase">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder={`Tell us about your ${selectedTopic.toLowerCase()}...`}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#0057FF] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0057FF] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0057FF]/25 transition hover:bg-[#0041C4]"
                >
                  Send Message <ArrowRight className="h-4 w-4" />
                </button>

                {submitted && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
                    Message sent! Thank you for contacting Turbo Moving &amp; More.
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
