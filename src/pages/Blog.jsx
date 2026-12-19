import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Clock } from 'lucide-react';

const CATEGORIES = ['All', 'Packing Tips', 'Residential Moving', 'Commercial & Property'];

const POSTS = [
  {
    category: 'Packing Tips',
    readTime: '5 min read',
    title: 'How to Pack Fragile Items Like a Pro',
    image:
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=900&q=80',
    excerpt:
      'Learn the best wrapping, cushioning, and box-labeling techniques to keep glassware, electronics, and artwork safe in transit.',
    cta: 'Book Packing Help',
    to: '/get-quote',
  },
  {
    category: 'Residential Moving',
    readTime: '4 min read',
    title: 'Your Ultimate 2-Week Moving Checklist',
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80',
    excerpt:
      'A simple step-by-step timeline for utilities, decluttering, and preparing your home before moving day arrives.',
    cta: 'Plan Your Move',
    to: '/get-quote',
  },
  {
    category: 'Commercial & Property',
    readTime: '4 min read',
    title: 'Preparing an Office or Rental for Turnaround',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
    excerpt:
      'How fast cleanouts, furniture delivery, and eviction pick ups help property managers and businesses save days of downtime.',
    cta: 'View Services',
    to: '/services',
  },
];

export default function Blog() {
  const ref = useRef(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts =
    activeCategory === 'All'
      ? POSTS
      : POSTS.filter((post) => post.category === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.blog-fade', {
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
      {/* Header */}
      <section className="bg-gradient-to-br from-[#070E1D] to-[#0F1F42] pt-36 pb-20 text-center text-white">
        <div className="mx-auto max-w-3xl px-6">
          <span className="blog-fade mb-3 inline-block text-xs font-bold tracking-widest text-[#7DB0FF] uppercase">
            Moving Guides &amp; Tips
          </span>
          <h1 className="blog-fade mb-4 text-4xl font-extrabold sm:text-5xl">
            Turbo Moving &amp; More Blog
          </h1>
          <p className="blog-fade text-base text-slate-300 sm:text-lg">
            Practical checklists, packing advice, and property turnaround tips for a smoother move.
          </p>
        </div>
      </section>

      {/* Featured Article */}
      <section className="border-b border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl lg:col-span-6">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
              alt="Featured Moving Guide"
              className="h-72 w-full object-cover shadow-lg sm:h-80"
            />
          </div>
          <div className="lg:col-span-6">
            <span className="mb-3 inline-block rounded-full bg-[#EEF4FF] px-3.5 py-1 text-xs font-bold text-[#0057FF] uppercase">
              Featured Guide
            </span>
            <h2 className="mb-3 text-2xl font-extrabold text-[#070E1D] sm:text-3xl">
              Moving at the Speed of Trust: How to Prepare for a Zero-Stress Moving Day
            </h2>
            <p className="mb-6 text-sm leading-relaxed text-slate-600">
              From color-coded room labels to protecting floors and doorways, learn how our crew
              keeps residential and commercial moves fast, organized, and damage-free.
            </p>
            <Link
              to="/get-quote"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0057FF] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0041C4]"
            >
              Get a Free Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Filter & Articles Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-extrabold text-[#070E1D]">All Articles</h2>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    activeCategory === cat
                      ? 'bg-[#0057FF] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            {filteredPosts.map((post) => (
              <article key={post.title} className="group flex flex-col justify-between">
                <div>
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-52 w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-5 flex items-center gap-3 text-xs font-bold text-[#0057FF] uppercase">
                    <span>{post.category}</span>
                    <span className="text-slate-300">&bull;</span>
                    <span className="inline-flex items-center gap-1 text-slate-400">
                      <Clock className="h-3.5 w-3.5" /> {post.readTime}
                    </span>
                  </div>
                  <h3 className="mt-2 mb-2 text-xl font-bold text-[#070E1D] group-hover:text-[#0057FF]">
                    {post.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                </div>

                <Link
                  to={post.to}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0057FF] hover:underline"
                >
                  {post.cta} <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
