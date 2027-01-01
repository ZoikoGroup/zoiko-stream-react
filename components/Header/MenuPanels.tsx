import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Accent, MainMenu, NavItem, PromoCard, UtilityMenu } from './navigation';

export const ACCENT_TEXT: Record<Accent, string> = {
  teal: 'text-[#00707f] dark:text-cyan-300',
  violet: 'text-[#5b35d0] dark:text-violet-300',
  pink: 'text-[#b5177b] dark:text-pink-300',
};

const ACCENT_TILE: Record<Accent, string> = {
  teal: 'bg-[#d9f7fb] text-[#00707f] dark:bg-cyan-950 dark:text-cyan-300',
  violet: 'bg-[#e9e3ff] text-[#5b35d0] dark:bg-violet-950 dark:text-violet-300',
  pink: 'bg-[#ffe1f3] text-[#b5177b] dark:bg-pink-950 dark:text-pink-300',
};

const PANEL_BASE =
  'absolute top-full z-50 bg-white font-inter shadow-[0_24px_48px_rgba(2,10,40,0.28)] transition-[opacity,translate] duration-200 ease-out starting:-translate-y-2 starting:opacity-0 motion-reduce:transition-none dark:bg-gray-900';

export function MenuLink({
  item,
  accent,
  compact = false,
  onNavigate,
}: {
  item: NavItem;
  accent: Accent;
  compact?: boolean;
  onNavigate: () => void;
}) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={`group flex items-center rounded-xl text-[#0a1433] outline-none focus-visible:ring-2 focus-visible:ring-[#00707f] dark:text-gray-100 ${
        compact ? 'gap-3 text-[15px]' : 'gap-3 text-[14px] xl:gap-3.5 xl:text-[16px]'
      } ${item.bold ? 'font-bold' : 'font-medium'}`}
    >
      <span
        className={`flex shrink-0 items-center justify-center ${ACCENT_TILE[accent]} ${
          compact ? 'size-[34px] rounded-lg' : 'size-9 rounded-[10px] xl:size-[42px]'
        }`}
      >
        <Icon aria-hidden className={compact ? 'size-[18px]' : 'size-5 xl:size-[22px]'} strokeWidth={1.75} />
      </span>
      <span className="decoration-2 underline-offset-4 group-hover:underline">{item.title}</span>
    </Link>
  );
}

function Promo({ card, onNavigate }: { card: PromoCard; onNavigate: () => void }) {
  if (card.layout === 'banner') {
    return (
      <div className="relative flex min-h-[250px] items-center overflow-hidden rounded-[20px] bg-[#0a1440]">
        <Image src={card.image} alt="" fill sizes="742px" className="object-cover object-right" />
        <div aria-hidden className="absolute inset-0 bg-linear-to-r from-[#0a1440] from-30% to-transparent to-75%" />
        <div className="relative max-w-[270px] p-[26px] xl:max-w-[340px]">
          <p className="text-[24px] font-bold leading-tight text-white xl:text-[28px]">{card.title}</p>
          <p className="mt-3 text-[15px] leading-6 text-[#d5def5] xl:text-[16px]">{card.description}</p>
          <Link
            href={card.href}
            onClick={onNavigate}
            className="mt-4 inline-flex h-11 items-center gap-2 rounded-[10px] bg-[#01f3ff] px-5 text-[15px] font-bold text-[#050b28] transition-colors hover:bg-[#7af8ff]"
          >
            {card.cta}
            <ArrowRight aria-hidden className="size-[18px]" />
          </Link>
        </div>
      </div>
    );
  }

  const split = card.layout === 'split';

  return (
    <div
      className={`relative flex min-h-[304px] flex-col justify-end overflow-hidden rounded-[20px] ${
        split ? 'bg-[#050b28]' : 'bg-[#0a1440]'
      }`}
    >
      <div className={`absolute inset-x-0 top-0 ${split ? 'h-[160px]' : 'h-[216px]'}`}>
        <Image src={card.image} alt="" fill sizes="400px" className="object-cover object-top" />
        {!split && (
          <div aria-hidden className="absolute inset-0 bg-linear-to-b from-transparent from-50% to-[#0a1440]" />
        )}
      </div>
      <div className="relative p-[26px]">
        <p className="max-w-[250px] text-[19px] font-bold leading-[27px] text-white xl:text-[21px]">{card.title}</p>
        {card.description && (
          <p className="mt-1.5 max-w-[310px] text-[14px] leading-[21px] text-[#d5def5] xl:text-[15px]">
            {card.description}
          </p>
        )}
        <Link
          href={card.href}
          onClick={onNavigate}
          className="mt-2.5 inline-flex items-center gap-2 text-[15px] font-bold text-[#01f3ff] hover:underline"
        >
          {card.cta}
          <ArrowRight aria-hidden className="size-[18px]" />
        </Link>
      </div>
    </div>
  );
}

/** Full-width panel under the main navigation bar; positioned against the sticky <header>. */
export function MegaMenuPanel({ menu, onNavigate }: { menu: MainMenu; onNavigate: () => void }) {
  return (
    <div
      className={`${PANEL_BASE} inset-x-0 mx-auto max-h-[calc(100vh-136px)] w-[calc(100%-2rem)] max-w-[1536px] overflow-y-auto rounded-b-[24px] 2xl:w-[calc(100%-4rem)]`}
    >
      <div
        className={`grid gap-x-5 p-6 2xl:p-7 2xl:pl-[45px] ${
          menu.columns.length === 2
            ? 'grid-cols-[1fr_1fr_minmax(0,2.1fr)]'
            : 'grid-cols-[repeat(3,minmax(0,1fr))_260px] xl:grid-cols-[repeat(3,minmax(0,1fr))_320px] 2xl:grid-cols-[repeat(3,minmax(0,1fr))_400px]'
        }`}
      >
        {menu.columns.map((column) => (
          <section key={column.title} className="pt-2.5">
            <h2 className={`text-[13px] font-bold uppercase tracking-[0.08em] ${ACCENT_TEXT[column.accent]}`}>
              {column.title}
            </h2>
            <ul className="mt-[22px] space-y-[18px]">
              {column.items.map((item) => (
                <li key={item.title}>
                  <MenuLink item={item} accent={column.accent} onNavigate={onNavigate} />
                </li>
              ))}
            </ul>
          </section>
        ))}
        <Promo card={menu.card} onNavigate={onNavigate} />
      </div>
    </div>
  );
}

/** Compact panel under the utility bar; positioned against its trigger. */
export function UtilityMenuPanel({ menu, onNavigate }: { menu: UtilityMenu; onNavigate: () => void }) {
  return (
    <div className={`${PANEL_BASE} ${menu.panelClassName} w-[578px] overflow-hidden rounded-b-[20px]`}>
      <div className="relative h-[160px]">
        <Image src={menu.image} alt="" fill sizes="578px" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-linear-to-r from-[#0a1440]/80 to-[#0a1440]/5" />
        <p className="absolute bottom-6 left-6 text-[21px] font-bold text-white">{menu.name}</p>
      </div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-5 px-5 pb-9 pt-4">
        {menu.items.map((item) => (
          <li key={item.title}>
            <MenuLink item={item} accent={menu.accent} compact onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
    </div>
  );
}
