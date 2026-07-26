import { FaBicycle, FaFire, FaHeart, FaLeaf, FaUtensils } from 'react-icons/fa6'
import { whyUs } from '../../data/content'
import { Reveal } from '../ui/Reveal'

const icons = {
  flame: FaFire,
  leaf: FaLeaf,
  bike: FaBicycle,
  chef: FaUtensils,
  heart: FaHeart,
}

export function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.35em] text-secondary">
            The Difference
          </p>
          <h2 className="mt-2 font-display text-5xl tracking-wide text-ink md:text-7xl">
            WHY <span className="text-primary">FORNO</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {whyUs.map((item, i) => {
            const Icon = icons[item.icon as keyof typeof icons]
            return (
              <Reveal key={item.id} delay={i * 0.05}>
                <article className="h-full rounded-3xl border border-line bg-bg-soft p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/35 hover:bg-bg hover:shadow-md">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="text-xl" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.description}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
