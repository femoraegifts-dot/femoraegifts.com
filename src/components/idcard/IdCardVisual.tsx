'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import type { IdCardModel, LanyardOption, NotchOption } from '@/config/idcard-experience';

interface Props {
  model: IdCardModel;
  lanyard?: LanyardOption;
  notch?: NotchOption;
  floating?: boolean;
  selected?: boolean;
  compact?: boolean;
  onClick?: () => void;
  label?: string;
}

/**
 * Demo ID card finished to match the supplied physical-card reference:
 * clear holder + card, printed lanyard, metal clip/notch and QR panel.
 * All details are generic placeholders — no real school or student data.
 */
export function IdCardVisual({
  model,
  lanyard,
  notch,
  floating = false,
  selected = false,
  compact = false,
  onClick,
  label,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '120px' });
  const strapWidth = lanyard ? 7 + lanyard.sizeMm / 3 : 0;
  const ink = '#1f2937';
  const small = compact;

  const card = (
    <motion.div
      ref={ref}
      animate={floating && inView ? { y: [0, -12, 0], rotate: [-1, 1, -1] } : undefined}
      transition={floating && inView ? { duration: 5, repeat: Infinity, ease: 'easeInOut' } : undefined}
      className="relative"
      style={{ width: small ? 132 : 200 }}
    >
      {/* glow — radial gradient, no blur filter */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-[32px]"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${model.palette.glow} 0%, transparent 70%)`,
          opacity: selected ? 0.85 : 0.45,
        }}
      />

      {/* printed lanyard straps */}
      {lanyard && (
        <div className="pointer-events-none absolute inset-x-0 bottom-full h-20" aria-hidden="true">
          <div
            className="absolute left-[24%] top-1 h-20 origin-bottom -rotate-[16deg] rounded-[3px]"
            style={{
              width: strapWidth,
              background: `repeating-linear-gradient(110deg, ${lanyard.colorSoft} 0 7px, ${lanyard.color} 7px 14px, rgba(255,255,255,.35) 14px 18px)`,
              boxShadow: `0 0 16px ${model.palette.glow}`,
            }}
          />
          <div
            className="absolute right-[24%] top-1 h-20 origin-bottom rotate-[16deg] rounded-[3px]"
            style={{
              width: strapWidth,
              background: `repeating-linear-gradient(70deg, ${lanyard.colorSoft} 0 7px, ${lanyard.color} 7px 14px, rgba(255,255,255,.35) 14px 18px)`,
              boxShadow: `0 0 16px ${model.palette.glow}`,
            }}
          />
        </div>
      )}

      {/* metal clip + notch connecting the lanyard to the holder slot */}
      {lanyard && (
        <div className="absolute left-1/2 top-[-16px] z-20 -translate-x-1/2" aria-hidden="true">
          <div className={`${small ? 'h-3 w-5' : 'h-4 w-7'} rounded-full border-2 border-slate-300/80 bg-slate-400/40`} />
          <div
            className={`${small ? 'mt-[2px] h-3 w-2' : 'mt-[3px] h-4 w-3'} mx-auto rounded-[2px] border border-slate-300 bg-gradient-to-b from-slate-200 to-slate-400`}
          />
          {notch && notch.kind !== 'normal' && (
            <div
              className={`${small ? 'mt-[2px] h-2 w-2' : 'mt-[3px] h-3 w-3'} mx-auto rounded-full border-2 border-slate-200 ${notch.kind === 'dog' ? 'rounded-[3px]' : ''}`}
              style={{ background: '#d8dee3' }}
            />
          )}
        </div>
      )}

      {/* clear plastic holder */}
      <div
        className={`relative rounded-[20px] border border-white/55 bg-white/10 ${small ? 'p-[3px]' : 'p-[4px]'} ${selected ? 'ring-2 ring-white/70' : 'ring-1 ring-white/20'}`}
        style={{ boxShadow: `0 24px 50px -12px ${model.palette.glow}, 0 8px 24px rgba(0,0,0,0.45)` }}
      >
        {/* holder slot */}
        <div
          className={`absolute left-1/2 top-[3px] z-10 -translate-x-1/2 ${small ? 'h-[5px] w-6' : 'h-[7px] w-9'} rounded-full border border-white/70 bg-black/25`}
        />

        {/* printed card face */}
        <div
          className={`relative overflow-hidden rounded-[16px] ${small ? 'px-2 pt-2 pb-1' : 'px-3 pt-3 pb-2'}`}
          style={{ aspectRatio: '0.7', backgroundColor: '#f7f8f6' }}
        >
          {/* school header band */}
          <div
            className={`${small ? '-mx-2 -mt-2 mb-1 px-2 py-1' : '-mx-3 -mt-3 mb-1.5 px-3 py-1.5'} flex items-center gap-2`}
            style={{ backgroundColor: model.palette.accent }}
          >
            <div className={`${small ? 'h-2.5 w-2.5' : 'h-4 w-4'} flex-shrink-0 rotate-45 rounded-[3px] bg-white/70`} />
            <div className="min-w-0 flex-1">
              <div className={`${small ? 'text-[5px]' : 'text-[8px]'} font-extrabold uppercase leading-tight tracking-tight`} style={{ color: ink }}>
                School Name
              </div>
              <div className={`${small ? 'text-[3.5px]' : 'text-[6px]'} uppercase tracking-wide`} style={{ color: `${ink}aa` }}>
                Address · Phone
              </div>
            </div>
          </div>

          {/* photo + identity */}
          <div className="flex items-center gap-2">
            <div
              className={`${small ? 'h-7 w-7' : 'h-11 w-11'} flex-shrink-0 overflow-hidden rounded-full border-2 bg-white`}
              style={{ borderColor: model.palette.accent }}
            >
              <div className="h-1/3 w-full rounded-t-full bg-slate-300/80" />
              <div className={`${small ? 'h-3 w-4' : 'h-5 w-7'} mx-auto rounded-t-full bg-slate-400/70`} />
            </div>
            <div className="min-w-0 flex-1">
              <div
                className={`${small ? 'text-[6px]' : 'text-[10px]'} font-black uppercase leading-tight tracking-tight`}
                style={{ color: ink }}
              >
                Student Name
              </div>
              <div className={`${small ? 'mt-[2px] space-y-[1.5px]' : 'mt-1 space-y-[3px]'}`}>
                {[0.85, 0.7, 0.78, 0.62, 0.72].map((w, i) => (
                  <div key={i} className="h-[1.5px] rounded-full bg-slate-400/70" style={{ width: `${w * 100}%` }} />
                ))}
              </div>
            </div>
          </div>

          {/* footer: signature, QR and issuer */}
          <div className={`${small ? 'mt-1' : 'mt-2'} flex items-end justify-between gap-2`}>
            <div className="min-w-0">
              <div className={`${small ? 'h-[3px] w-10' : 'h-[5px] w-16'} rounded-full border-b border-slate-400`} />
              <div className={`${small ? 'mt-[2px] text-[3px]' : 'mt-1 text-[5px]'} uppercase tracking-wide`} style={{ color: `${ink}88` }}>
                Signature
              </div>
            </div>
            <div
              className={`${small ? 'h-4 w-4' : 'h-6 w-6'} flex-shrink-0 rounded-[2px] border border-slate-300 bg-white p-[1px]`}
              aria-hidden="true"
            >
              <div
                className="h-full w-full"
                style={{
                  backgroundImage:
                    'linear-gradient(45deg, #334155 25%, transparent 25%, transparent 75%, #334155 75%), linear-gradient(45deg, #334155 25%, transparent 25%, transparent 75%, #334155 75%)',
                  backgroundSize: '4px 4px',
                  backgroundPosition: '0 0, 2px 2px',
                }}
              />
            </div>
          </div>

          {/* bottom accent rule */}
          <div
            className={`${small ? '-mx-2 -mb-1 mt-1 h-[4px]' : '-mx-3 -mb-2 mt-1.5 h-[6px]'} rounded-t-full`}
            style={{ background: `linear-gradient(90deg, ${model.palette.cardTo}, ${model.palette.accent}, ${model.palette.cardFrom})` }}
          />
        </div>
      </div>
    </motion.div>
  );

  if (!onClick) {
    return (
      <div className="flex flex-col items-center" aria-label={label ?? `${model.name} preview`} role="img">
        {card}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label ?? `Select ${model.name}`}
      aria-pressed={selected}
      className="group flex flex-col items-center rounded-2xl p-2 outline-none focus-visible:ring-2 focus-visible:ring-[var(--exp-accent)]"
    >
      {card}
      <span
        className={`mt-5 text-center text-sm font-semibold transition-colors ${selected ? 'text-[var(--exp-accent)]' : 'text-white/70 group-hover:text-white'}`}
      >
        {model.name}
      </span>
      <span className="text-xs text-white/40">{label ?? model.tagline}</span>
    </button>
  );
}
