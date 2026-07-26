import { featuredPizzas } from '../../data/content'
import { Reveal } from '../ui/Reveal'

export function FeaturedPizzas() {
  return (
    <section id="featured" className="overflow-hidden bg-bg-soft py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
          <Reveal>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.35em] text-secondary">
              Signature Pies
            </p>
            <h2 className="mt-2 font-display text-5xl tracking-wide text-ink md:text-7xl">
              FEATURED <span className="text-primary">PIZZAS</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-xs text-sm text-ink-muted md:text-right">
              Swipe the strip — each pie photographed fresh from the peel.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="flex gap-5 overflow-x-auto px-5 pb-4 snap-x snap-mandatory hide-scrollbar md:gap-6 md:px-8">
        {featuredPizzas.map((pizza) => (
          <article
            key={pizza.id}
            className="group w-[78vw] shrink-0 snap-center overflow-hidden rounded-[1.75rem] bg-bg shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[340px] lg:w-[380px]"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={pizza.image}
                alt={pizza.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
              {pizza.popular && (
                <span className="absolute top-4 left-4 rounded-full bg-primary px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-widest text-white">
                  Popular
                </span>
              )}
            </div>
            <div className="flex items-start justify-between gap-3 p-5">
              <div>
                <h3 className="font-display text-3xl tracking-wide text-ink">{pizza.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{pizza.description}</p>
              </div>
              <span className="shrink-0 font-heading text-xl font-extrabold text-primary">
                ${pizza.price}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
