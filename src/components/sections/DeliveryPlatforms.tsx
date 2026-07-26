import { platforms } from '../../data/content'
import { PlatformCard } from '../ui/PlatformCard'
import { Reveal } from '../ui/Reveal'

export function DeliveryPlatforms() {
  return (
    <section id="order" className="bg-bg-soft py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.35em] text-secondary">
            Get It Hot
          </p>
          <h2 className="mt-2 font-display text-5xl tracking-wide text-ink md:text-7xl">
            ORDER ON
            <span className="block text-primary">YOUR PLATFORM</span>
          </h2>
          <p className="mt-4 text-sm text-ink-muted md:text-base">
            No online ordering here — pick your favorite app and we&apos;ll fire the oven.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {platforms.map((p, i) => (
            <PlatformCard key={p.id} {...p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
