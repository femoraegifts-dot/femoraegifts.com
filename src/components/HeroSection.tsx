'use client';

import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: '14', label: 'ID card models' },
  { value: '1–999', label: 'Order online' },
  { value: '1000+', label: 'Bulk quoted fast' },
];

function FloatingCards() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  const rotateY = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const moveX = useTransform(sx, [-0.5, 0.5], [-12, 12]);
  const moveY = useTransform(sy, [-0.5, 0.5], [-12, 12]);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative mx-auto h-[340px] w-full max-w-[520px] sm:h-[440px]"
      aria-hidden="true"
      style={{ perspective: 1200 }}
    >
      {/* glows */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-lime/20 blur-[90px]" />
      <div className="pointer-events-none absolute right-0 top-10 h-56 w-56 rounded-full bg-brand-orange/20 blur-[80px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-48 w-48 rounded-full bg-[#7f9448]/25 blur-[70px]" />

      <motion.div style={{ rotateX, rotateY, x: moveX, y: moveY, transformStyle: 'preserve-3d' }} className="relative h-full w-full">
        {/* back card - dark glass */}
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[6%] top-[14%] h-48 w-72 rounded-2xl border border-brand-lime/30 bg-gradient-to-br from-[#1a2112] to-[#2a3318] p-5 shadow-2xl shadow-black/40 backdrop-blur sm:h-52 sm:w-80"
          style={{ transform: 'rotate(-10deg) translateZ(-40px)' }}
        >
          <div className="flex items-start justify-between">
            <div className="h-9 w-12 rounded-md bg-gradient-to-br from-brand-lime/60 to-brand-lime/20" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-lime/70">Femorae</span>
          </div>
          <div className="mt-10 space-y-2">
            <div className="h-2 w-2/3 rounded bg-white/10" />
            <div className="h-2 w-1/2 rounded bg-white/10" />
          </div>
          <div className="mt-6 flex items-end justify-between">
            <div>
              <p className="text-[9px] uppercase tracking-wider text-white/30">Student ID</p>
              <p className="mt-1 text-sm font-medium text-white/80">Premium Card</p>
            </div>
            <div className="h-8 w-8 rounded-full border border-brand-lime/30" />
          </div>
          <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5" />
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-brand-lime/20 via-transparent to-transparent opacity-60" />
        </motion.div>

        {/* middle card - lime/orange gradient */}
        <motion.div
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          className="absolute right-[2%] top-[8%] h-48 w-72 rounded-2xl border border-white/10 bg-gradient-to-br from-brand-orange via-[#e86a2a] to-brand-lime p-5 shadow-2xl shadow-brand-orange/20 sm:h-52 sm:w-80"
          style={{ transform: 'rotate(8deg) translateZ(10px)' }}
        >
          <div className="flex items-start justify-between">
            <div className="h-9 w-12 rounded-md bg-white/25 backdrop-blur" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80">Femorae</span>
          </div>
          <div className="mt-10 space-y-2">
            <div className="h-2 w-2/3 rounded bg-white/30" />
            <div className="h-2 w-1/2 rounded bg-white/20" />
          </div>
          <div className="mt-6 flex items-end justify-between">
            <div>
              <p className="text-[9px] uppercase tracking-wider text-white/60">Staff ID</p>
              <p className="mt-1 text-sm font-medium text-white">Smart Access</p>
            </div>
            <div className="flex -space-x-2">
              <div className="h-7 w-7 rounded-full bg-white/25" />
              <div className="h-7 w-7 rounded-full bg-black/15" />
            </div>
          </div>
        </motion.div>

        {/* front card - frosted */}
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
          className="absolute left-[18%] top-[42%] h-48 w-72 rounded-2xl border border-white/20 bg-white/10 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:h-52 sm:w-80"
          style={{ transform: 'rotate(-3deg) translateZ(60px)' }}
        >
          <div className="flex items-start justify-between">
            <div className="h-9 w-12 rounded-md bg-gradient-to-br from-brand-orange/80 to-brand-orange/40" />
            <span className="rounded-full bg-brand-lime/90 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-brand-green">Verified</span>
          </div>
          <div className="mt-10 flex items-center gap-3">
            <div className="h-12 w-10 rounded-lg bg-white/20" />
            <div className="space-y-2">
              <div className="h-2 w-28 rounded bg-white/30" />
              <div className="h-2 w-20 rounded bg-white/20" />
              <div className="h-2 w-16 rounded bg-white/15" />
            </div>
          </div>
          <div className="mt-5 flex items-end justify-between">
            <div>
              <p className="text-[9px] uppercase tracking-wider text-white/50">School ID</p>
              <p className="mt-1 text-sm font-medium text-white">Student Name</p>
            </div>
            <span className="text-[10px] font-mono text-white/40">2026-27</span>
          </div>
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/10 via-transparent to-white/5" />
        </motion.div>
      </motion.div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0b1008] px-4 pb-16 pt-10 sm:pb-24 sm:pt-16">
      {/* grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(198,241,114,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(198,241,114,0.12) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 70% 70% at 50% 30%, black 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 30%, black 30%, transparent 100%)',
        }}
      />
      {/* ambient glows */}
      <div className="pointer-events-none absolute -left-20 top-10 h-80 w-80 rounded-full bg-brand-lime/10 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-brand-orange/15 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-brand-lime/10 blur-[100px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-6">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-brand-lime/25 bg-brand-lime/10 px-4 py-2 text-sm text-brand-lime"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-lime opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-lime" />
            </span>
            New: Online ID card ordering
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            ID cards built for
            <span className="block bg-gradient-to-r from-brand-lime via-[#d9f57a] to-brand-orange bg-clip-text text-transparent">
              every school wave.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/65"
          >
            Configure model, lanyard and notch, see live pricing, and place your order in minutes.
            Premium ID cards for schools and organisations — made to order.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              href="/id-cards"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-lime px-6 py-3.5 text-base font-semibold text-brand-green transition-all hover:bg-[#d4f58a] hover:shadow-[0_0_30px_rgba(198,241,114,0.25)]"
            >
              Configure in 2 minutes
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-base font-semibold text-white backdrop-blur transition-colors hover:border-white/40 hover:bg-white/10"
            >
              Compare models
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-6"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-white/45">{stat.label}</p>
              </div>
            ))}
            <div className="flex items-center gap-2 text-sm text-white/45">
              <Star className="h-4 w-4 fill-brand-lime text-brand-lime" aria-hidden="true" />
              <span>Made for schools</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
        >
          <FloatingCards />
        </motion.div>
      </div>
    </section>
  );
}
