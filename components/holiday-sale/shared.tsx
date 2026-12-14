import type { ReactNode } from 'react';
import { Poppins } from 'next/font/google';

export const IMG = '/images/holiday-sale-landing';

/** Display face for headings (Figma uses Poppins); body text stays Inter. */
export const poppins = Poppins({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-poppins',
});

export const display = 'font-[family-name:var(--font-poppins)]';

/** 1136px content column (Figma: 152px gutters on a 1440 frame). */
export const container = 'mx-auto w-full max-w-[1168px] px-4 sm:px-6 lg:px-4';

export const gradientBtn =
  'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-[0_10px_30px_-10px_rgba(124,58,237,0.9)] transition hover:brightness-110';

export const card = 'rounded-2xl border border-white/10 bg-[#111729]/85 backdrop-blur-sm';

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-xs font-semibold uppercase leading-4 tracking-[0.18em] text-indigo-300 ${className}`}>
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
  id,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  center?: boolean;
  id?: string;
}) {
  return (
    <div className={`flex max-w-[600px] flex-col gap-4 ${center ? 'mx-auto items-center text-center' : ''}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className={`${display} text-[28px] font-bold leading-[1.2] tracking-[-0.01em] text-white sm:text-[34px]`}
      >
        {title}
      </h2>
      {subtitle && <p className="text-base leading-6 text-slate-300">{subtitle}</p>}
    </div>
  );
}
