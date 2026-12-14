import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Handshake, ShieldCheck, TrendingUp } from 'lucide-react';

const companyStats = [
  { target: 1250, suffix: '+', label: 'Homes Sold & Leased' },
  { prefix: '$', target: 2.4, decimals: 1, suffix: 'B', label: 'Property Volume' },
  { target: 98, suffix: '%', label: 'Happy Residents' },
  { target: 18, suffix: ' Years', label: 'In Local Neighborhoods' }
];

const pillars = [
  {
    icon: ShieldCheck,
    title: 'Honest Guidance',
    description: 'Verified valuations, history, and lease terms without pressure.'
  },
  {
    icon: Award,
    title: 'Thoughtful Homes',
    description: 'Natural light, practical layouts, and lasting architectural quality.'
  },
  {
    icon: TrendingUp,
    title: 'Local Market Insight',
    description: 'Block-by-block pricing clarity to help you act with confidence.'
  },
  {
    icon: Handshake,
    title: 'Walkthrough to Keys',
    description: 'Dedicated support from first tour through inspections and move-in.'
  }
];

function AnimatedStat({ prefix = '', target, decimals = 0, suffix = '', active }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    let frameId;
    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [active, target]);

  const formatted = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toLocaleString();
  return (
    <>
      {prefix}
      {formatted}
      {suffix}
    </>
  );
}

function About() {
  const statsRef = useRef(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const node = statsRef.current;
    if (!node || !('IntersectionObserver' in window)) {
      setStatsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Visual Intro Split */}
      <section className="py-14 md:py-20 bg-white reveal-section">
        <div className="max-w-[1220px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[4fr_6fr] gap-12 items-center">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-brand-700 mb-3">
                About Horizon Estates
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-brand-900 leading-[1.15] mb-4">
                Helping People Find Homes That Actually{' '}
                <span className="italic font-medium text-brand-700">Feel Like Theirs</span>
              </h1>
              <p className="text-paper-600 mb-7 leading-relaxed text-base sm:text-lg max-w-xl">
                Since 2008, we&apos;ve helped buyers and renters across six cities find sunlit,
                livable spaces—with honest advice and zero rushed sales talk.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/properties"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-900 text-white text-sm font-semibold hover:bg-brand-800 transition-all"
                >
                  Explore Projects
                  <ArrowRight size={15} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-paper-300 text-brand-900 text-sm font-semibold hover:border-brand-900 transition-all"
                >
                  Speak With Us
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-[1.1fr_0.9fr] gap-3.5 h-[320px] sm:h-[420px]">
              <div className="rounded-2xl overflow-hidden h-full shadow-sm">
                <img
                  src="/images/interior-living.jpg"
                  alt="Bright living room"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-rows-2 gap-3.5 h-full">
                <img
                  src="/images/parkside-penthouse.jpg"
                  alt="Urban residential building"
                  className="w-full h-full object-cover rounded-2xl shadow-sm"
                />
                <img
                  src="/images/suburban-house.jpg"
                  alt="Family home exterior"
                  className="w-full h-full object-cover rounded-2xl shadow-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Statistics Band */}
      <section ref={statsRef} className="bg-paper-100 border-y border-paper-200 py-14 reveal-section">
        <div className="max-w-[1220px] mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center lg:divide-x lg:divide-paper-300">
            {companyStats.map((stat) => (
              <div key={stat.label} className="px-4">
                <strong className="block font-serif text-3xl sm:text-4xl font-semibold text-brand-700 mb-1.5">
                  <AnimatedStat
                    prefix={stat.prefix}
                    target={stat.target}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                    active={statsVisible}
                  />
                </strong>
                <span className="text-sm font-medium text-paper-600">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision with Visual Photography */}
      <section className="py-16 md:py-22 bg-paper-50 reveal-section">
        <div className="max-w-[1220px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-brand-700 mb-2">
              Purpose
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-brand-900">
              Our Mission &amp; Vision
            </h2>
          </div>

          <div className="flex flex-col gap-10">
            {/* Mission — 60% Big Picture / 40% Big Font */}
            <div className="group grid grid-cols-1 lg:grid-cols-[6fr_4fr] items-stretch bg-white border border-paper-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="h-[300px] sm:h-[360px] lg:h-[420px] overflow-hidden">
                <img
                  src="/images/villa-exterior.jpg"
                  alt="Our mission — effortless living"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8 sm:p-11 flex flex-col justify-center">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-brand-700 mb-3">
                  01 &bull; Mission
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-brand-900 leading-tight mb-4">
                  Our <span className="italic font-medium text-brand-700">Mission</span>
                </h3>
                <p className="text-paper-600 text-lg sm:text-xl leading-relaxed">
                  Make buying and renting straightforward through verified homes, clear pricing,
                  and attentive personal guidance.
                </p>
              </div>
            </div>

            {/* Vision — 40% Big Font / 60% Big Picture */}
            <div className="group grid grid-cols-1 lg:grid-cols-[4fr_6fr] items-stretch bg-white border border-paper-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="order-2 lg:order-1 p-8 sm:p-11 flex flex-col justify-center">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-brand-700 mb-3">
                  02 &bull; Vision
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-brand-900 leading-tight mb-4">
                  Our <span className="italic font-medium text-brand-700">Vision</span>
                </h3>
                <p className="text-paper-600 text-lg sm:text-xl leading-relaxed">
                  Be the real estate team people recommend to close friends—known for taste,
                  transparency, and care after move-in.
                </p>
              </div>
              <div className="order-1 lg:order-2 h-[300px] sm:h-[360px] lg:h-[420px] overflow-hidden">
                <img
                  src="/images/penthouse-terrace.jpg"
                  alt="Our vision — lasting spaces"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why People Work With Us — Frosted Glass Gradient Cards */}
      <section className="relative overflow-hidden py-16 md:py-22 bg-gradient-to-br from-paper-100 via-brand-50 to-paper-200/70 reveal-section">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-20 w-80 h-80 rounded-full bg-brand-700/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-16 w-96 h-96 rounded-full bg-brand-900/10 blur-3xl"
        />

        <div className="relative z-[1] max-w-[1220px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-brand-700 mb-2">
              Standards
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-brand-900">
              Why People Work <span className="italic font-medium text-brand-700">With Us</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group relative overflow-hidden rounded-2xl p-6.5 backdrop-blur-xl bg-gradient-to-br from-white/85 via-white/65 to-brand-100/50 border border-white/85 shadow-[0_10px_30px_rgba(27,26,23,0.07)] hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(27,26,23,0.12)] hover:border-brand-700/40 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-700/15 via-white/90 to-brand-100/70 border border-white text-brand-700 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>
                    <span className="font-serif text-lg font-semibold text-brand-700/45">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-brand-900 mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-paper-600 leading-relaxed">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
