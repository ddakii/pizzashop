import { FaGoogle, FaStar } from 'react-icons/fa6'
import { restaurant, testimonials } from '../../data/content'
import { Reveal } from '../ui/Reveal'

export function Testimonials() {
  return (
    <section className="overflow-hidden bg-bg-soft py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.35em] text-secondary">
              Kind Words
            </p>
            <h2 className="mt-2 font-display text-5xl tracking-wide text-ink md:text-7xl">
              LOVED <span className="text-primary">LOCALLY</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="flex items-center gap-3 rounded-2xl border border-line bg-bg px-5 py-4">
              <FaGoogle className="text-2xl text-ink-muted" />
              <div>
                <div className="flex gap-0.5 text-secondary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar key={i} className="text-sm" />
                  ))}
                </div>
                <p className="mt-1 font-heading text-sm font-bold text-ink">
                  {restaurant.rating} · {restaurant.reviewCount.toLocaleString()}+ reviews
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 6).map((t, i) => (
            <Reveal key={t.id} delay={(i % 3) * 0.05}>
              <article className="h-full rounded-3xl border border-line bg-bg p-6">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-full font-heading text-sm font-bold text-white"
                    style={{
                      background: `linear-gradient(135deg, hsl(${t.id * 40} 65% 42%), hsl(${t.id * 40 + 25} 55% 28%))`,
                    }}
                  >
                    {t.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div>
                    <p className="font-heading text-sm font-bold text-ink">{t.name}</p>
                    <p className="text-xs text-ink-muted">{t.source}</p>
                  </div>
                </div>
                <div className="mt-3 flex gap-0.5 text-secondary">
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <FaStar key={s} className="text-xs" />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">&ldquo;{t.text}&rdquo;</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
