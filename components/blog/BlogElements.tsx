import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

/* Reusable building blocks for long-form blog articles. Server components only. */

export function SectionHeading({ id, number, children }: { id: string; number?: number; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="scroll-mt-36 pt-4 font-['Space_Grotesk'] text-2xl font-bold leading-tight tracking-tight text-slate-950 sm:text-3xl"
    >
      {number !== undefined && <span className="mr-3 text-violet-600">{String(number).padStart(2, '0')}</span>}
      {children}
    </h2>
  );
}

export function SubHeading({ children }: { children: ReactNode }) {
  return <h3 className="pt-2 font-['Space_Grotesk'] text-xl font-bold text-slate-950">{children}</h3>;
}

export function P({ children }: { children: ReactNode }) {
  return <p className="text-base leading-relaxed text-slate-600 sm:text-[17px]">{children}</p>;
}

export function BulletList({ items, ordered = false }: { items: ReactNode[]; ordered?: boolean }) {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <Tag className={`flex flex-col gap-2 pl-6 text-base leading-relaxed text-slate-600 sm:text-[17px] ${ordered ? 'list-decimal' : 'list-disc'} marker:text-violet-600`}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </Tag>
  );
}

export function DataTable({ headers, rows, caption }: { headers: string[]; rows: string[][]; caption?: string }) {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
      <table className="w-full min-w-[560px] border-collapse text-left text-sm sm:text-[15px]">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead className="bg-slate-950 text-white">
          <tr>
            {headers.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-['Space_Grotesk'] font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className="border-t border-slate-200 odd:bg-white even:bg-slate-50">
              {row.map((cell, c) => (
                <td key={c} className={`px-4 py-3 align-top ${c === 0 ? 'font-semibold text-slate-900' : 'text-slate-600'}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Short, quotable answer block (written for answer engines and skimmers). */
export function DirectAnswer({ children }: { children: ReactNode }) {
  return (
    <aside className="rounded-xl border-l-4 border-violet-600 bg-violet-50 px-5 py-4">
      <p className="mb-1 font-['Space_Grotesk'] text-xs font-bold uppercase tracking-widest text-violet-700">In short</p>
      <p className="text-base leading-relaxed text-slate-800">{children}</p>
    </aside>
  );
}

export function Figure({ src, alt, caption, priority = false }: { src: StaticImageData; alt: string; caption?: string; priority?: boolean }) {
  return (
    <figure className="flex flex-col gap-3">
      <div className="overflow-hidden rounded-xl border border-slate-200 shadow-md">
        <Image src={src} alt={alt} priority={priority} sizes="(min-width: 1024px) 760px, 100vw" className="h-auto w-full" />
      </div>
      {caption && <figcaption className="text-center text-sm text-slate-500">{caption}</figcaption>}
    </figure>
  );
}

export function InlineLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-semibold text-violet-700 underline decoration-violet-300 underline-offset-4 transition-colors hover:text-violet-900 hover:decoration-violet-600">
      {children}
    </Link>
  );
}

export type FaqItem = { question: string; answer: string };

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="flex flex-col divide-y divide-slate-200 rounded-xl border border-slate-200">
      {items.map((item, i) => (
        <details key={item.question} className="group px-5 py-4 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-['Space_Grotesk'] text-base font-semibold text-slate-950 sm:text-lg">
            <span>
              {i + 1}. {item.question}
            </span>
            <span aria-hidden className="mt-0.5 shrink-0 text-xl leading-none text-violet-600 transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="pt-3 text-base leading-relaxed text-slate-600">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

export type TocItem = { id: string; title: string };

export function TableOfContents({ items }: { items: TocItem[] }) {
  return (
    <nav aria-label="Table of contents" className="flex flex-col gap-3">
      <p className="font-['Space_Grotesk'] text-xs font-bold uppercase tracking-widest text-slate-500">On this page</p>
      <ol className="flex flex-col gap-2 border-l border-slate-200">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="-ml-px block border-l-2 border-transparent py-0.5 pl-4 text-sm leading-snug text-slate-600 transition-colors hover:border-violet-600 hover:text-slate-950"
            >
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
