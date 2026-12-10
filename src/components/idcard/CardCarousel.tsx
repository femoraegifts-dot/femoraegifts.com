'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { IdCardVisual } from '@/components/idcard/IdCardVisual';
import type { IdCardModel } from '@/config/idcard-experience';

interface Props {
  models: IdCardModel[];
  active: number;
  onActive: (index: number) => void;
  selectedId: string | null;
  onSelect: (model: IdCardModel) => void;
}

interface Flight {
  model: IdCardModel;
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Rotating coverflow: side cards rotate in; the centre card falls on select. */
export function CardCarousel({ models, active, onActive, selectedId, onSelect }: Props) {
  const reduce = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [narrow, setNarrow] = useState(false);
  const [flight, setFlight] = useState<Flight | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const n = models.length;
  const step = 360 / n;
  const radius = narrow ? 200 : 420;
  const spacing = narrow ? 58 : 92; // drag sensitivity

  const wrap = (i: number) => ((i % n) + n) % n;
  const offset = (index: number) => {
    let d = index - active;
    d = ((d % n) + n) % n;
    if (d > n / 2) d -= n;
    return d;
  };

  function choose(model: IdCardModel, index: number) {
    if (flight) return;
    // A card behind the others first rotates to the front. A second click selects it.
    if (index !== active) {
      onActive(index);
      return;
    }
    if (reduce) {
      onSelect(model);
      return;
    }
    const rect = refs.current[model.id]?.getBoundingClientRect();
    if (!rect) {
      onSelect(model);
      return;
    }
    // Mount the next section immediately so the fall is visible as a transition.
    onSelect(model);
    setFlight({ model, left: rect.left, top: rect.top, width: rect.width, height: rect.height });
  }

  return (
    <>
      <div
        ref={containerRef}
        className="relative mx-auto w-full max-w-6xl overflow-hidden"
        style={{ height: narrow ? 440 : 600, perspective: narrow ? 900 : 1400 }}
        aria-label="Interactive ID card carousel"
      >
        <motion.div
          className="absolute inset-0"
          style={{ transformStyle: 'preserve-3d', rotateX: narrow ? '-8deg' : '-12deg' }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          dragMomentum={false}
          onDragEnd={(_, info) => {
            const steps = Math.round(-info.offset.x / spacing);
            if (steps !== 0) onActive(wrap(active + steps));
          }}
        >
          {models.map((model, index) => {
            const d = offset(index);
            const theta = d * step;
            const rad = (theta * Math.PI) / 180;
            // 3D circle/ring: all 14 cards visible, facing forward so each can come to front.
            const x = Math.sin(rad) * radius;
            const z = Math.cos(rad) * radius - radius;
            const depth = (Math.cos(rad) + 1) / 2; // 1 front, 0 back
            const isSelected = selectedId === model.id;
            const isFlying = flight?.model.id === model.id;
            const isFront = d === 0;

            return (
              <motion.button
                key={model.id}
                ref={(el) => { refs.current[model.id] = el; }}
                type="button"
                initial={false}
                animate={{
                  x,
                  y: -Math.cos(rad) * (narrow ? 10 : 16),
                  scale: 0.72 + depth * 0.34,
                  opacity: isFlying ? 0 : 0.62 + depth * 0.38,
                  rotateY: 0,
                  z,
                }}
                transition={{
                  x: { type: 'spring', stiffness: 120, damping: 26, mass: 0.75 },
                  z: { type: 'spring', stiffness: 120, damping: 26, mass: 0.75 },
                  scale: { type: 'spring', stiffness: 120, damping: 26, mass: 0.75 },
                  y: { type: 'spring', stiffness: 120, damping: 26 },
                  opacity: { duration: 0.35, ease: 'easeOut' },
                  rotateY: { type: 'spring', stiffness: 120, damping: 26, mass: 0.75 },
                }}
                onFocus={() => onActive(index)}
                onClick={() => choose(model, index)}
                aria-label={`Select ${model.name}`}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-[var(--exp-accent)]"
                style={{ zIndex: Math.round(depth * 100), pointerEvents: flight ? 'none' : 'auto', transformStyle: 'preserve-3d' }}
              >
                <IdCardVisual model={model} compact={!isFront} selected={isSelected} />
              </motion.button>
            );
          })}
        </motion.div>

        <div className="pointer-events-none absolute bottom-3 left-0 right-0 flex items-center justify-between px-4">
          <button
            type="button"
            onClick={() => onActive(wrap(active - 1))}
            className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
            aria-label="Previous card"
          >
            ‹
          </button>
          <p className="text-center text-xs text-white/35">
            Drag or use arrows to spin the 3D circle · click the front card to continue
          </p>
          <button
            type="button"
            onClick={() => onActive(wrap(active + 1))}
            className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
            aria-label="Next card"
          >
            ›
          </button>
        </div>
      </div>

      {/* The selected card falls out of the clipped carousel into the next section. */}
      {flight && (
        <motion.div
          className="pointer-events-none fixed z-[80]"
          style={{ left: flight.left, top: flight.top, width: flight.width, height: flight.height }}
          initial={{ y: 0, scale: 1, opacity: 1, rotate: 0, filter: 'drop-shadow(0 18px 40px rgba(0,0,0,0.35))' }}
          animate={{
            y: (typeof window !== 'undefined' ? window.innerHeight : 900) - flight.top + 120,
            scale: narrow ? 1.0 : 1.1,
            opacity: 1,
            rotate: -3,
          }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={() => {
            setFlight(null);
          }}
        >
          <div
            style={{
              transform: `scale(${flight.width / (narrow ? 132 : 200)})`,
              transformOrigin: 'top left',
            }}
          >
            <IdCardVisual model={flight.model} compact={narrow} selected />
          </div>
        </motion.div>
      )}
    </>
  );
}
