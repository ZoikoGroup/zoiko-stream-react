'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type FocusEvent, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import { ACCENT_TEXT, MegaMenuPanel, MenuLink, UtilityMenuPanel } from './MenuPanels';
import { MAIN_MENUS, SIGN_IN_URL, UTILITY_LINKS, UTILITY_MENUS } from './navigation';

const CLOSE_DELAY_MS = 120;

function StatusDot() {
  return <span aria-hidden className="size-[7px] shrink-0 rounded-[3.5px] bg-[#1fae6b]" />;
}

export default function Header() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };

  const open = (name: string) => {
    cancelClose();
    setOpenMenu(name);
  };

  const close = () => {
    cancelClose();
    setOpenMenu(null);
  };

  const closeSoon = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenMenu(null), CLOSE_DELAY_MS);
  };

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileSection(null);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  // Shared by every dropdown trigger. The panel is rendered inside the same element,
  // so moving the pointer or keyboard focus into it keeps the menu open.
  const menuHandlers = (name: string) => ({
    onMouseEnter: () => open(name),
    onMouseLeave: closeSoon,
    onBlur: (event: FocusEvent<HTMLElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget)) closeSoon();
    },
  });

  return (
    <header className="sticky top-0 z-30 w-full bg-white font-inter">
      <meta name="google-site-verification" content="_8lcZUHsZF0-b1c7mQchWFb-OZD8w1VjmuSqvTYuC3Q" />

      {/* Top Utility Bar */}
      <div className="hidden w-full border-b border-[#e7e9ee] bg-[#f1f3f7] lg:block">
        <nav
          aria-label="Utility"
          className="mx-auto flex h-[38px] max-w-[1320px] items-center justify-end gap-[26px] px-8 text-[13.5px] font-normal leading-[21.6px] text-[#5b6472]"
        >
          {UTILITY_MENUS.map((menu) => {
            const isOpen = openMenu === menu.name;
            return (
              <div key={menu.name} className="relative flex h-full items-center" {...menuHandlers(menu.name)}>
                <Link
                  href={menu.href}
                  onFocus={() => open(menu.name)}
                  onClick={close}
                  aria-expanded={isOpen}
                  className={`flex h-full items-center gap-[6px] transition-colors ${
                    isOpen ? 'text-[#171b22]' : 'hover:text-[#171b22]'
                  }`}
                >
                  <span>{menu.name}</span>
                  <img
                    src="/images/header/chevron-down-utility.svg"
                    alt=""
                    width={11}
                    height={11}
                    aria-hidden
                    className={`shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </Link>
                {isOpen && <UtilityMenuPanel menu={menu} onNavigate={close} />}
              </div>
            );
          })}

          {UTILITY_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="flex items-center gap-[11px] transition-colors hover:text-[#171b22]"
            >
              {link.status && <StatusDot />}
              <span>{link.name}</span>
            </Link>
          ))}

          <span aria-hidden className="h-[14px] w-px shrink-0 bg-[#e7e9ee]" />

          <Link href={SIGN_IN_URL} className="transition-colors hover:text-[#171b22]">
            Sign In
          </Link>
        </nav>
      </div>

      {/* Main Navigation Bar */}
      <div className="w-full border-b border-[#e7e9ee] bg-white">
        <div className="mx-auto flex h-[78px] max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-8 lg:gap-[28px]">
          <Link
            href="/"
            onClick={closeMobile}
            aria-label="ZoikoStream home"
            className="relative h-[52px] w-[145px] shrink-0 overflow-hidden"
          >
            <img
              src="/images/header/zoikostream-logo.png"
              alt="ZoikoStream"
              className="absolute left-[-2.24%] top-0 h-full w-[102.3%] max-w-none object-contain"
            />
          </Link>

          <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-[2px] lg:flex">
            {MAIN_MENUS.map((menu) => {
              const isOpen = openMenu === menu.name;
              return (
                <div key={menu.name} className="flex h-[78px] items-center" {...menuHandlers(menu.name)}>
                  <Link
                    href={menu.href}
                    onFocus={() => open(menu.name)}
                    onClick={close}
                    aria-expanded={isOpen}
                    className={`flex min-h-[44px] items-center gap-[6px] whitespace-nowrap rounded-[8px] px-[14px] py-[12.5px] text-[15px] font-medium leading-normal text-[#171b22] transition-colors focus:outline-none ${
                      isOpen ? 'bg-[#f1f3f7]' : 'hover:bg-[#f1f3f7]/70'
                    }`}
                  >
                    <span>{menu.name}</span>
                    <img
                      src="/images/header/chevron-down-nav.svg"
                      alt=""
                      width={10}
                      height={10}
                      aria-hidden
                      className={`shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </Link>
                  {isOpen && <MegaMenuPanel menu={menu} onNavigate={close} />}
                </div>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-[12px] lg:flex">
            <Link
              href="/talk-to-an-expert"
              className="inline-flex min-h-[46px] items-center justify-center whitespace-nowrap rounded-[10px] border border-[#d7dce4] bg-white px-[22px] pb-[11.69px] pt-[11.5px] text-[14.5px] font-semibold leading-[1.6] text-[#171b22] transition-colors hover:bg-slate-50"
            >
              Talk to an Expert
            </Link>
            <Link
              href="/start-building"
              className="inline-flex min-h-[46px] items-center justify-center gap-[8px] whitespace-nowrap rounded-[10px] border border-transparent bg-gradient-to-r from-[#2fe0d0] to-[#4c86ff] px-[22px] py-[12px] text-[14.5px] font-semibold leading-[1.6] text-[#04141a] transition-opacity hover:opacity-95"
            >
              <span>Start Building</span>
              <img
                src="/images/header/arrow-up-right-dark.svg"
                alt=""
                width={14}
                height={14}
                aria-hidden
                className="shrink-0"
              />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => (mobileOpen ? closeMobile() : setMobileOpen(true))}
            className="rounded-lg p-2 text-[#171b22] hover:bg-[#f1f3f7] lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-78px)] overflow-y-auto border-b border-[#e7e9ee] bg-white px-4 pb-6 sm:px-8 lg:hidden">
          <nav aria-label="Mobile">
            {MAIN_MENUS.map((menu) => (
              <MobileSection
                key={menu.name}
                name={menu.name}
                href={menu.href}
                expanded={mobileSection === menu.name}
                onToggle={() => setMobileSection(mobileSection === menu.name ? null : menu.name)}
                onNavigate={closeMobile}
              >
                {menu.columns.map((column) => (
                  <div key={column.title}>
                    <p className={`text-[12px] font-bold uppercase tracking-[0.08em] ${ACCENT_TEXT[column.accent]}`}>
                      {column.title}
                    </p>
                    <ul className="mt-3 space-y-3">
                      {column.items.map((item) => (
                        <li key={item.title}>
                          <MenuLink item={item} accent={column.accent} compact onNavigate={closeMobile} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </MobileSection>
            ))}
            {UTILITY_MENUS.map((menu) => (
              <MobileSection
                key={menu.name}
                name={menu.name}
                href={menu.href}
                expanded={mobileSection === menu.name}
                onToggle={() => setMobileSection(mobileSection === menu.name ? null : menu.name)}
                onNavigate={closeMobile}
              >
                <ul className="space-y-3">
                  {menu.items.map((item) => (
                    <li key={item.title}>
                      <MenuLink item={item} accent={menu.accent} compact onNavigate={closeMobile} />
                    </li>
                  ))}
                </ul>
              </MobileSection>
            ))}
            {UTILITY_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={closeMobile}
                className="flex items-center gap-2 border-b border-[#e7e9ee] py-3.5 text-base font-semibold text-[#171b22]"
              >
                {link.status && <StatusDot />}
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-3 text-center text-[15px] font-semibold">
            <Link
              href="/start-building"
              onClick={closeMobile}
              className="flex items-center justify-center gap-2 rounded-[10px] bg-gradient-to-r from-[#2fe0d0] to-[#4c86ff] py-3 font-semibold text-[#04141a]"
            >
              <span>Start Building</span>
              <img
                src="/images/header/arrow-up-right-dark.svg"
                alt=""
                width={14}
                height={14}
                aria-hidden
              />
            </Link>
            <Link
              href="/talk-to-an-expert"
              onClick={closeMobile}
              className="rounded-[10px] border border-[#d7dce4] bg-white py-3 text-[#171b22]"
            >
              Talk to an Expert
            </Link>
            <Link href={SIGN_IN_URL} onClick={closeMobile} className="py-2 text-[#5b6472]">
              Sign In
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function MobileSection({
  name,
  href,
  expanded,
  onToggle,
  onNavigate,
  children,
}: {
  name: string;
  href: string;
  expanded: boolean;
  onToggle: () => void;
  onNavigate: () => void;
  children: ReactNode;
}) {
  return (
    <div className="border-b border-[#e7e9ee]">
      <div className="flex items-center justify-between">
        <Link
          href={href}
          onClick={onNavigate}
          className="py-3.5 text-base font-semibold text-[#171b22]"
        >
          {name}
        </Link>
        <button
          type="button"
          onClick={onToggle}
          aria-label={`Toggle ${name} submenu`}
          aria-expanded={expanded}
          className="p-3 text-[#5b6472]"
        >
          <img
            src="/images/header/chevron-down-nav.svg"
            alt=""
            width={10}
            height={10}
            aria-hidden
            className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
          />
        </button>
      </div>
      {expanded && <div className="space-y-6 pb-5 pt-1">{children}</div>}
    </div>
  );
}
