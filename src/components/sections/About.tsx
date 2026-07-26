import { timeline } from '../../data/content'
import { Reveal } from '../ui/Reveal'

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-12 lg:gap-8">
        <Reveal className="relative lg:col-span-6">
          <div className="relative">
            <img
              src="/images/gallery-interior.webp"
              alt="FORNO restaurant interior"
              className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-xl"
              loading="lazy"
            />
            <img
              src="/images/pizza-oven.webp"
              alt="Pizzas baking in wood-fired oven"
              className="absolute -right-4 -bottom-8 w-[48%] rounded-3xl object-cover shadow-2xl ring-4 ring-bg md:-right-8"
              loading="lazy"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:pl-6">
          <Reveal>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.35em] text-secondary">
              Our Story
            </p>
            <h2 className="mt-3 font-display text-5xl leading-none tracking-wide text-ink md:text-7xl">
              FIRE, DOUGH
              <span className="block text-primary">& PATIENCE</span>
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-muted md:text-lg">
              FORNO began in a Brooklyn walk-up where Nonna&apos;s dough met a wood-fired oven built by
              hand. We still ferment for forty-eight hours, stretch by feel, and finish every pie under
              open flame.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {timeline.map((item, i) => (
              <Reveal key={item.title} delay={0.05 + i * 0.05}>
                <div className="rounded-2xl border border-line bg-bg-soft/70 p-5 transition hover:border-primary/30">
                  <span className="font-display text-2xl text-primary">{item.year}</span>
                  <h3 className="mt-1 font-heading text-base font-bold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm text-ink-muted">{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
