import { ButtonLink } from '../ui/Button'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-20">
      <div className="absolute inset-0 tile-wash" />

      {/* ——— Mobile layout ——— */}
      <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-4 lg:hidden">
        <div className="anim-rise overflow-hidden rounded-3xl shadow-lg">
          <div className="relative aspect-[5/4]">
            <img
              src="/images/hero-pizza.webp"
              alt="Wood-fired tomato basil pizza"
              className="absolute inset-0 h-full w-full object-cover"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 rounded-full bg-bg/95 px-3 py-1.5 font-heading text-[10px] font-bold uppercase tracking-widest text-primary shadow">
              900°F · 90 sec
            </span>
          </div>
        </div>

        <div className="anim-rise mt-6 text-center" style={{ animationDelay: '0.08s' }}>
          <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.35em] text-secondary">
            Brooklyn · Est. 1978
          </p>
          <h1 className="mt-2 font-display text-[4.25rem] leading-none tracking-[0.08em] text-ink">
            FORNO
          </h1>
          <p className="mt-2 font-display text-xl tracking-[0.12em] text-primary">
            WOOD FIRED PIZZA
          </p>
          <p className="mx-auto mt-3 max-w-[16rem] text-sm leading-relaxed text-ink-muted">
            Fresh ingredients. Perfect every slice.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <ButtonLink href="#order" size="md" className="w-full">
              Order Now
            </ButtonLink>
            <ButtonLink href="#menu" size="md" variant="outline" className="w-full">
              Menu
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* ——— Desktop layout ——— */}
      <div className="relative mx-auto hidden min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-8 px-8 py-12 lg:grid lg:grid-cols-12 lg:gap-6">
        <div className="anim-rise z-10 lg:col-span-5">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.4em] text-secondary">
            Brooklyn · Est. 1978
          </p>
          <h1 className="mt-3 font-display text-[clamp(5rem,9vw,8.5rem)] leading-[0.85] tracking-[0.06em] text-ink">
            FORNO
          </h1>
          <p className="mt-4 font-display text-[clamp(1.5rem,2.4vw,2.3rem)] tracking-[0.1em] text-primary">
            AUTHENTIC WOOD FIRED PIZZA
          </p>
          <p className="mt-5 max-w-md font-heading text-lg font-semibold text-ink-muted">
            Fresh Ingredients.
            <span className="block text-ink">Perfect Every Slice.</span>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#order" size="lg">
              Order Now
            </ButtonLink>
            <ButtonLink href="#menu" size="lg" variant="outline">
              View Menu
            </ButtonLink>
          </div>
        </div>

        <div className="relative anim-rise lg:col-span-7" style={{ animationDelay: '0.12s' }}>
          <div className="relative mx-auto aspect-square max-w-[560px] lg:ml-auto lg:max-w-none">
            <div className="absolute -inset-3 rounded-[40%_60%_55%_45%] bg-primary/10" />
            <div className="absolute inset-0 overflow-hidden rounded-[42%_58%_52%_48%] shadow-[0_30px_80px_rgba(28,20,16,0.18)] ring-4 ring-bg">
              <img
                src="/images/hero-pizza.webp"
                alt="Wood-fired tomato basil pizza"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="anim-drift absolute -left-2 top-[18%] w-36 overflow-hidden rounded-2xl shadow-xl ring-2 ring-bg">
              <img
                src="/images/pizza-pepperoni.webp"
                alt=""
                className="aspect-square object-cover"
                loading="lazy"
              />
            </div>

            <div
              className="anim-drift absolute -right-1 bottom-[12%] w-40 overflow-hidden rounded-2xl shadow-xl ring-2 ring-bg"
              style={{ animationDelay: '1.2s' }}
            >
              <img
                src="/images/pizza-veggie.webp"
                alt=""
                className="aspect-square object-cover"
                loading="lazy"
              />
            </div>

            <div className="absolute bottom-6 left-8 rounded-full bg-bg px-5 py-2 font-heading text-xs font-bold uppercase tracking-widest text-primary shadow-md">
              900°F · 90 seconds
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
