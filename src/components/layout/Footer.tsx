import { FaFacebookF, FaInstagram, FaTiktok } from 'react-icons/fa6'
import { restaurant } from '../../data/content'

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg-soft pt-16 pb-8">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div>
          <a href="#top" className="font-display text-4xl tracking-[0.18em] text-ink">
            {restaurant.name}
          </a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
            Wood-fired pizza crafted with patience, fire, and ingredients that speak for themselves.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              { Icon: FaInstagram, href: restaurant.social.instagram, label: 'Instagram' },
              { Icon: FaFacebookF, href: restaurant.social.facebook, label: 'Facebook' },
              { Icon: FaTiktok, href: restaurant.social.tiktok, label: 'TikTok' },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg text-ink-muted transition hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-widest text-primary">Hours</h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-muted">
            {restaurant.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4 md:max-w-xs">
                <span>{h.days}</span>
                <span>{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-widest text-primary">Visit</h3>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">{restaurant.address}</p>
        </div>

        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-widest text-primary">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={`tel:${restaurant.phone}`} className="text-ink-muted hover:text-primary">
                {restaurant.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${restaurant.email}`} className="text-ink-muted hover:text-primary">
                {restaurant.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-line px-5 pt-6 text-xs text-ink-muted md:flex-row md:px-8">
        <p>© {new Date().getFullYear()} {restaurant.name}. All rights reserved.</p>
        <p>Crafted with fire in Brooklyn.</p>
      </div>
    </footer>
  )
}
