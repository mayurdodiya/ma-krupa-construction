import { useEffect, useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useMotionPreference } from '@/hooks/useMotionPreference';
import { site } from '@/lib/site';
import { WordReveal } from '@/components/common/Reveal';
import { Counter } from '@/components/common/Counter';

/**
 * Landing splash: a full-bleed, looping, muted showreel video behind the
 * headline (autoplays inline, no click needed). The poster image shows while
 * the file loads, and is all that is shown to visitors who prefer reduced motion.
 */
function HeroVideo() {
  const reduce = useMotionPreference();
  const { video, poster } = site.hero ?? {};
  const videoRef = useRef(null);
  const wrapRef = useRef(null);
  const onScreen = useInView(wrapRef, { amount: 0.05 });

  // Don't decode video frames while the hero is scrolled out of view.
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (onScreen) el.play().catch(() => {});
    else el.pause();
  }, [onScreen]);

  return (
    <div ref={wrapRef} className="absolute inset-0 overflow-hidden bg-ink-950">
      {reduce || !video ? (
        <img src={poster} alt="" className="h-full w-full object-cover" fetchpriority="high" />
      ) : (
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src={video}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      )}

      {/* Grade: light overlays keep the footage vivid while text stays readable */}
      <div className="absolute inset-0 bg-ink-950/15" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950/60 via-ink-950/20 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-ink-950/20" />
      <div className="absolute inset-0 bg-vignette opacity-50" />
    </div>
  );
}

/** Slow drifting light motes — barely visible, but they keep the plate alive. */
function LightDust() {
  const reduce = useMotionPreference();
  if (reduce) return null;

  const motes = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    left: (i * 37) % 100,
    top: (i * 53) % 100,
    delay: (i % 7) * 1.3,
    dur: 9 + (i % 5) * 2.5,
    size: i % 3 === 0 ? 4 : 3,
  }));

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {motes.map((m) => (
        <motion.span
          key={m.id}
          className="absolute rounded-full bg-sky-200/70"
          style={{ left: `${m.left}%`, top: `${m.top}%`, width: m.size, height: m.size }}
          animate={{ y: [0, -50, 0], opacity: [0, 0.9, 0] }}
          transition={{ duration: m.dur, delay: m.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

export function Hero() {
  const reduce = useMotionPreference();
  const ref = useRef(null);

  // Content drifts up and fades as the hero leaves — the section behind it
  // appears to slide over the plate rather than merely scroll past.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const stats = site.stats ?? [];

  return (
    <section ref={ref} className="relative min-h-[100svh] w-full overflow-hidden">
      <HeroVideo />
      <LightDust />

      <motion.div
        className="container-x relative flex min-h-[100svh] flex-col justify-center pb-32 pt-32 sm:pb-36"
        style={reduce ? undefined : { y, opacity }}
      >
        {/* Subtle glow behind text for better readability */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-[400px] w-[600px] rounded-full pointer-events-none bg-[radial-gradient(closest-side,rgba(18,59,102,0.4),transparent)]" />
        
        <div className="max-w-4xl relative z-10">
          <motion.p
            className="eyebrow !text-sky-300"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            style={{ textShadow: '0 0 15px rgba(40, 120, 185,0.5)' }}
          >
            <span className="h-px w-10 bg-sky-300" />
            Welcome to {site.shortName}
          </motion.p>

          <h1 className="mt-6 h-hero !text-white" style={{ textShadow: '0 2px 10px rgba(18, 59, 102,0.3)' }}>
            <WordReveal text="A New Era of" delay={0.3} />
            <br />
            <span className="italic text-sky-300" style={{ textShadow: '0 2px 15px rgba(40, 120, 185,0.4)' }}>
              <WordReveal text="Building Trust" delay={0.55} />
            </span>
          </h1>

          {/* Intro paragraph, CTA buttons and segment quick-links hidden for now. */}
        </div>

        {/* Stat rail */}
        <motion.dl
          className="mt-14 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-6 border-t border-white/20 pt-8 sm:grid-cols-4"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.45 }}
        >
          {stats.map((s) => (
            <div key={s.label} className="group">
              <dt className="font-display text-3xl text-sky-300 sm:text-4xl transition-transform duration-300 group-hover:scale-105">
                <Counter value={s.value} suffix={s.suffix} />
              </dt>
              <dd className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70">
                {s.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        className="absolute inset-x-0 bottom-7 z-10 flex flex-col items-center gap-2"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.8 }}
      >
        <span className="relative grid h-9 w-[22px] place-items-start justify-center rounded-full border border-white/40 pt-1.5 bg-white/10">
          <span className="h-1.5 w-1.5 animate-scroll-dot rounded-full bg-sky-300" />
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/65">Scroll</span>
      </motion.div>
    </section>
  );
}
