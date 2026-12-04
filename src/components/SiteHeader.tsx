'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrandLockup } from './SiteChrome';
import { getName } from '../lib/store';

const groups = [
  { name: 'Practise', links: [
    ['Question Bank', '/qbank/'],
    ['Grand Tests', '/tests/'],
    ['Previous-year Tests', '/papers/'],
    ['Subject-wise Tests', '/subjects/'],
  ] },
  { name: 'Revise', links: [
    ['Short Notes & Mind Maps', '/notes/'],
    ['Flashcards', '/flashcards/'],
  ] },
  { name: 'Resources', links: [
    ['Study Resources', '/resources/'],
    ['FMGE Guides', '/blog/'],
    ['About MedSetu', '/about/'],
    ['Contact', '/contact/'],
    ['Support MedSetu', '#donate'],
  ] },
];

export function SiteHeader() {
  const [entered, setEntered] = useState(false);
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState('');
  const path = usePathname() || '/';
  useEffect(() => {
    setEntered(!!getName().trim());
    setOpen(false);
    setGroup('');
  }, [path]);

  function close() {
    setOpen(false);
    setGroup('');
  }

  function current(href: string) {
    return path.replace(/\/$/, '') === href.replace(/\/$/, '') ? 'page' : undefined;
  }

  return (
    <header className="no-print sticky top-0 z-40 border-b border-line bg-white">
      <a href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-med-deep">
        Skip to content
      </a>
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-2 px-4 py-2 sm:gap-4 sm:px-6">
        <Link href="/" onClick={close} className="flex shrink-0 items-center gap-2.5" aria-label="MedSetu home">
          <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-med-deep">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M2.5 12h4l2.2-5.5 3.6 10 2.7-4.5h6.5" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <BrandLockup />
        </Link>
        <nav className="ml-auto hidden items-center gap-1 text-sm font-semibold md:flex" aria-label="Main"
          onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setGroup(''); }}
          onKeyDown={(event) => {
            if (event.key !== 'Escape' || !group) return;
            document.getElementById(`nav-${group}`)?.focus();
            setGroup('');
          }}>
          <Link href="/animations/" onClick={close} aria-current={current('/animations/')}
            className={`rounded-lg px-3 py-3 text-med-deep hover:bg-med-soft ${path.startsWith('/animations') ? 'bg-med-soft' : ''}`}>
            Learn with Animations
          </Link>
          {groups.map(({ name, links }) => (
            <div key={name} className="relative">
              <button type="button" id={`nav-${name}`} aria-expanded={group === name} aria-controls={`nav-panel-${name}`}
                onClick={() => setGroup(group === name ? '' : name)}
                className="flex items-center gap-1 rounded-lg px-3 py-3 text-ink hover:bg-med-soft">
                {name}<span className="text-med" aria-hidden="true">⌄</span>
              </button>
              <ul id={`nav-panel-${name}`} hidden={group !== name}
                className="absolute right-0 top-full z-50 min-w-52 rounded-xl border border-line bg-white p-1 shadow-card">
                {links.map(([label, href]) => <li key={href}>
                  <Link href={href} aria-current={current(href)} onClick={close}
                    className="block rounded-md px-3 py-3 text-ink hover:bg-med-soft aria-[current=page]:bg-med-soft">
                    {label}
                  </Link>
                </li>)}
              </ul>
            </div>
          ))}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2 md:ml-0">
          {!entered && <Link href="/start/" onClick={close}
            className="rounded-lg bg-med-deep px-3 py-3 text-sm font-semibold text-white hover:bg-med sm:px-4">
            <span className="max-[360px]:hidden">Start studying</span>
            <span className="hidden max-[360px]:inline">Start</span>
          </Link>}
          <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-nav"
            className="flex h-11 w-11 items-center justify-center rounded-lg text-med-deep hover:bg-med-soft md:hidden">
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      <nav id="mobile-nav" hidden={!open} className="max-h-[75dvh] overflow-y-auto border-t border-line px-4 py-3 md:hidden" aria-label="Main">
        <Link href="/animations/" onClick={close} aria-current={current('/animations/')}
          className="block rounded-lg bg-med-soft px-3 py-3 font-bold text-med-deep">Learn with Animations</Link>
        {groups.map(({ name, links }) => (
          <div key={name} className="mt-3 border-t border-line pt-2">
            <p className="px-3 py-1 text-sm font-bold text-inksoft">{name}</p>
            <ul className="grid grid-cols-2 gap-1">
              {links.map(([label, href]) => <li key={href}>
                <Link href={href} onClick={close} aria-current={current(href)}
                  className="block rounded-lg px-3 py-3 text-sm font-semibold text-ink hover:bg-med-soft aria-[current=page]:bg-med-soft">
                  {label}
                </Link>
              </li>)}
            </ul>
          </div>
        ))}
      </nav>
    </header>
  );
}
