import { Reveal } from '../ui/Reveal'

const beats = [
  {
    title: 'Stretch',
    text: '48-hour fermented dough, opened by hand.',
    img: '/images/pizza-margherita.webp',
  },
  {
    title: 'Fire',
    text: 'Oak-burning oven at 900°F. Ninety seconds.',
    img: '/images/pizza-oven.webp',
  },
  {
    title: 'Pull',
    text: 'That stretch. That blister. That moment.',
    img: '/images/gallery-1.webp',
  },
]

export function OvenStory() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mb-12 max-w-2xl">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.35em] text-secondary">
            From Scratch
          </p>
          <h2 className="mt-2 font-display text-5xl tracking-wide text-ink md:text-7xl">
            BORN IN
            <span className="text-primary"> THE OVEN</span>
          </h2>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {beats.map((beat, i) => (
            <Reveal key={beat.title} delay={i * 0.06}>
              <article className="group overflow-hidden rounded-[1.75rem] border border-line bg-bg">
                <div className="aspect-[5/4] overflow-hidden">
                  <img
                    src={beat.img}
                    alt={beat.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <span className="font-display text-4xl text-primary/30">0{i + 1}</span>
                  <h3 className="mt-1 font-heading text-xl font-bold text-ink">{beat.title}</h3>
                  <p className="mt-2 text-sm text-ink-muted">{beat.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-8 overflow-hidden rounded-[2rem]">
          <div className="relative aspect-[21/9] min-h-[220px]">
            <img
              src="/images/pizza-oven.webp"
              alt="Inside the wood-fired oven"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/35 to-transparent" />
            <div className="absolute inset-0 flex items-end p-6 md:items-center md:p-12">
              <p className="max-w-md font-display text-4xl tracking-wide text-white md:text-6xl">
                SIX PIES.
                <span className="block text-secondary">ONE FIRE.</span>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
