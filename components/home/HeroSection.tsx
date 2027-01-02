'use client';

import Link from 'next/link';
import { useState } from 'react';

type HeroTab = 'Developer API' | 'Enterprise Broadcast' | 'Live Events';

const HERO_TABS: HeroTab[] = ['Developer API', 'Enterprise Broadcast', 'Live Events'];

const EQUALIZER_BARS: { height: string; color: string }[] = [
  { height: 'h-[6px]', color: 'bg-[#2fe0d0]' },
  { height: 'h-[9px]', color: 'bg-[#2fe0d0]' },
  { height: 'h-[7px]', color: 'bg-[#2fe0d0]' },
  { height: 'h-[12px]', color: 'bg-[#e8b339]' },
  { height: 'h-[8px]', color: 'bg-[#2fe0d0]' },
  { height: 'h-[14px]', color: 'bg-[#2fe0d0]' },
  { height: 'h-[10px]', color: 'bg-[#2fe0d0]' },
  { height: 'h-[16px]', color: 'bg-[#e8b339]' },
  { height: 'h-[9px]', color: 'bg-[#2fe0d0]' },
  { height: 'h-[13px]', color: 'bg-[#2fe0d0]' },
  { height: 'h-[7px]', color: 'bg-[#2fe0d0]' },
  { height: 'h-[11px]', color: 'bg-[#e8b339]' },
  { height: 'h-[8px]', color: 'bg-[#2fe0d0]' },
  { height: 'h-[15px]', color: 'bg-[#2fe0d0]' },
  { height: 'h-[10px]', color: 'bg-[#2fe0d0]' },
  { height: 'h-[6px]', color: 'bg-[#e8b339]' },
];

const LIFECYCLE_STAGES = [
  { label: 'Contribute', icon: '/images/home/lifecycle-contribute.svg', width: 24, height: 24 },
  { label: 'Ingest', icon: '/images/home/lifecycle-ingest.svg', width: 26, height: 26 },
  { label: 'Produce', icon: '/images/home/lifecycle-produce.svg', width: 26, height: 26 },
  { label: 'Secure', icon: '/images/home/lifecycle-secure.svg', width: 26, height: 26 },
  { label: 'Deliver', icon: '/images/home/lifecycle-deliver.svg', width: 26, height: 26 },
  { label: 'Understand', icon: '/images/home/lifecycle-understand.svg', width: 26, height: 26 },
  { label: 'Preserve', icon: '/images/home/lifecycle-preserve.svg', width: 26, height: 26 },
];

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState<HeroTab>('Enterprise Broadcast');
  const [isMuted, setIsMuted] = useState(false);
  const [captionsEnabled, setCaptionsEnabled] = useState(true);

  return (
    <div className="flex w-full flex-col items-start">
      {/* Hero Main Section */}
      <section
        className="w-full overflow-hidden px-4 pt-[56px] sm:px-8 lg:px-[60px] lg:pt-[72px]"
        style={{
          backgroundImage:
            'radial-gradient(646px circle at 88% 4%, rgba(155, 107, 255, 0.28) 0%, rgba(155, 107, 255, 0) 100%), radial-gradient(750px circle at 6% 92%, rgba(47, 224, 208, 0.2) 0%, rgba(47, 224, 208, 0) 100%), linear-gradient(180deg, #0a1022 0%, #070b14 60%, #060910 100%)',
        }}
      >
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-[48px] pb-[64px] lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1.12fr)] lg:px-[32px]">
          {/* Left Column */}
          <div className="flex flex-col items-start gap-[20px] pt-[6.6px]">
            {/* Eyebrow */}
            <div className="flex items-center gap-[10px]">
              <span className="h-[2px] w-[28px] shrink-0 bg-[#2fe0d0]" aria-hidden="true" />
              <span className="font-mono text-[13px] font-normal uppercase leading-[1.6] tracking-[1.82px] text-[#2fe0d0]">
                Secure video infrastructure
              </span>
            </div>

            {/* Heading 1 */}
            <h1 className="max-w-[620px] font-sans text-[42px] font-bold leading-[1.06] tracking-[-0.54px] text-white sm:text-[54px] lg:text-[65px] lg:leading-[58.313px]">
              Build, broadcast, and deliver video{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(90deg, rgb(47, 224, 208) 0%, rgb(76, 134, 255) 33.333%, rgb(155, 107, 255) 66.667%, rgb(209, 98, 216) 100%)',
                }}
              >
                at scale.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="max-w-[520px] pt-[2px] font-inter text-[16px] font-normal leading-[1.65] text-[#aeb8cc] sm:text-[17.5px]">
              Build video into your products, operate secure enterprise broadcasts, and deliver professionally managed
              live events from one unified platform.
            </p>

            {/* Primary & Secondary Buttons */}
            <div className="flex flex-wrap items-center gap-[14px] pt-[12px]">
              <Link
                href="/start-building"
                className="inline-flex min-h-[46px] items-center gap-[8px] rounded-[10px] border border-transparent bg-gradient-to-r from-[#2fe0d0] to-[#4c86ff] px-[22px] py-[12px] font-inter text-[14.5px] font-semibold leading-[1.6] text-[#04141a] transition-opacity hover:opacity-95"
              >
                <span>Start Building</span>
                <img
                  src="/images/header/arrow-up-right-dark.svg"
                  alt=""
                  width={14}
                  height={14}
                  aria-hidden="true"
                  className="shrink-0"
                />
              </Link>

              <Link
                href="/plan-a-live-event"
                className="inline-flex min-h-[46px] items-center justify-center rounded-[10px] border border-[#3a4457] px-[22px] py-[12px] font-inter text-[14.5px] font-semibold leading-[1.6] text-white transition-colors hover:border-[#5b6472] hover:bg-white/5"
              >
                Plan a Live Event
              </Link>
            </div>

            {/* Enterprise Expert Link */}
            <div className="pt-[1px]">
              <Link
                href="/talk-to-an-expert"
                className="inline-flex items-center gap-[6px] font-inter text-[14.5px] font-semibold leading-[1.6] text-[#2fe0d0] transition-opacity hover:opacity-85"
              >
                <span>Talk to an Enterprise Expert</span>
                <img
                  src="/images/home/arrow-up-right-cyan.svg"
                  alt=""
                  width={13}
                  height={13}
                  aria-hidden="true"
                  className="shrink-0"
                />
              </Link>
            </div>
          </div>

          {/* Right Column Interactive Glass Card */}
          <div className="relative flex w-full flex-col gap-[15.5px] rounded-[20px] border border-white/12 bg-[#121a2c99] p-[22px] backdrop-blur-[18px] shadow-[0px_40px_90px_-30px_rgba(0,0,0,0.6)]">
            {/* Tablist */}
            <div role="tablist" aria-label="Platform capabilities preview" className="flex w-full items-start gap-[20px] border-b border-white/10 pb-[14px] sm:gap-[28px]">
              {HERO_TABS.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab)}
                    className={`relative py-[4px] font-inter text-[13.5px] transition-colors sm:text-[14.5px] ${
                      isActive ? 'font-semibold text-white' : 'font-medium text-[#aeb8cc] hover:text-white'
                    }`}
                  >
                    <span>{tab}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-[-15px] left-0 right-0 h-[2px] bg-[#2fe0d0]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Tab Viewport */}
            {activeTab === 'Developer API' ? (
              <div className="relative flex aspect-[586.23/332.25] w-full flex-col justify-between overflow-hidden rounded-[12px] border border-white/10 bg-[#0c1017] p-4 sm:p-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="rounded-[5px] bg-[#2fe0d0]/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#2fe0d0]">
                      POST
                    </span>
                    <span className="font-mono text-[12px] text-white">/v1/live/streams</span>
                  </div>
                  <span className="rounded-[5px] bg-[#1fae6b]/20 px-2 py-0.5 font-mono text-[11px] text-[#1fae6b]">
                    201 Created
                  </span>
                </div>

                <pre className="my-auto overflow-x-auto font-mono text-[11.5px] leading-[1.6] text-[#aeb8cc] sm:text-[12.5px]">
{`{
  "stream_id": "str_01J9ZK8M3X",
  "ingest": {
    "protocol": "SRT | RTMPS | WHIP",
    "endpoint": "srt://ingest.zoikostream.com:9000"
  },
  "playback": {
    "policy": "signed_token",
    "abr_ladder": ["1080p", "720p", "480p"]
  },
  "recording": { "durable_archive": true }
}`}
                </pre>

                <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[12px] text-[#79839a]">
                  <span className="font-inter text-white">Programmable Video API</span>
                  <span className="font-mono text-[#2fe0d0]">webhook: stream.active</span>
                </div>
              </div>
            ) : (
              <div className="relative flex aspect-[586.23/332.25] w-full flex-col justify-center overflow-hidden rounded-[12px] bg-[#0c1017] pt-[2.5px]">
                <div className="relative min-h-px w-full flex-1">
                  <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <img
                      src="/images/home/hero-town-hall-broadcast.jpg"
                      alt="Presenter speaking at a town-hall style broadcast"
                      className="absolute left-[-32.1%] top-[-41.93%] h-[208.64%] w-[156.48%] max-w-none"
                    />
                  </div>
                </div>

                {/* Top-Left LIVE + Timer Badges */}
                <div className="absolute left-[14px] top-[16.5px] flex items-center gap-[8px]">
                  <div className="rounded-[5px] bg-[#e23b3b] px-[9px] pb-[4.39px] pt-[3px]">
                    <span className="block font-mono text-[11.5px] font-semibold leading-[1.6] tracking-[0.46px] text-white">
                      LIVE
                    </span>
                  </div>
                  <div className="rounded-[5px] bg-black/55 px-[9px] pb-[3.69px] pt-[3.5px]">
                    <span className="block font-mono text-[12px] font-normal leading-[1.6] text-white">
                      {activeTab === 'Live Events' ? '01:12:04' : '00:24:18'}
                    </span>
                  </div>
                </div>

                {/* Top-Right Access Pill */}
                <div className="absolute right-[13.43px] top-[16.5px] flex items-center gap-[6px] rounded-[5px] bg-black/55 px-[11px] pb-[4.69px] pt-[4.5px]">
                  <img
                    src="/images/home/lock-private.svg"
                    alt=""
                    width={12}
                    height={12}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  <span className="font-inter text-[12px] font-normal leading-[19.2px] text-white">
                    {activeTab === 'Live Events' ? 'Invite-Only' : 'Private'}
                  </span>
                </div>

                {/* Bottom Player Gradient Bar */}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/78 to-transparent px-[16px] py-[14px]">
                  <p className="font-inter text-[15px] font-semibold leading-[24px] text-white">
                    {activeTab === 'Live Events' ? 'Annual Leadership Summit' : 'Global Town Hall'}
                  </p>

                  <div className="flex items-center gap-[12px]">
                    <button
                      type="button"
                      onClick={() => setIsMuted((prev) => !prev)}
                      aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                      className={`relative shrink-0 transition-opacity ${isMuted ? 'opacity-45' : 'opacity-90 hover:opacity-100'}`}
                    >
                      <img src="/images/home/volume-icon.svg" alt="" width={16} height={16} />
                    </button>

                    <button
                      type="button"
                      onClick={() => setCaptionsEnabled((prev) => !prev)}
                      aria-label={captionsEnabled ? 'Disable closed captions' : 'Enable closed captions'}
                      className={`relative h-[16px] w-[16px] shrink-0 overflow-hidden transition-opacity ${
                        captionsEnabled ? 'opacity-90 hover:opacity-100' : 'opacity-45'
                      }`}
                    >
                      <span className="pointer-events-none absolute inset-[12.5%_56.25%_65.63%_12.5%]">
                        <img
                          src="/images/home/cc-vector.svg"
                          alt=""
                          width={6}
                          height={5}
                          className="block h-full w-full max-w-none"
                        />
                      </span>
                      <span className="absolute bottom-1/4 left-1/2 right-[-18.75%] top-1/4 font-inter text-[7px] font-normal leading-normal text-white">
                        CC
                      </span>
                    </button>

                    <button
                      type="button"
                      aria-label="Fullscreen player"
                      className="relative shrink-0 opacity-90 transition-opacity hover:opacity-100"
                    >
                      <img src="/images/home/fullscreen-icon.svg" alt="" width={16} height={16} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Status & Signal Equalizer Row */}
            <div className="flex w-full items-center gap-[14px]">
              <div className="flex items-center gap-[6px]">
                <span className="h-[8px] w-[8px] shrink-0 rounded-[4px] bg-[#1fae6b]" aria-hidden="true" />
                <span className="font-inter text-[13px] font-normal leading-[20.8px] text-[#aeb8cc]">
                  {activeTab === 'Developer API' ? 'Ingest healthy' : 'Stream healthy'}
                </span>
              </div>

              <span className="h-[14px] w-px shrink-0 bg-white/14" aria-hidden="true" />

              <div className="flex items-center gap-[6px]">
                <span className="h-[8px] w-[8px] shrink-0 rounded-[4px] bg-[#e23b3b]" aria-hidden="true" />
                <span className="font-inter text-[13px] font-normal leading-[20.8px] text-[#aeb8cc]">
                  {activeTab === 'Developer API' ? 'Webhooks live' : 'Recording'}
                </span>
              </div>

              <div className="ml-auto flex h-[16px] items-end gap-[2px]" aria-hidden="true">
                {EQUALIZER_BARS.map((bar, idx) => (
                  <span key={idx} className={`w-[3px] shrink-0 rounded-[1px] ${bar.height} ${bar.color}`} />
                ))}
              </div>
            </div>

            {/* Metrics Footer */}
            <div className="grid w-full grid-cols-3 border-t border-white/10 pt-[22.5px]">
              <div className="flex flex-col gap-[6px] border-r border-white/10 pr-[16px]">
                <span className="font-inter text-[12px] font-normal leading-[19.2px] text-[#79839a]">
                  {activeTab === 'Developer API' ? 'Latency' : 'Viewers'}
                </span>
                <div className="flex items-center gap-[8px]">
                  <span className="font-sans text-[18px] font-bold leading-[1.6] text-white sm:text-[20px]">
                    {activeTab === 'Developer API' ? '1.8s' : activeTab === 'Live Events' ? '3,840' : '1,248'}
                  </span>
                  <img
                    src="/images/home/viewers-sparkline.svg"
                    alt=""
                    width={56}
                    height={18}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-[6px] border-r border-white/10 px-[16px]">
                <span className="font-inter text-[12px] font-normal leading-[19.2px] text-[#79839a]">
                  {activeTab === 'Developer API' ? 'Uptime' : 'Resolution'}
                </span>
                <span className="font-sans text-[18px] font-bold leading-[1.6] text-white sm:text-[20px]">
                  {activeTab === 'Developer API' ? '99.99%' : '1080p'}
                </span>
              </div>

              <div className="flex flex-col gap-[6px] pl-[16px]">
                <span className="font-inter text-[12px] font-normal leading-[19.2px] text-[#79839a]">
                  {activeTab === 'Developer API' ? 'Protocol' : 'Bitrate'}
                </span>
                <span className="font-sans text-[18px] font-bold leading-[1.6] text-white sm:text-[20px]">
                  {activeTab === 'Developer API' ? 'SRT / WHIP' : activeTab === 'Live Events' ? '8.4 Mbps' : '6.2 Mbps'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Lifecycle Strip */}
      <div className="w-full border-t border-white/8 bg-[#0a0f1c] px-4 py-[26px] sm:px-8 lg:px-[92px]">
        <div className="mx-auto flex w-full max-w-[1256px] flex-wrap items-center justify-between gap-x-2 gap-y-4">
          {LIFECYCLE_STAGES.map((stage, index) => (
            <div key={stage.label} className="contents">
              <div className="flex min-w-[78px] flex-col items-center gap-[7px]">
                <div className="flex h-[30px] w-[30px] items-center justify-center">
                  <img
                    src={stage.icon}
                    alt=""
                    width={stage.width}
                    height={stage.height}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                </div>
                <span className="font-inter text-[13.5px] font-bold leading-[21.6px] text-white">
                  {stage.label}
                </span>
              </div>

              {index < LIFECYCLE_STAGES.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden min-w-[16px] flex-1 text-center font-inter text-[14px] leading-[22.4px] text-[#79839a] sm:block"
                >
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
