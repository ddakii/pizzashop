import { useMemo, useState } from 'react'
import { menuItems, type MenuCategory } from '../../data/content'
import { Reveal } from '../ui/Reveal'

const tabs: {
  id: MenuCategory
  label: string
  hint: string
  cover: string
}[] = [
  {
    id: 'pizza',
    label: 'Pizza',
    hint: 'Wood-fired classics',
    cover: '/images/pizza-pepperoni.webp',
  },
  {
    id: 'pasta',
    label: 'Pasta',
    hint: 'Handmade & hearty',
    cover: '/images/gallery-interior.webp',
  },
  {
    id: 'salads',
    label: 'Salads',
    hint: 'Bright & fresh',
    cover: '/images/pizza-veggie.webp',
  },
  {
    id: 'desserts',
    label: 'Desserts',
    hint: 'Sweet finales',
    cover: '/images/gallery-1.webp',
  },
  {
    id: 'drinks',
    label: 'Drinks',
    hint: 'Sip & savor',
    cover: '/images/gallery-8.webp',
  },
]

const pizzaPhotos = [
  '/images/pizza-margherita.webp',
  '/images/pizza-pepperoni.webp',
  '/images/pizza-bbq.webp',
  '/images/hero-pizza.webp',
  '/images/pizza-truffle.webp',
  '/images/pizza-veggie.webp',
]

export function Menu() {
  const [active, setActive] = useState<MenuCategory>('pizza')
  const [spotlight, setSpotlight] = useState(0)
  const items = menuItems[active]
  const tab = tabs.find((t) => t.id === active)!

  const cover = useMemo(() => {
    if (active === 'pizza') return pizzaPhotos[spotlight % pizzaPhotos.length]
    return tab.cover
  }, [active, spotlight, tab.cover])

  return (
    <section id="menu" className="relative overflow-hidden py-16 md:py-24">
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-bg-soft max-lg:hidden" />
      <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.35em] text-secondary">
              Straight from the peel
            </p>
            <h2 className="mt-2 font-display text-5xl tracking-wide text-ink md:text-7xl">
              THE <span className="text-primary">MENU</span>
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="max-w-sm text-sm leading-relaxed text-ink-muted md:text-right">
              Tap a category. Hover a pie. Prices stay honest — flavors do the talking.
            </p>
          </Reveal>
        </div>

        {/* Category rail */}
        <div
          className="flex gap-2 overflow-x-auto pb-3 hide-scrollbar md:gap-3"
          role="tablist"
          aria-label="Menu categories"
        >
          {tabs.map((t) => {
            const on = active === t.id
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => {
                  setActive(t.id)
                  setSpotlight(0)
                }}
                className={`group relative shrink-0 overflow-hidden rounded-2xl border px-1 py-1 transition ${
                  on ? 'border-primary bg-primary text-white shadow-lg shadow-primary/20' : 'border-line bg-bg text-ink hover:border-primary/40'
                }`}
              >
                <span className="flex items-center gap-3 pr-4">
                  <span className="h-12 w-12 overflow-hidden rounded-xl">
                    <img src={t.cover} alt="" className="h-full w-full object-cover" loading="lazy" />
                  </span>
                  <span className="text-left">
                    <span className="block font-heading text-sm font-bold uppercase tracking-wider">
                      {t.label}
                    </span>
                    <span className={`block text-xs ${on ? 'text-white/75' : 'text-ink-muted'}`}>
                      {t.hint}
                    </span>
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        {/* Split stage */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12 lg:gap-10" key={active}>
          {/* Featured visual */}
          <div className="relative lg:sticky lg:top-28 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl bg-ink shadow-xl md:rounded-[2rem]">
              <div className="relative aspect-[16/9] sm:aspect-[5/3] md:aspect-[4/5]">
                <img
                  key={cover}
                  src={cover}
                  alt={`${tab.label} highlight`}
                  className="absolute inset-0 h-full w-full object-cover anim-rise"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 md:p-8">
                  <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary md:text-xs">
                    {tab.hint}
                  </p>
                  <p className="mt-1 font-display text-3xl tracking-wide text-white sm:text-4xl md:mt-2 md:text-6xl">
                    {active === 'pizza' ? items[spotlight]?.name ?? tab.label : tab.label}
                  </p>
                  {active === 'pizza' && items[spotlight] && (
                    <p className="mt-1 hidden max-w-xs text-sm text-white/70 sm:block md:mt-2">
                      {items[spotlight].description}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {active === 'pizza' && (
              <div className="mt-4 flex gap-2 overflow-x-auto hide-scrollbar">
                {pizzaPhotos.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setSpotlight(i)}
                    className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl ring-2 transition ${
                      spotlight === i ? 'ring-primary' : 'ring-transparent opacity-70 hover:opacity-100'
                    }`}
                    aria-label={`Show ${items[i]?.name ?? 'pizza'}`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Editorial list */}
          <div className="lg:col-span-7">
            <ul className="space-y-1">
              {items.map((item, i) => (
                <li key={item.name}>
                  <button
                    type="button"
                    onMouseEnter={() => active === 'pizza' && setSpotlight(i % pizzaPhotos.length)}
                    onFocus={() => active === 'pizza' && setSpotlight(i % pizzaPhotos.length)}
                    onClick={() => active === 'pizza' && setSpotlight(i % pizzaPhotos.length)}
                    className="group flex w-full items-center gap-4 rounded-2xl px-3 py-4 text-left transition hover:bg-bg-soft md:px-4"
                  >
                    <span className="hidden h-14 w-14 shrink-0 overflow-hidden rounded-xl sm:block">
                      {active === 'pizza' ? (
                        <img
                          src={pizzaPhotos[i % pizzaPhotos.length]}
                          alt=""
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                          loading="lazy"
                        />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center bg-bg-soft font-display text-2xl text-primary/40">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      )}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-heading text-lg font-bold text-ink md:text-xl">
                          {item.name}
                        </span>
                        {item.tag && (
                          <span className="rounded-full bg-secondary/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-secondary">
                            {item.tag}
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block text-sm text-ink-muted">{item.description}</span>
                    </span>

                    <span
                      className="mx-2 hidden h-px flex-1 border-b border-dotted border-line md:block"
                      aria-hidden
                    />

                    <span className="shrink-0 font-heading text-lg font-extrabold text-primary md:text-xl">
                      ${item.price}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-line bg-bg-soft/80 p-5">
              <p className="text-sm text-ink-muted">
                Ready to eat? Order through your favorite delivery app.
              </p>
              <a
                href="#order"
                className="font-heading text-sm font-bold uppercase tracking-wider text-primary underline-offset-4 hover:underline"
              >
                Order platforms →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
