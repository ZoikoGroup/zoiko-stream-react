import Image from 'next/image';
import { IMG, SectionHeading, container, display } from './shared';

const rows = [
  {
    capability: 'Delivery Staffing',
    zoiko: 'Dedicated broadcast producer & live show caller assigned',
    diy: 'DIY setup by internal marketing or IT staff',
  },
  {
    capability: 'Technical Rehearsals',
    zoiko: 'Structured pre-event speaker checks & cue rehearsals',
    diy: 'Self-guided testing only',
  },
  {
    capability: 'Stream Resilience',
    zoiko: 'Redundant ingest & active real-time engineering supervision',
    diy: 'Single-path browser/encoder stream; ticket-based support',
  },
  {
    capability: 'Commercial Scoping',
    zoiko: 'Tailored written scope with clear pass-through separation',
    diy: 'Rigid SaaS seat tiers with overage caps',
  },
];

export default function ComparisonSection() {
  return (
    <section id="compare" className="relative w-full scroll-mt-20 overflow-hidden bg-[#070b18]">
      <Image
        src={`${IMG}/comparison-confetti-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover brightness-[1.3]"
      />
      <div className="absolute inset-0 bg-[#070b18]/20" />

      <div className={`relative ${container} py-20 lg:py-[88px]`}>
        <SectionHeading
          center
          eyebrow="Scope & Resilience"
          title="Managed Production vs. Self-Service Tools"
          subtitle="Self-service streaming platforms hand you a login and leave execution to chance. Zoiko Stream delivers a fully staffed broadcast operation."
        />

        <div className="mt-10 overflow-x-auto rounded-2xl border border-white/10 bg-[#0d1224]/60 backdrop-blur-sm">
          <table className="w-full min-w-[720px] text-left text-sm">
            <caption className="sr-only">Zoiko Stream managed events compared with typical self-service streaming</caption>
            <thead className={`${display} bg-white/[0.04] text-[13px] font-semibold`}>
              <tr>
                <th scope="col" className="w-[19%] px-5 py-4 text-slate-300">Capability</th>
                <th scope="col" className="w-[42%] px-5 py-4 text-indigo-300">Zoiko Stream Managed Events</th>
                <th scope="col" className="px-5 py-4 text-slate-300">Typical Self-Service Streaming</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.capability} className="border-t border-white/[0.07]">
                  <th scope="row" className="px-5 py-4 font-semibold text-white">{r.capability}</th>
                  <td className="px-5 py-4 text-slate-200">{r.zoiko}</td>
                  <td className="px-5 py-4 text-slate-400">{r.diy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Comparison refers to typical self-service streaming tools generally and is not a claim about any named provider.
        </p>
      </div>
    </section>
  );
}
