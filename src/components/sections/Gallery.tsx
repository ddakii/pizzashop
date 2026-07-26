import { useState } from 'react'
import { HiOutlineXMark } from 'react-icons/hi2'
import { galleryImages } from '../../data/content'
import { Reveal } from '../ui/Reveal'

export function Gallery() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <section id="gallery" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mb-12 text-center">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.35em] text-secondary">
            Moments
          </p>
          <h2 className="mt-2 font-display text-5xl tracking-wide text-ink md:text-7xl">GALLERY</h2>
        </Reveal>

        <div className="columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
          {galleryImages.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActive(i)}
              className={`mb-3 w-full break-inside-avoid overflow-hidden rounded-2xl md:mb-4 ${
                img.span === 'tall' ? 'aspect-[3/4]' : img.span === 'wide' ? 'aspect-[4/3]' : 'aspect-square'
              }`}
              aria-label={`Open ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-full w-full object-cover transition duration-400 hover:scale-105"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/70 p-5"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="absolute top-6 right-6 flex h-11 w-11 items-center justify-center rounded-full bg-bg text-ink"
            onClick={() => setActive(null)}
            aria-label="Close"
          >
            <HiOutlineXMark className="text-xl" />
          </button>
          <img
            src={galleryImages[active]?.src}
            alt={galleryImages[active]?.alt ?? ''}
            className="max-h-[85vh] max-w-full rounded-3xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
