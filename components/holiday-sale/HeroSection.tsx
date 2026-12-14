import Image from 'next/image';
import Link from 'next/link';
import { IMG, container, display, gradientBtn } from './shared';

const stats = [
  { value: '25% OFF', label: 'Management fee', highlight: true },
  { value: '14 Feb 2027', label: 'Booking acceptance' },
  { value: '30 Apr 2027', label: 'Event delivery window' },
];

export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#05060d]">
      {/* Background art includes the live-player mockup on the right (Figma frame 1440×723). */}
      <Image
        src={`${IMG}/hero-new-year-fireworks.webp`}
        alt="New Year fireworks and balloons around a live-stream player showing a concert"
        fill
        preload
        sizes="100vw"
        className="object-cover object-[78%_center]"
      />
      {/* Mobile/tablet: the player sits behind the copy, so dim it; desktop: a soft left fade only. */}
      <div className="absolute inset-0 bg-[#05060d]/70 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#05060d]/60 lg:via-transparent lg:via-[45%] lg:to-transparent" />

      <div className={`relative ${container} flex min-h-[640px] items-center py-20 lg:min-h-[723px]`}>
        <div className="max-w-[580px]">
          <p className="inline-flex flex-wrap items-center gap-x-5 gap-y-1 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300 backdrop-blur-sm">
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-blue-400" aria-hidden="true" />
              New Year 2027 Business Campaign
            </span>
            <span>Managed Live Events</span>
          </p>

          <h1
            className={`${display} mt-6 text-[40px] font-bold leading-[1.12] tracking-[-0.01em] text-white sm:text-[52px] lg:text-[54px]`}
          >
            Broadcast-Grade{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">
              Managed Live Events
            </span>{' '}
            Without Production Stress.
          </h1>

          <p className="mt-6 max-w-[460px] text-base leading-6 text-slate-300">
            Kick off 2027 with end-to-end event management, dedicated delivery staffing, and multi-stream resilience.
            Lock in <strong className="font-semibold text-white">25% off Zoiko-owned event management fees</strong> on
            your first qualifying new-client booking.
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className={`flex flex-col-reverse justify-center rounded-xl border border-white/10 px-5 py-4 backdrop-blur-md ${
                  s.highlight ? 'bg-white/15' : 'bg-white/[0.07]'
                }`}
              >
                <dt className={`text-[13px] ${s.highlight ? 'font-medium text-white' : 'text-slate-300'}`}>{s.label}</dt>
                <dd
                  className={
                    s.highlight
                      ? `${display} bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-[32px] font-extrabold leading-tight text-transparent`
                      : 'text-[21px] font-semibold leading-9 text-white'
                  }
                >
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="#scope-form"
              className={`inline-flex h-12 items-center rounded-xl px-6 text-[15px] font-semibold ${gradientBtn}`}
            >
              Scope Your 2027 Event
            </Link>
            <Link
              href="#compare"
              className="inline-flex h-12 items-center rounded-full bg-white px-6 text-[15px] font-semibold text-slate-900 transition hover:bg-slate-200"
            >
              Compare Managed vs. DIY
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
