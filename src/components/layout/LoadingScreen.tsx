import { useEffect, useState } from 'react'

type LoadingScreenProps = {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const start = performance.now()
    const duration = 1200
    let raf = 0

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      setProgress(Math.round(t * 100))
      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        onComplete()
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onComplete])

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg">
      <div className="relative mb-8 h-24 w-24 overflow-hidden rounded-full shadow-lg">
        <img
          src="/images/pizza-pepperoni.webp"
          alt=""
          className="h-full w-full object-cover"
          style={{ animation: 'spin-soft 2.5s linear infinite' }}
        />
      </div>
      <p className="font-display text-4xl tracking-[0.22em] text-ink">FORNO</p>
      <div className="mt-8 h-2 w-52 overflow-hidden rounded-full bg-line">
        <div
          className="h-full origin-left rounded-full bg-gradient-to-r from-secondary to-primary"
          style={{
            width: `${progress}%`,
            transformOrigin: 'left',
          }}
        />
      </div>
    </div>
  )
}
