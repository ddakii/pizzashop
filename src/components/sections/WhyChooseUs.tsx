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
    <section className="overflow-hidden py-12 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="md:mx-auto md:max-w-2xl md:text-center">
          <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.35em] text-secondary md:text-xs">
            The Difference
          </p>
          <h2 className="mt-1 font-display text-4xl tracking-wide text-ink md:mt-2 md:text-7xl">
            WHY <span className="text-primary">FORNO</span>
          </h2>
        </Reveal>

        {/* Mobile carousel */}
        <div className="mt-6 flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory hide-scrollbar md:hidden">
          {whyUs.map((item) => {
            const Icon = icons[item.icon as keyof typeof icons]
            return (
              <article
                key={item.id}
                className="w-[72vw] max-w-[260px] shrink-0 snap-center rounded-2xl border border-line bg-bg-soft p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="text-base" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-ink">{item.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-snug text-ink-muted line-clamp-3">
                  {item.description}
                </p>
              </article>
            )
          })}
        </div>
        <p className="mt-2 text-center text-[11px] text-ink-muted md:hidden">Swipe for more →</p>

        {/* Desktop grid */}
        <div className="mt-12 hidden gap-4 sm:grid-cols-2 md:grid lg:grid-cols-5">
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
