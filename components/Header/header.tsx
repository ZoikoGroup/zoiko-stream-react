'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState, type FocusEvent, type ReactNode } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { ACCENT_TEXT, MegaMenuPanel, MenuLink, UtilityMenuPanel } from './MenuPanels';
import { MAIN_MENUS, SIGN_IN_URL, UTILITY_LINKS, UTILITY_MENUS } from './navigation';

const CLOSE_DELAY_MS = 120;

function StatusDot() {
  return <span aria-hidden className="size-[11px] rounded-full bg-[#00d84a]" />;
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
    <header className="sticky top-0 z-30 w-full border-b border-slate-200 bg-white font-inter lg:border-b-0 lg:shadow-[0_8px_24px_rgba(2,10,40,0.08)] dark:border-gray-800 dark:bg-gray-900">
      <meta name="google-site-verification" content="_8lcZUHsZF0-b1c7mQchWFb-OZD8w1VjmuSqvTYuC3Q" />

      {/* Utility bar */}
      <div className="hidden bg-[#ebeff8] lg:block dark:bg-gray-800">
        <nav
          aria-label="Utility"
          className="mx-auto flex h-10 max-w-[1600px] items-center justify-end gap-7 px-6 text-[14px] font-medium text-[#0a1433] 2xl:gap-9 2xl:px-8 dark:text-gray-200"
        >
          {UTILITY_MENUS.map((menu) => {
            const isOpen = openMenu === menu.name;
            return (
              <div key={menu.name} className="relative h-full" {...menuHandlers(menu.name)}>
                <Link
                  href={menu.href}
                  onFocus={() => open(menu.name)}
                  onClick={close}
                  aria-expanded={isOpen}
                  className={`flex h-full items-center gap-1.5 border-y-[3px] border-t-transparent transition-colors ${
                    isOpen
                      ? 'border-b-[#01d7e7] text-[#00707f] dark:text-cyan-300'
                      : 'border-b-transparent hover:text-[#00707f] dark:hover:text-cyan-300'
                  }`}
                >
                  {menu.name}
                  <ChevronDown
                    aria-hidden
                    strokeWidth={2.5}
                    className={`size-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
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
              className="flex items-center gap-1.5 transition-colors hover:text-[#00707f] dark:hover:text-cyan-300"
            >
              {link.status && <StatusDot />}
              {link.name}
            </Link>
          ))}
          <span aria-hidden className="h-3.5 w-px bg-current" />
          <Link href={SIGN_IN_URL} className="transition-colors hover:text-[#00707f] dark:hover:text-cyan-300">
            Sign In
          </Link>
        </nav>
      </div>

      {/* Main bar */}
      <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-8 lg:h-[88px] lg:px-6 2xl:pl-[77px] 2xl:pr-8">
        <Link href="/" onClick={closeMobile} className="shrink-0">
          <Image
            src="/images/zoikostream-logo-preview.png"
            alt="Zoiko Stream"
            width={296}
            height={66}
            priority
            className="block h-[56px] w-auto object-contain lg:h-[48px] xl:h-[60px] 2xl:h-[70px] dark:hidden"
          />
          <Image
            src="/images/ZoikoStream_Logo_DarkBG_PNG.png"
            alt="Zoiko Stream"
            width={296}
            height={66}
            priority
            className="hidden h-[56px] w-auto object-contain lg:h-[48px] xl:h-[60px] 2xl:h-[70px] dark:block"
          />
        </Link>

        <nav aria-label="Main" className="hidden h-full gap-4 lg:flex xl:gap-7 2xl:gap-12">
          {MAIN_MENUS.map((menu) => {
            const isOpen = openMenu === menu.name;
            return (
              <div key={menu.name} className="h-full" {...menuHandlers(menu.name)}>
                <Link
                  href={menu.href}
                  onFocus={() => open(menu.name)}
                  onClick={close}
                  aria-expanded={isOpen}
                  className={`flex h-full items-center gap-1.5 whitespace-nowrap border-y-4 border-t-transparent text-[13px] font-semibold transition-colors xl:text-[15px] 2xl:text-[18px] ${
                    isOpen
                      ? 'border-b-[#01d7e7] text-[#00707f] dark:text-cyan-300'
                      : 'border-b-transparent text-[#0a1433] hover:text-[#00707f] dark:text-gray-100 dark:hover:text-cyan-300'
                  }`}
                >
                  {menu.name}
                  <ChevronDown
                    aria-hidden
                    strokeWidth={2.5}
                    className={`size-3.5 transition-transform 2xl:size-4 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </Link>
                {isOpen && <MegaMenuPanel menu={menu} onNavigate={close} />}
              </div>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 text-[13px] lg:flex xl:gap-3 xl:text-[15px] 2xl:gap-[19px] 2xl:text-[17px]">
          <Link
            href="/talk-to-an-expert"
            className="flex h-[38px] items-center whitespace-nowrap rounded-[10px] border border-[#0a1433] px-3 font-semibold text-[#0a1433] transition-colors hover:bg-[#0a1433] hover:text-white xl:h-[45px] xl:px-4 2xl:px-6 dark:border-gray-200 dark:text-gray-100 dark:hover:bg-white dark:hover:text-[#0a1433]"
          >
            Talk to an Expert
          </Link>
          <Link
            href="/start-building"
            className="flex h-[38px] items-center gap-1.5 whitespace-nowrap rounded-[10px] bg-[#01f3ff] px-3 font-bold text-[#050b28] transition-colors hover:bg-[#7af8ff] xl:h-[45px] xl:px-4 2xl:gap-2 2xl:px-6"
          >
            Start Building
            <ArrowUpRight aria-hidden className="size-4 xl:size-5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => (mobileOpen ? closeMobile() : setMobileOpen(true))}
          className="p-2 text-[#0a1433] lg:hidden dark:text-gray-200"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-slate-200 px-4 pb-6 sm:px-8 lg:hidden dark:border-gray-800">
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
                className="flex items-center gap-2 border-b border-slate-100 py-3.5 text-base font-semibold text-[#0a1433] dark:border-gray-800 dark:text-gray-100"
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
              className="flex items-center justify-center gap-2 rounded-[10px] bg-[#01f3ff] py-3 font-bold text-[#050b28]"
            >
              Start Building
              <ArrowUpRight aria-hidden className="size-5" />
            </Link>
            <Link
              href="/talk-to-an-expert"
              onClick={closeMobile}
              className="rounded-[10px] border border-[#0a1433] py-3 text-[#0a1433] dark:border-gray-200 dark:text-gray-100"
            >
              Talk to an Expert
            </Link>
            <Link href={SIGN_IN_URL} onClick={closeMobile} className="py-2 text-[#0a1433] dark:text-gray-100">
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
    <div className="border-b border-slate-100 dark:border-gray-800">
      <div className="flex items-center justify-between">
        <Link
          href={href}
          onClick={onNavigate}
          className="py-3.5 text-base font-semibold text-[#0a1433] dark:text-gray-100"
        >
          {name}
        </Link>
        <button
          type="button"
          onClick={onToggle}
          aria-label={`Toggle ${name} submenu`}
          aria-expanded={expanded}
          className="p-3 text-[#0a1433] dark:text-gray-200"
        >
          <ChevronDown aria-hidden className={`size-5 transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>
      </div>
      {expanded && <div className="space-y-6 pb-5 pt-1">{children}</div>}
    </div>
  );
}
