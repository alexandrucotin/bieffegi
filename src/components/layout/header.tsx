'use client';

import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ButtonLink } from '../ui/button';
import { NAVIGATION, phoneHref } from './navigation';

type Props = { cta: string; phone: string };

export function Header({ cta, phone }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  const current = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`) ? ('page' as const) : undefined;

  // While the menu is open the page behind it cannot scroll or take focus.
  useEffect(() => {
    if (!open) return;
    const page = document.querySelectorAll<HTMLElement>('[data-page]');
    const desktop = window.matchMedia('(min-width: 821px)');
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      menuButton.current?.focus();
    };
    const onResize = () => desktop.matches && setOpen(false);

    document.documentElement.style.overflow = 'hidden';
    page.forEach((el) => (el.inert = true));
    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onResize);
    return () => {
      document.documentElement.style.overflow = '';
      page.forEach((el) => (el.inert = false));
      document.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-4 z-20 mx-[clamp(12px,2.4vw,36px)] mb-[-72px] flex h-[72px] items-center justify-between gap-6 rounded-full bg-white pr-2.5 pl-[26px] shadow-float">
        <Link href="/" aria-label="Bieffegi, home" onClick={close} className="flex">
          <Image src="/images/logo.png" alt="" width={54} height={54} priority />
        </Link>
        <nav
          aria-label="Principale"
          className="hidden gap-[clamp(20px,2.5vw,36px)] text-[17px] font-medium whitespace-nowrap desk:flex"
        >
          {NAVIGATION.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={current(href)}
              className="py-2.5 transition-colors duration-200 hover:text-link aria-[current=page]:text-link"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="hidden whitespace-nowrap min-[960px]:block">
          <ButtonLink href="/contatti" className="px-6! py-[13px]! text-[17px]">
            {cta}
          </ButtonLink>
        </div>
        <button
          ref={menuButton}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="inline-flex min-h-[52px] min-w-33 items-center justify-center gap-3 rounded-full bg-brand px-[22px] font-semibold text-white desk:hidden"
        >
          <span aria-hidden className="relative h-2.5 w-[18px]">
            <span className={clsx(BAR, 'top-0', open && 'translate-y-1 rotate-45')} />
            <span className={clsx(BAR, 'bottom-0', open && '-translate-y-1 -rotate-45')} />
          </span>
          {open ? 'Chiudi' : 'Menu'}
        </button>
      </header>

      <nav
        id="mobile-menu"
        aria-label="Menu"
        data-open={open}
        className="menu-panel fixed inset-0 z-19 flex flex-col justify-between gap-8 overflow-y-auto overscroll-contain bg-brand px-page pt-30 pb-8 text-white desk:hidden"
      >
        <div className="flex flex-col gap-1.5">
          {NAVIGATION.map(({ label, href }, i) => (
            <Link
              key={href}
              href={href}
              aria-current={current(href)}
              onClick={close}
              style={{ '--i': i } as CSSProperties}
              className="menu-link block overflow-hidden pt-2 pb-2.5 text-[clamp(38px,11.4vw,72px)] leading-[1.06] font-semibold tracking-[-0.04em] aria-[current=page]:text-sky"
            >
              <span>{label}</span>
            </Link>
          ))}
        </div>
        <div className="menu-foot flex flex-col gap-2">
          <ButtonLink href="/contatti" variant="light" onClick={close} className="py-[18px]!">
            {cta}
          </ButtonLink>
          <a href={phoneHref(phone)} className="py-3 text-center text-xl font-semibold">
            {phone}
          </a>
        </div>
      </nav>
    </>
  );
}

const BAR =
  'absolute inset-x-0 h-0.5 rounded-full bg-current transition-transform duration-450 ease-[cubic-bezier(.76,0,.24,1)]';
