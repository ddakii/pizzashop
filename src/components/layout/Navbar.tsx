import { useEffect, useState } from 'react'
import { HiOutlineBars3, HiOutlineXMark } from 'react-icons/hi2'
import { navLinks, restaurant } from '../../data/content'
import { useScrollY } from '../../hooks/useScrollY'
import { ButtonLink } from '../ui/Button'

export function Navbar() {
  const scrollY = useScrollY()
  const solid = scrollY > 24
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          solid ? 'border-b border-line bg-bg/95 py-3 shadow-sm' : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8">
          <a href="#top" className="font-display text-3xl tracking-[0.18em] text-ink">
            {restaurant.name}
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative font-heading text-sm font-semibold uppercase tracking-wider text-ink-muted transition-colors hover:text-primary"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <ButtonLink href="#order" size="sm">
              Order Now
            </ButtonLink>
          </div>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg text-ink lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <HiOutlineXMark className="text-xl" /> : <HiOutlineBars3 className="text-xl" />}
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-bg lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-display text-5xl tracking-wide text-ink"
            >
              {link.label}
            </a>
          ))}
          <ButtonLink href="#order" size="lg" onClick={() => setOpen(false)}>
            Order Now
          </ButtonLink>
        </div>
      )}
    </>
  )
}
