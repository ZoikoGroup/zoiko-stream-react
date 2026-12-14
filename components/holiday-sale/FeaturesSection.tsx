import Image from 'next/image';
import { IMG, SectionHeading, card, container, display } from './shared';

function DiamondDotIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden="true">
      <path d="M8 1.5 14.5 8 8 14.5 1.5 8Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="8" cy="8" r="1.6" fill="currentColor" />
    </svg>
  );
}

function DiamondIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
      <path d="M8 1.5 14.5 8 8 14.5 1.5 8Z" fill="currentColor" />
    </svg>
  );
}

const pillars = [
  {
    icon: DiamondDotIcon,
    title: 'Dedicated Delivery Staffing & Show Calling',
    body: 'From pre-event technical rehearsals and speaker onboarding to live show calling and real-time stream monitoring, our producers manage the run-of-show so your executives stay focused on the message.',
    tags: ['Pre-Event Rehearsals', 'Live Cue Management', 'Speaker Tech Checks'],
  },
  {
    icon: DiamondIcon,
    title: 'Multi-Path Stream Resilience',
    body: 'Redundant ingest pipelines, automated failover routing, and global adaptive bitrate delivery designed to keep broadcasts smooth across hybrid venues and distributed remote audiences.',
    tags: ['Scoped per venue bandwidth and redundancy architecture'],
  },
];

const extras = [
  {
    eyebrow: '01 / Hybrid & Multi-Cam',
    title: 'Seamless Stage-to-Screen',
    body: 'Integrate on-stage feeds, remote presenters, lower-thirds graphics and branded overlays into a unified broadcast experience.',
  },
  {
    eyebrow: '02 / Audience Engagement',
    title: 'Interactive Q&A & Polling',
    body: 'Moderated live Q&A queues, real-time audience polls, and gated enterprise access controls tailored to your corporate security rules.',
  },
  {
    eyebrow: '03 / Post-Event Ready',
    title: 'On-Demand Replay & Analytics',
    body: 'Receive clean session recordings, chaptered on-demand replays, and attendee engagement reporting after your event wraps.',
  },
];

export default function FeaturesSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#070b18]">
      <Image
        src={`${IMG}/features-confetti-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover brightness-[1.3]"
      />
      <div className="absolute inset-0 bg-[#070b18]/20" />

      <div className={`relative ${container} py-20 lg:py-[88px]`}>
        <SectionHeading
          eyebrow="End-to-End Execution"
          title="Built for High-Stakes Enterprise Moments"
          subtitle="Unlike self-service streaming tools where your team carries the technical risk, Zoiko Stream pairs broadcast engineering with dedicated producer oversight."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {pillars.map(({ icon: Icon, title, body, tags }) => (
            <article key={title} className={`${card} flex flex-col p-6 sm:p-8`}>
              <span className="grid size-11 place-items-center rounded-lg border border-white/15 bg-white/5 text-indigo-200">
                <Icon />
              </span>
              <h3 className={`${display} mt-6 text-xl font-semibold text-white`}>{title}</h3>
              <p className="mt-3 text-[15px] leading-[22px] text-slate-300">{body}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                {tags.map((t) => (
                  <li key={t} className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs text-slate-300">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {extras.map((x) => (
            <article key={x.title} className={`${card} p-6`}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-300">{x.eyebrow}</p>
              <h3 className={`${display} mt-3 text-[17px] font-semibold text-white`}>{x.title}</h3>
              <p className="mt-2.5 text-sm leading-5 text-slate-300">{x.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
