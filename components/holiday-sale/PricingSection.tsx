import Image from 'next/image';
import Link from 'next/link';
import { CalendarDays, Check, Clock } from 'lucide-react';
import { IMG, display, gradientBtn } from './shared';

const plans = [
  {
    name: 'Executive Town Hall',
    tagline: 'Perfect for small events',
    price: '$49',
    unit: '/event',
    offer: '− 25% on your first event',
    features: ['Up to 500 viewers', 'HD streaming', 'Dedicated producer & rehearsal', 'Core analytics & live Q&A'],
    cta: { label: 'Get started', href: '#scope-form' },
  },
  {
    name: 'Product Launch / Keynote',
    tagline: 'Great for growing audiences',
    price: '$149',
    unit: '/event',
    offer: '− 25% on your first event',
    features: [
      'Up to 2,500 viewers',
      'Multi-camera & branded player',
      'Advanced analytics',
      'Multistream & moderated Q&A',
      'Multi-path stream resilience',
    ],
    cta: { label: 'Get started', href: '#scope-form' },
    popular: true,
  },
  {
    name: 'Multi-Track Hybrid Summit',
    tagline: 'Built for large-scale events',
    price: 'Custom',
    offer: '− 25% applied in your quote',
    features: ['Unlimited viewers & parallel rooms', 'Priority support & SLA', 'Advanced security & SSO', 'Dedicated producer & account manager'],
    cta: { label: 'Contact sales', href: '/talk-to-an-expert' },
  },
];

export default function PricingSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#03030c]" aria-labelledby="pricing-title">
      <Image src={`${IMG}/pricing-neon-bg.webp`} alt="" fill sizes="100vw" className="object-cover" />

      <div className="relative mx-auto w-full max-w-[1212px] px-4 py-16 sm:px-6 lg:py-[50px]">
        <div className="grid overflow-hidden rounded-[28px] border border-white/10 bg-[#0c0a1c]/90 backdrop-blur-md lg:grid-cols-[425px_1fr]">
          {/* Offer panel */}
          <div className="relative border-b border-white/10 bg-gradient-to-b from-[#1b1638] to-[#120f26] px-7 py-12 sm:px-10 lg:border-b-0 lg:border-r lg:py-28">
            <span className="absolute right-10 top-7 text-amber-300/70" aria-hidden="true">✦</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white">
              <span className="text-amber-300" aria-hidden="true">✦</span> New Year 2027 Offer
            </span>
            <p
              className={`${display} mt-8 bg-gradient-to-b from-amber-200 to-amber-300 bg-clip-text text-[64px] font-extrabold leading-[1.1] text-transparent sm:text-[80px]`}
            >
              25%
              <br />
              OFF
            </p>
            <p className="mt-3 text-lg leading-7 text-slate-300">eligible first-event management fees*</p>

            <div className="mt-11 grid grid-cols-2">
              <div className="relative">
                <span className="grid size-9 place-items-center rounded-lg border border-white/15 bg-white/5 text-slate-300">
                  <CalendarDays className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="absolute left-11 right-2 top-[18px] h-px bg-white/15" aria-hidden="true" />
                <span className="absolute left-[calc(50%+15px)] top-[15px] size-1.5 rounded-full bg-amber-300" aria-hidden="true" />
                <p className="mt-4 text-sm font-semibold text-white">Book by</p>
                <p className="mt-2 text-sm text-slate-400">14 Feb 2027</p>
              </div>
              <div>
                <span className="grid size-9 place-items-center rounded-lg border border-white/15 bg-white/5 text-slate-300">
                  <Clock className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <p className="mt-4 text-sm font-semibold text-white">Deliver by</p>
                <p className="mt-2 text-sm text-slate-400">30 Apr 2027</p>
              </div>
            </div>

            <p className="mt-10 text-xs leading-5 text-slate-400">
              *25% off applies to eligible Zoiko-owned first-event management fees, for new business customers only. One
              offer per account; no stacking or cash substitution. Terms, conditions and eligibility apply.
            </p>
            <span className="absolute bottom-28 right-12 text-xs text-amber-300/60" aria-hidden="true">✦</span>
          </div>

          {/* Plans */}
          <div className="px-5 py-12 sm:px-10 lg:py-14">
            <div className="text-center">
              <h2
                id="pricing-title"
                className={`${display} mx-auto max-w-[600px] text-[30px] font-bold leading-[1.3] text-white sm:text-[36px]`}
              >
                Simple pricing. Broadcast-grade results.
              </h2>
              <p className="mt-3 text-[15px] text-slate-400">Choose the managed plan that fits your event.</p>
            </div>

            <div className="mt-8 grid items-start gap-6 md:grid-cols-3 md:gap-5">
              {plans.map((p) => (
                <article
                  key={p.name}
                  className={`relative flex flex-col rounded-2xl border p-6 ${
                    p.popular
                      ? 'border-violet-400/80 bg-[#151233] shadow-[0_0_40px_-6px_rgba(139,92,246,0.7)] md:-mt-2.5'
                      : 'border-white/10 bg-[#100f1f] md:mt-2.5'
                  }`}
                >
                  {p.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-violet-500 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-white">
                      Most popular
                    </span>
                  )}
                  <h3 className={`${display} text-xl font-semibold leading-7 text-white`}>{p.name}</h3>
                  <p className="mt-1 text-[13px] text-slate-400">{p.tagline}</p>
                  <p className="mt-4 flex items-baseline gap-2">
                    <span className={`${display} text-[44px] font-bold leading-none text-white`}>{p.price}</span>
                    {p.unit && <span className="text-sm text-slate-400">{p.unit}</span>}
                  </p>
                  <p className="mt-4 self-start rounded-full border border-amber-300/50 bg-amber-300/10 px-3 py-1 text-xs font-semibold text-amber-200">
                    {p.offer}
                  </p>
                  <ul className="mt-5 space-y-3 text-sm text-slate-200">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3">
                        <Check className="mt-0.5 size-4 shrink-0 text-emerald-400" strokeWidth={2.25} aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={p.cta.href}
                    className={`mt-6 inline-flex h-11 items-center justify-center rounded-xl text-[15px] font-semibold ${
                      p.popular
                        ? gradientBtn
                        : 'border border-white/15 bg-white/[0.03] text-white transition hover:border-white/40'
                    }`}
                  >
                    {p.cta.label}
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>

        <p className="mx-auto mt-8 max-w-[1150px] text-center text-sm leading-[22px] text-slate-200">
          New eligible business customers only, in supported UK & US markets. One offer per qualifying account; no stacking
          or cash substitution. Prices in USD and exclude applicable taxes (UK VAT / US sales tax); the actual amount due,
          one-off per-event billing basis, and your cancellation and refund rights are confirmed at checkout or in your
          written scope before you commit. Managed events are billed per event (no auto-renewal). Existing contracted rates
          are honoured. Third-party pass-through costs (venue bandwidth, production crew, AV, travel, suppliers) are billed
          separately at cost.
        </p>
      </div>
    </section>
  );
}
