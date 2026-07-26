import { FaGoogle, FaStar } from 'react-icons/fa6'
import { restaurant, testimonials } from '../../data/content'
import { Reveal } from '../ui/Reveal'

export function Testimonials() {
  return (
    <section className="overflow-hidden bg-bg-soft py-12 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex items-end justify-between gap-4">
          <Reveal>
            <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.35em] text-secondary md:text-xs">
              Kind Words
            </p>
            <h2 className="mt-1 font-display text-4xl tracking-wide text-ink md:mt-2 md:text-7xl">
              LOVED <span className="text-primary">LOCALLY</span>
            </h2>
          </Reveal>
          <div className="flex shrink-0 items-center gap-2 rounded-xl border border-line bg-bg px-3 py-2 md:gap-3 md:rounded-2xl md:px-5 md:py-4">
            <FaGoogle className="text-lg text-ink-muted md:text-2xl" />
            <div>
              <div className="flex gap-0.5 text-secondary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FaStar key={i} className="text-[10px] md:text-sm" />
                ))}
              </div>
              <p className="mt-0.5 font-heading text-xs font-bold text-ink md:text-sm">
                {restaurant.rating}
                <span className="hidden sm:inline">
                  {' '}
                  · {restaurant.reviewCount.toLocaleString()}+
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Mobile carousel */}
        <div className="mt-6 flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory hide-scrollbar md:hidden">
          {testimonials.slice(0, 6).map((t) => (
            <article
              key={t.id}
              className="w-[78vw] max-w-[280px] shrink-0 snap-center rounded-2xl border border-line bg-bg p-4"
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-heading text-xs font-bold text-white"
                  style={{
                    background: `linear-gradient(135deg, hsl(${t.id * 40} 65% 42%), hsl(${t.id * 40 + 25} 55% 28%))`,
                  }}
                >
                  {t.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-heading text-sm font-bold text-ink">{t.name}</p>
                  <div className="flex items-center gap-1.5">
                    <div className="flex gap-0.5 text-secondary">
                      {Array.from({ length: t.rating }).map((_, s) => (
                        <FaStar key={s} className="text-[9px]" />
                      ))}
                    </div>
                    <span className="text-[10px] text-ink-muted">{t.source}</span>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-sm leading-snug text-ink-muted line-clamp-3">
                &ldquo;{t.text}&rdquo;
              </p>
            </article>
          ))}
        </div>
        <p className="mt-2 text-center text-[11px] text-ink-muted md:hidden">Swipe for more →</p>

        {/* Desktop grid */}
        <div className="mt-12 hidden gap-4 md:grid md:grid-cols-2 lg:grid-cols-3">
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
