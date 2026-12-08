'use client'

import { useEffect, useId, useRef, useState } from 'react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import type { NavDict } from '@/lib/i18n/types'
import type { Locale } from '@/lib/routes'
import { getPublicSlug } from '@/lib/routes'
import { LanguageToggle } from './LanguageToggle'
import { Button } from './Button'
import { cn } from '@/lib/cn'

interface NavigationProps {
  locale: Locale
  nav: NavDict
}

export function Navigation({ locale, nav }: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [specialtiesOpen, setSpecialtiesOpen] = useState(false)
  const pathname = usePathname()
  const specialtiesRef = useRef<HTMLLIElement>(null)
  const specialtiesButtonRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  const links = [
    { key: 'home', label: nav.home, href: `/${locale}` },
    { key: 'about', label: nav.about, href: `/${locale}/${getPublicSlug(locale, 'about')}` },
    { key: 'how-i-help', label: nav.howIHelp, href: `/${locale}/${getPublicSlug(locale, 'how-i-help')}` },
    { key: 'my-specialties', label: nav.mySpecialties, href: `/${locale}/${getPublicSlug(locale, 'my-specialties')}` },
    { key: 'faq', label: nav.faq, href: `/${locale}/faq` },
    { key: 'blog', label: nav.blog, href: `/${locale}/blog` },
    { key: 'contact', label: nav.contact, href: `/${locale}/contact` },
  ]

  const specialtiesHref = `/${locale}/${getPublicSlug(locale, 'my-specialties')}`

  // Anchors match the `id` on each card in app/[locale]/my-specialties/page.tsx.
  const specialtyLinks = [
    { key: 'expats', label: nav.specialties.expats },
    { key: 'burnout', label: nav.specialties.burnout },
    { key: 'parenting', label: nav.specialties.parenting },
  ].map(({ key, label }) => ({ key, label, href: `${specialtiesHref}#${key}` }))

  const isActive = (key: string, href: string) =>
    key === 'home' ? pathname === href : pathname.startsWith(href)

  // Close the dropdown on outside click and on Escape. Escape also returns
  // focus to the toggle, which is what keyboard users expect from a disclosure.
  useEffect(() => {
    if (!specialtiesOpen) return

    function onPointerDown(event: PointerEvent) {
      if (!specialtiesRef.current?.contains(event.target as Node)) {
        setSpecialtiesOpen(false)
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setSpecialtiesOpen(false)
        specialtiesButtonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [specialtiesOpen])

  const linkClasses = (active: boolean) =>
    cn(
      'px-3 py-2 rounded-md text-sm font-medium transition-colors',
      active
        ? 'text-sage bg-sage-light'
        : 'text-charcoal hover:text-sage hover:bg-sage-light'
    )

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <nav
        className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16"
        aria-label={nav.mainNavigation}
      >
        {/* Logo */}
        <a href={`/${locale}`} className="shrink-0" aria-label={nav.home}>
          <Image
            src="/logo.svg"
            alt="Sarah Cousin Roshay"
            width={140}
            height={40}
            priority
            className="h-9 w-auto"
          />
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1" role="list">
          {links.map(({ key, label, href }) => {
            const active = isActive(key, href)

            if (key !== 'my-specialties') {
              return (
                <li key={key}>
                  <a
                    href={href}
                    className={linkClasses(active)}
                    aria-current={active ? 'page' : undefined}
                  >
                    {label}
                  </a>
                </li>
              )
            }

            // APG "Disclosure Navigation with Top-Level Links": the parent stays
            // a real link to the page, and a separate button opens the submenu.
            // Collapsing the two would make the page itself unreachable.
            //
            // Click-only, deliberately — no open-on-hover. Hover-to-open plus a
            // toggling button fight each other: the pointer reaching the chevron
            // has already opened the panel, so the click that follows closes it
            // and the button reads as broken. One interaction, identical with
            // mouse, touch and keyboard, is worth more than hover convenience.
            return (
              <li
                key={key}
                ref={specialtiesRef}
                className="relative"
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                    setSpecialtiesOpen(false)
                  }
                }}
              >
                <div className="flex items-center">
                  <a
                    href={href}
                    className={cn(linkClasses(active), 'pr-1')}
                    aria-current={active ? 'page' : undefined}
                  >
                    {label}
                  </a>
                  <button
                    ref={specialtiesButtonRef}
                    type="button"
                    aria-expanded={specialtiesOpen}
                    aria-controls={panelId}
                    aria-label={nav.toggleSpecialties}
                    onClick={() => setSpecialtiesOpen((o) => !o)}
                    className="p-1 rounded-md text-charcoal hover:text-sage hover:bg-sage-light transition-colors"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      aria-hidden="true"
                      className={cn('transition-transform', specialtiesOpen && 'rotate-180')}
                    >
                      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>

                {/* `pt-2` rather than `mt-2`: the spacing belongs inside the
                    wrapper so the gap counts as part of the panel for the
                    outside-click check, not as dead space that dismisses it. */}
                <div
                  id={panelId}
                  hidden={!specialtiesOpen}
                  className="absolute left-0 top-full pt-2"
                >
                  <ul
                    className="min-w-60 rounded-xl border border-border bg-white shadow-lg py-2"
                    role="list"
                  >
                    {specialtyLinks.map((item) => (
                      <li key={item.key}>
                        <a
                          href={item.href}
                          onClick={() => setSpecialtiesOpen(false)}
                          className="block px-4 py-2 text-sm text-charcoal hover:text-sage hover:bg-sage-light transition-colors"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            )
          })}
        </ul>

        {/* Right: language toggle + CTA */}
        <div className="hidden md:flex items-center gap-3">
          <LanguageToggle
            currentLocale={locale}
            label={{ en: 'English', fr: 'Français' }}
          />
          <Button
            href={`/${locale}/contact`}
            variant="primary"
            size="sm"
          >
            {nav.bookCall}
          </Button>
        </div>

        {/* Mobile: language toggle + hamburger */}
        <div className="flex md:hidden items-center gap-2">
          <LanguageToggle
            currentLocale={locale}
            label={{ en: 'English', fr: 'Français' }}
          />
          <button
            className="p-2 text-charcoal hover:text-sage"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? nav.closeMenu : nav.openMenu}
          >
            {menuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 12h18M3 6h18M3 18h18" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile drawer. The specialties sub-list is always visible rather than a
          second disclosure — on a drawer that already scrolls, one more thing to
          tap is friction, not clarity. `100dvh` (not `vh`) so the list stays
          scrollable under mobile Safari's collapsing toolbar. */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-white px-4 pb-4 max-h-[calc(100dvh-4rem)] overflow-y-auto">
          <ul className="flex flex-col gap-1 pt-3" role="list">
            {links.map(({ key, label, href }) => {
              const active = isActive(key, href)
              return (
                <li key={key}>
                  <a
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      'block px-4 py-3 rounded-md text-sm font-medium transition-colors',
                      active
                        ? 'text-sage bg-sage-light'
                        : 'text-charcoal hover:text-sage hover:bg-sage-light'
                    )}
                    aria-current={active ? 'page' : undefined}
                  >
                    {label}
                  </a>

                  {key === 'my-specialties' && (
                    <ul className="flex flex-col gap-1 pl-4 border-l border-border ml-4 mt-1" role="list">
                      {specialtyLinks.map((item) => (
                        <li key={item.key}>
                          <a
                            href={item.href}
                            onClick={() => setMenuOpen(false)}
                            className="block px-4 py-2 rounded-md text-sm text-charcoal hover:text-sage hover:bg-sage-light transition-colors"
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
          <div className="pt-4 border-t border-border mt-3">
            <Button
              href={`/${locale}/contact`}
              variant="primary"
              size="sm"
              onClick={() => setMenuOpen(false)}
            >
              {nav.bookCall}
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
