'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo } from 'react';

const gradients = [
  'linear-gradient(135deg, rgba(255, 202, 99, 0.12), rgba(255, 124, 76, 0.08))',
  'linear-gradient(135deg, rgba(62, 113, 255, 0.13), rgba(110, 76, 255, 0.07))',
  'linear-gradient(135deg, rgba(76, 255, 195, 0.1), rgba(76, 160, 255, 0.06))'
];

export default function NewsCard({ article, accentIndex }) {
  const gradient = useMemo(() => gradients[accentIndex % gradients.length], [accentIndex]);

  return (
    <Link
      href={article.href}
      className="group flex flex-col justify-between gap-6 rounded-3xl border border-[color:var(--border)] p-6 transition duration-300 ease-out hover:-translate-y-2 hover:border-[color:var(--accent-soft)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.3)]"
      style={{ background: gradient }}
    >
      <article className="flex min-h-[280px] flex-1 flex-col">
        <header className="mb-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--accent-soft)] bg-[color:var(--surface)]/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--accent)]">
            {article.category}
          </span>
        </header>
        <div className="relative mb-4 h-48 w-full overflow-hidden rounded-2xl">
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(min-width: 1024px) 400px, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(9,12,25,0.75)] via-transparent to-transparent" />
          <p className="absolute bottom-3 left-3 text-sm font-medium text-[color:var(--text-secondary)]">
            {article.location}
          </p>
        </div>
        <h3 className="text-2xl font-semibold leading-snug text-[color:var(--text-primary)] text-shadow">
          {article.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-[color:var(--text-secondary)]">
          {article.summary}
        </p>
      </article>
      <div className="flex items-center justify-between text-sm font-medium text-[color:var(--accent)]">
        <span>{article.time}</span>
        <span className="transition duration-300 group-hover:translate-x-1">Толығырақ →</span>
      </div>
    </Link>
  );
}
