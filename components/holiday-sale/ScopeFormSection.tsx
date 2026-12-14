'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import { IMG, gradientBtn } from './shared';

const input =
  'h-12 w-full rounded-xl border border-white/10 bg-[#060912] px-4 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none [color-scheme:dark]';
const label = 'mb-2.5 block text-xs font-semibold uppercase tracking-[0.06em] text-slate-200';

export default function ScopeFormSection() {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: wire to the scope-request/CRM endpoint once one is available.
    setSubmitted(true);
  }

  return (
    <section id="scope-form" className="relative w-full scroll-mt-20 overflow-hidden bg-[#071a2b] font-sans">
      <Image
        src={`${IMG}/scope-form-network-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover brightness-[1.3]"
      />

      <div className="relative mx-auto w-full max-w-[864px] px-4 py-20 sm:px-6">
        <div className="rounded-3xl border border-white/10 bg-[#0d1830]/80 px-5 py-12 shadow-2xl backdrop-blur-md sm:px-12">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-cyan-400">Start 2027 Connected</p>
            <h2 className="mx-auto mt-3 max-w-[540px] text-[30px] font-bold leading-[1.25] text-white sm:text-[36px]">
              Request Your Managed Event Scope
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-sm leading-[21px] text-slate-300">
              Share your target date and format. Our production team will confirm availability and prepare a written
              quote.
            </p>
          </div>

          {submitted ? (
            <div role="status" className="mt-10 flex flex-col items-center gap-3 text-center">
              <CheckCircle2 className="size-10 text-emerald-400" aria-hidden="true" />
              <p className="text-lg font-semibold text-white">Thanks — your scope request is in.</p>
              <p className="max-w-[440px] text-sm text-slate-300">
                Our production team will confirm availability and follow up with a written quote.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-8 grid gap-x-5 gap-y-6 sm:grid-cols-2">
              <div>
                <label htmlFor="scope-name" className={label}>Full name *</label>
                <input id="scope-name" name="name" required autoComplete="name" placeholder="Alex Morgan" className={input} />
              </div>
              <div>
                <label htmlFor="scope-email" className={label}>Work email *</label>
                <input
                  id="scope-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="alex@company.com"
                  className={input}
                />
              </div>
              <div>
                <label htmlFor="scope-company" className={label}>Company / Organisation *</label>
                <input
                  id="scope-company"
                  name="company"
                  required
                  autoComplete="organization"
                  placeholder="Acme Enterprise Ltd"
                  className={input}
                />
              </div>
              <div>
                <label htmlFor="scope-date" className={label}>Target event date (before 30 Apr 2027) *</label>
                <input id="scope-date" name="eventDate" type="date" required max="2027-04-30" className={input} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="scope-details" className={label}>Event format & requirements</label>
                <textarea
                  id="scope-details"
                  name="details"
                  rows={3}
                  placeholder="Tell us about expected audience size, venue city (if hybrid), and stream requirements..."
                  className={`${input} h-auto resize-y py-3`}
                />
              </div>
              <label className="flex items-start gap-3 text-xs leading-5 text-slate-300 sm:col-span-2">
                <input type="checkbox" name="consent" required className="mt-1 size-3.5 shrink-0 accent-cyan-400" />
                I understand this quote request is subject to written scoping and production capacity availability, and
                that the 25% discount applies only to Zoiko-owned event management fees for new clients accepting by 14
                Feb 2027.
              </label>
              <button
                type="submit"
                className={`h-14 rounded-xl text-base font-semibold sm:col-span-2 ${gradientBtn}`}
              >
                Submit Scope Request
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
