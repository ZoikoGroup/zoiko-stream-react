'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Ban, Check } from 'lucide-react';
import { Eyebrow, IMG, card, container, display } from './shared';

/**
 * Illustrative management-fee model only (not a quote): base fee + per producer/rehearsal day.
 * Calibrated so Executive Town Hall × 2 days = £3,200, matching the Figma example.
 */
const formats = [
  { id: 'town-hall', name: 'Executive Town Hall', desc: 'Single stream, remote speakers', base: 1600, perDay: 800 },
  { id: 'launch', name: 'Product Launch / Keynote', desc: 'Multi-cam, live graphics & Q&A', base: 3000, perDay: 1400 },
  { id: 'summit', name: 'Multi-Track Hybrid Summit', desc: 'Full-day, parallel broadcast rooms', base: 5500, perDay: 2250 },
] as const;

const DISCOUNT = 0.25;
const DAYS = [1, 2, 3, 4, 5];

const gbp = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 });

const eligible = [
  'Zoiko-owned event management & show-calling fees',
  'Pre-event run-of-show planning & technical rehearsals',
  'Managed stream encoding oversight & live moderation',
  'First qualifying new-client booking accepted by 14 Feb 2027',
];

const excluded = [
  'Dedicated venue bandwidth & leased telecom lines',
  'Physical production crew, camera operators & AV rigging',
  'Travel, accommodation, venue hire & third-party suppliers',
];

export default function EstimatorSection() {
  const [formatId, setFormatId] = useState<(typeof formats)[number]['id']>('town-hall');
  const [days, setDays] = useState(2);

  const format = formats.find((f) => f.id === formatId)!;
  const standard = format.base + format.perDay * days;
  const credit = Math.round(standard * DISCOUNT);
  const total = standard - credit;

  return (
    <section className="relative w-full overflow-hidden bg-[#03030c]">
      <Image src={`${IMG}/estimator-neon-bg.webp`} alt="" fill sizes="100vw" className="object-cover" />

      <div className={`relative ${container} grid gap-8 py-20 lg:grid-cols-[minmax(0,642px)_minmax(0,1fr)] lg:gap-8 lg:py-[86px]`}>
        {/* Left: calculator */}
        <div>
          <Eyebrow>Interactive Scope Preview</Eyebrow>
          <h2 className={`${display} mt-6 max-w-[420px] text-[28px] font-bold leading-[1.2] text-white sm:text-[32px]`}>
            Estimate Your 25% Management Fee Saving
          </h2>
          <span className="mt-6 inline-flex rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-200">
            New clients only
          </span>
          <p className="mt-8 text-[15px] leading-[22px] text-slate-300">
            Select your event format and production complexity to preview how the{' '}
            <strong className="font-semibold text-white">25% New Year 2027 discount</strong> applies strictly to
            Zoiko-owned event management fees.
          </p>

          <div className={`${card} mt-8 p-5 sm:p-7`}>
            <fieldset>
              <legend className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-300">1. Event format</legend>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {formats.map((f) => {
                  const active = f.id === formatId;
                  return (
                    <label
                      key={f.id}
                      className={`cursor-pointer rounded-xl border p-4 transition focus-within:ring-2 focus-within:ring-indigo-400 ${
                        active
                          ? 'border-indigo-300/60 bg-indigo-400/10'
                          : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                      }`}
                    >
                      <input
                        type="radio"
                        name="event-format"
                        value={f.id}
                        checked={active}
                        onChange={() => setFormatId(f.id)}
                        className="sr-only"
                      />
                      <span className={`${display} block text-sm font-semibold leading-5 text-white`}>{f.name}</span>
                      <span className="mt-1.5 block text-xs leading-4 text-slate-400">{f.desc}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-6">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="producer-days" className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-300">
                  2. Dedicated producer & rehearsal days
                </label>
                <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-indigo-300" aria-hidden="true">
                  {days} {days === 1 ? 'Day' : 'Days'}
                </span>
              </div>
              <input
                id="producer-days"
                type="range"
                min={1}
                max={5}
                step={1}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                aria-valuetext={`${days} ${days === 1 ? 'day' : 'days'}`}
                className="mt-4 h-1.5 w-full cursor-pointer accent-white"
              />
              <div className="mt-2 flex justify-between text-[11px] text-slate-400" aria-hidden="true">
                {DAYS.map((d) => (
                  <span key={d}>
                    {d} {d === 1 ? 'Day' : 'Days'}
                  </span>
                ))}
              </div>
            </div>

            <dl className="mt-6 text-[15px]" aria-live="polite">
              <div className="flex items-center justify-between border-b border-white/10 py-4">
                <dt className="text-slate-300">Illustrative Standard Zoiko Management Fee</dt>
                <dd className="tabular-nums text-slate-400">{gbp.format(standard)}</dd>
              </div>
              <div className="flex items-center justify-between border-b border-white/10 py-4 text-emerald-400">
                <dt>New Year 2027 Promotional Credit (25% Off)</dt>
                <dd className="tabular-nums">-{gbp.format(credit)}</dd>
              </div>
              <div className="flex flex-col-reverse gap-3 pt-4 sm:flex-row sm:items-end sm:justify-between">
                <dt className="text-slate-200">Estimated Zoiko Management Fee</dt>
                <dd className="text-left sm:text-right">
                  <span className={`${display} block text-[40px] font-bold leading-none tabular-nums text-white`}>
                    {gbp.format(total)}
                  </span>
                  <span className="mt-3 block max-w-[210px] text-xs leading-[17px] text-slate-400 sm:ml-auto">
                    Excl. applicable taxes (VAT in the UK / sales tax in the US) & third-party pass-throughs.
                  </span>
                </dd>
              </div>
            </dl>

            <p className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-[13px] leading-5 text-slate-300">
              <strong className="font-semibold text-white">Transparent Cost Disclosure:</strong> Figures shown are
              illustrative management-fee estimates only. Managed events are billed as a one-off project fee (no
              auto-renewal). Final amounts due, the payment schedule, and your cancellation and refund rights are set out
              in your written scope before you commit. Bandwidth, on-site production crew, travel, venue hire and external
              supplier costs are billed separately at pass-through rates. Existing contracted rates are honoured.
            </p>
          </div>
        </div>

        {/* Right: eligibility + studio photo */}
        <div className="flex flex-col gap-5">
          <div className={`${card} p-6`}>
            <h3 className={`${display} flex items-center gap-2 text-[15px] font-semibold text-white`}>
              <Check className="size-4 text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
              Eligible for 25% Discount
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {eligible.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-indigo-400" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className={`${card} p-6`}>
            <h3 className={`${display} flex items-center gap-2 text-[15px] font-semibold text-fuchsia-300`}>
              <Ban className="size-3.5" aria-hidden="true" />
              Excluded Pass-Through Items
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {excluded.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-fuchsia-400" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative min-h-[360px] flex-1 overflow-hidden rounded-2xl border border-white/10">
            <Image
              src={`${IMG}/broadcast-control-room.webp`}
              alt="A Zoiko Stream broadcast control room with operators at mixing desks facing a studio stage"
              fill
              sizes="(min-width: 1024px) 461px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
