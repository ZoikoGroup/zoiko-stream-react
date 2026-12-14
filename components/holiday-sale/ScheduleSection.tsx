import Image from 'next/image';
import { Sparkle } from 'lucide-react';
import { IMG, card, container, display } from './shared';

const steps = [
  {
    when: 'Step 01 · 6–31 Jan 2027',
    title: 'Request & Receive Written Quote',
    body: 'Submit your event brief during the January business-acquisition window to receive a tailored written scope and management-fee quote.',
  },
  {
    when: 'Step 02 · By 14 Feb 2027',
    title: 'Approve & Accept Booking',
    body: 'Qualifying first-time new-client bookings must be formally accepted on or before 14 February 2027 to lock in the 25% fee reduction.',
  },
  {
    when: 'Step 03 · By 30 Apr 2027',
    title: 'Live Event Delivery',
    body: 'Complete rehearsals and deliver your managed live or hybrid event on or before 30 April 2027.',
  },
];

export default function ScheduleSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#020a2a]">
      <Image src={`${IMG}/schedule-light-streaks-bg.webp`} alt="" fill sizes="100vw" className="object-cover" />

      <div className={`relative ${container} py-20 lg:py-[84px]`}>
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-200">
          <Sparkle className="size-3.5 fill-violet-300 text-violet-300" aria-hidden="true" />
          Campaign Key Dates
        </p>
        <h2 className={`${display} mt-4 text-[26px] font-bold leading-tight text-white sm:text-[28px]`}>
          New Year 2027 Booking & Delivery Schedule
        </h2>

        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.title} className={`${card} bg-[#111729]/90 p-6`}>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-indigo-300">{s.when}</p>
              <h3 className={`${display} mt-3 text-[17px] font-semibold text-white`}>{s.title}</h3>
              <p className="mt-2 text-sm leading-[21px] text-slate-300">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
