import { platforms } from '../../data/content'
import { ButtonLink } from '../ui/Button'
import { Reveal } from '../ui/Reveal'

const ctaPlatforms = platforms.filter((p) =>
  ['uber-eats', 'doordash', 'toasttab'].includes(p.id),
)

export function CTA() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <img
        src="/images/gallery-2.webp"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-ink/55" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-6xl leading-[0.9] tracking-wide text-white md:text-8xl">
            HUNGRY
            <span className="block text-secondary">YET?</span>
          </h2>
          <p className="mt-5 font-heading text-xl font-semibold text-white/85">
            Order Your Favorite Pizza Today.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {ctaPlatforms.map((p) => (
              <ButtonLink
                key={p.id}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                variant={p.id === 'uber-eats' ? 'primary' : p.id === 'doordash' ? 'secondary' : 'ghost'}
                size="lg"
                className={p.id === 'toasttab' ? 'border-white/30 bg-white/15 text-white hover:bg-white/25' : ''}
              >
                {p.name}
              </ButtonLink>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <img
            src="/images/pizza-bbq.webp"
            alt="Cheese pull pizza slice"
            className="mx-auto max-h-[420px] w-full max-w-md rounded-[2rem] object-cover shadow-2xl ring-4 ring-white/20"
            loading="lazy"
          />
        </Reveal>
      </div>
    </section>
  )
}
