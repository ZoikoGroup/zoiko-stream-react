'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarCheck, Gift, Headset, ShieldCheck, X } from 'lucide-react';
import { IMG, display, gradientBtn, poppins } from './shared';
import styles from './HolidaySalePopup.module.css';

/**
 * Holiday Sale popup for the homepage.
 *
 * Intentionally stores NOTHING about dismissal: it opens on every homepage load,
 * refresh or return visit (including client-side navigation back to "/"), even if
 * the visitor closed it before. Closing only hides it for the current page view.
 *
 * It stops appearing once the offer's booking-acceptance deadline has passed.
 */

/** Same terms as /holiday-sale-landing: bookings accepted on or before 14 Feb 2027. */
const OFFER_END = Date.parse('2027-02-15T00:00:00Z');
const OFFER_URL = '/holiday-sale-landing';
const OPEN_DELAY_MS = 800;

const perks = [
  { icon: Gift, label: '25% off management fee' },
  { icon: Headset, label: 'Dedicated event crew' },
  { icon: ShieldCheck, label: 'Multi-stream resilience' },
  { icon: CalendarCheck, label: 'Deliver by 30 Apr 2027' },
];

const flakes = [
  { left: '6%', delay: '0s', dur: '6s', size: 6, color: '#ffffff' },
  { left: '18%', delay: '1.6s', dur: '7s', size: 4, color: '#22d3ee' },
  { left: '31%', delay: '0.6s', dur: '5.4s', size: 5, color: '#ffffff' },
  { left: '46%', delay: '2.4s', dur: '6.6s', size: 4, color: '#e879f9' },
  { left: '60%', delay: '0.2s', dur: '5.8s', size: 6, color: '#ffffff' },
  { left: '74%', delay: '1.2s', dur: '7.2s', size: 4, color: '#fcd34d' },
  { left: '88%', delay: '2s', dur: '6.2s', size: 5, color: '#ffffff' },
];

/** One-second clock store (server snapshot null → renders "--" until hydrated). */
function subscribeToClock(onTick: () => void) {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
}
const readClock = () => Math.floor(Date.now() / 1000) * 1000;

function countdown(now: number) {
  const s = Math.max(0, Math.floor((OFFER_END - now) / 1000));
  return [
    { label: 'Days', value: Math.floor(s / 86400) },
    { label: 'Hrs', value: Math.floor((s % 86400) / 3600) },
    { label: 'Min', value: Math.floor((s % 3600) / 60) },
    { label: 'Sec', value: s % 60 },
  ];
}

export default function HolidaySalePopup() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const now = useSyncExternalStore(subscribeToClock, readClock, () => null);

  // Open shortly after every mount of the homepage — no "already seen" check on purpose.
  useEffect(() => {
    const id = setTimeout(() => {
      if (Date.now() < OFFER_END) setOpen(true);
    }, OPEN_DELAY_MS);
    return () => clearTimeout(id);
  }, []);

  const close = useCallback(() => {
    setClosing(true);
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 240);
  }, []);

  // Esc to close, lock page scroll (html + body, for iOS Safari), focus the close button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    const html = document.documentElement;
    const prevHtml = html.style.overflow;
    const prevBody = document.body.style.overflow;
    html.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    closeBtnRef.current?.focus({ preventScroll: true });
    return () => {
      html.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  if (!open) return null;

  const units = countdown(now ?? OFFER_END);

  return (
    <div
      className={`${poppins.variable} fixed inset-0 z-[1000] flex items-end justify-center p-3 font-inter sm:items-center sm:p-4 ${closing ? styles.closing : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="holiday-popup-title"
      aria-describedby="holiday-popup-desc"
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/75 backdrop-blur-sm ${styles.backdrop}`}
        onClick={close}
        aria-hidden="true"
      />

      {/* Card */}
      <div className={`relative w-full max-w-[860px] ${styles.card}`}>
        <div className={styles.borderGlow} aria-hidden="true" />

        <div className="relative z-10 grid max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain rounded-3xl bg-[#05060d] sm:max-h-[calc(100dvh-2rem)] md:grid-cols-[1fr_1.15fr] md:overflow-hidden">
          {/* Close — large tap target for mobile */}
          <button
            ref={closeBtnRef}
            type="button"
            onClick={close}
            aria-label="Close Holiday Sale offer"
            className="absolute right-3 top-3 z-20 grid size-10 place-items-center rounded-full border border-white/15 bg-black/60 text-gray-200 backdrop-blur transition hover:rotate-90 hover:border-white/40 hover:text-white"
          >
            <X className="size-4" />
          </button>

          {/* Visual side */}
          <div className="relative h-[170px] overflow-hidden sm:h-[210px] md:h-auto md:min-h-[500px]">
            <Image
              src={`${IMG}/hero-new-year-fireworks.webp`}
              alt=""
              fill
              sizes="(min-width: 768px) 400px, 100vw"
              className="object-cover object-[78%_center] brightness-[1.15]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05060d] via-[#05060d]/20 to-transparent md:bg-gradient-to-r md:from-transparent md:via-[#05060d]/10 md:to-[#05060d]" />

            {flakes.map((f, i) => (
              <span
                key={i}
                className={styles.flake}
                style={{
                  left: f.left,
                  width: f.size,
                  height: f.size,
                  background: f.color,
                  animationDelay: f.delay,
                  animationDuration: f.dur,
                }}
                aria-hidden="true"
              />
            ))}

            {/* Floating 25% OFF badge */}
            <div
              className={`absolute left-4 top-4 grid size-[96px] place-items-center rounded-full border-2 border-dashed border-cyan-300/70 bg-[#05060d]/90 text-center shadow-[0_0_40px_-6px_rgba(34,211,238,0.6)] md:left-auto md:right-8 md:top-auto md:bottom-10 md:size-[132px] ${styles.float}`}
              aria-hidden="true"
            >
              <div className="leading-none">
                <p className="text-[10px] font-bold tracking-[0.18em] text-gray-300 md:text-xs">SAVE</p>
                <p
                  className={`${display} mt-1 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-[30px] font-extrabold tracking-tight text-transparent md:text-[42px]`}
                >
                  25%
                </p>
                <p className="mt-1 text-[8.5px] font-semibold tracking-[0.12em] text-gray-400 md:text-[10px]">
                  MGMT FEE*
                </p>
              </div>
            </div>
          </div>

          {/* Content side */}
          <div className="relative px-5 pb-6 pt-1 sm:px-8 md:py-9">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-white">
              <span className={`size-2 rounded-full bg-cyan-400 ${styles.pulse}`} />
              HOLIDAY SALE · NEW YEAR 2027
            </span>

            <h2
              id="holiday-popup-title"
              className={`${display} mt-4 text-[26px] font-bold leading-[1.12] tracking-[-0.01em] text-white sm:mt-5 sm:text-[34px]`}
            >
              Kick off 2027 with{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">
                managed live events.
              </span>
            </h2>

            <p id="holiday-popup-desc" className="mt-3 text-[14.5px] leading-relaxed text-slate-300 sm:text-[15px]">
              Broadcast-grade production without the stress — and{' '}
              <strong className="font-semibold text-white">25% off Zoiko-owned event management fees</strong> on your
              first qualifying new-client booking.
            </p>

            {/* Countdown */}
            <div className="mt-5 sm:mt-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300">Offer ends in</p>
              <div className="mt-2.5 grid grid-cols-4 gap-2" aria-live="off">
                {units.map((u) => (
                  <div
                    key={u.label}
                    className="rounded-xl border border-white/10 bg-gradient-to-b from-[#111729] to-[#0a0e1c] py-2 text-center sm:py-2.5"
                  >
                    <p className="text-xl font-extrabold tabular-nums text-slate-50 sm:text-2xl">
                      {now === null ? '--' : String(u.value).padStart(2, '0')}
                    </p>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{u.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key dates */}
            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-cyan-300/30 bg-gradient-to-r from-cyan-400/10 to-transparent px-4 py-2.5 text-xs">
              <span className="text-slate-300">
                <span className="font-bold text-white">Book by</span> · 14 Feb 2027
              </span>
              <span className="h-4 w-px shrink-0 bg-cyan-300/40" />
              <span className="text-slate-300">
                <span className="font-bold text-white">Deliver by</span> · 30 Apr 2027
              </span>
            </div>

            {/* CTAs */}
            <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row">
              <Link
                href={OFFER_URL}
                onClick={close}
                className={`inline-flex h-[50px] flex-1 items-center justify-center gap-2.5 rounded-xl px-6 text-[15px] font-semibold ${gradientBtn} ${styles.shine}`}
              >
                Claim 25% Off <ArrowRight className="size-4" />
              </Link>
              <button
                type="button"
                onClick={close}
                className="h-[50px] rounded-xl border border-white/15 px-5 text-sm font-medium text-slate-400 transition hover:border-white/35 hover:text-white"
              >
                Maybe later
              </button>
            </div>

            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-[12.5px] text-slate-400 sm:text-[13px]">
              {perks.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2">
                  <Icon className="size-3.5 shrink-0 text-cyan-400" strokeWidth={1.75} />
                  {label}
                </li>
              ))}
            </ul>

            <p className="mt-4 text-[10.5px] leading-4 text-slate-500">
              *Applies to Zoiko-owned event management fees on first qualifying new-client bookings accepted by 14 Feb
              2027 and delivered by 30 Apr 2027. Terms, conditions and eligibility apply.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
