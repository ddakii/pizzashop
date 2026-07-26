type PizzaVisualProps = {
  variant?: 'margherita' | 'pepperoni' | 'bbq' | 'truffle' | 'veggie' | 'plain'
  className?: string
  steam?: boolean
}

const toppings = {
  margherita: (
    <>
      <ellipse cx="90" cy="95" rx="22" ry="18" fill="#e63946" opacity="0.85" />
      <ellipse cx="145" cy="80" rx="20" ry="16" fill="#e63946" opacity="0.8" />
      <ellipse cx="100" cy="145" rx="18" ry="15" fill="#e63946" opacity="0.85" />
      <ellipse cx="155" cy="140" rx="20" ry="16" fill="#e63946" opacity="0.75" />
      <ellipse cx="120" cy="110" rx="16" ry="13" fill="#e63946" opacity="0.7" />
      <ellipse cx="70" cy="130" rx="8" ry="5" fill="#2d6a4f" transform="rotate(-25 70 130)" />
      <ellipse cx="160" cy="100" rx="7" ry="4.5" fill="#40916c" transform="rotate(20 160 100)" />
      <ellipse cx="110" cy="70" rx="6" ry="4" fill="#2d6a4f" transform="rotate(10 110 70)" />
      <ellipse cx="140" cy="160" rx="7" ry="4.5" fill="#40916c" transform="rotate(-15 140 160)" />
    </>
  ),
  pepperoni: (
    <>
      <circle cx="85" cy="90" r="14" fill="#c1121f" />
      <circle cx="85" cy="90" r="10" fill="#e63946" />
      <circle cx="140" cy="75" r="13" fill="#c1121f" />
      <circle cx="140" cy="75" r="9" fill="#e63946" />
      <circle cx="95" cy="145" r="14" fill="#c1121f" />
      <circle cx="95" cy="145" r="10" fill="#e63946" />
      <circle cx="155" cy="140" r="12" fill="#c1121f" />
      <circle cx="155" cy="140" r="8.5" fill="#e63946" />
      <circle cx="120" cy="110" r="13" fill="#c1121f" />
      <circle cx="120" cy="110" r="9" fill="#e63946" />
      <circle cx="70" cy="120" r="11" fill="#c1121f" />
      <circle cx="70" cy="120" r="8" fill="#e63946" />
      <circle cx="165" cy="105" r="10" fill="#c1121f" />
      <circle cx="165" cy="105" r="7" fill="#e63946" />
    </>
  ),
  bbq: (
    <>
      <ellipse cx="90" cy="95" rx="18" ry="12" fill="#7f4f24" opacity="0.9" />
      <ellipse cx="145" cy="85" rx="16" ry="11" fill="#9c6644" opacity="0.9" />
      <ellipse cx="110" cy="140" rx="17" ry="12" fill="#7f4f24" opacity="0.85" />
      <ellipse cx="155" cy="135" rx="15" ry="10" fill="#9c6644" opacity="0.9" />
      <circle cx="75" cy="125" r="6" fill="#ff8c42" opacity="0.7" />
      <circle cx="160" cy="100" r="5" fill="#ff8c42" opacity="0.65" />
      <path d="M70 150 Q100 160 130 145" stroke="#582f0e" strokeWidth="3" fill="none" opacity="0.5" />
    </>
  ),
  truffle: (
    <>
      <ellipse cx="88" cy="95" rx="16" ry="10" fill="#6c584c" />
      <ellipse cx="88" cy="93" rx="12" ry="7" fill="#a98467" />
      <ellipse cx="145" cy="80" rx="14" ry="9" fill="#6c584c" />
      <ellipse cx="145" cy="78" rx="10" ry="6" fill="#a98467" />
      <ellipse cx="100" cy="145" rx="15" ry="9" fill="#6c584c" />
      <ellipse cx="100" cy="143" rx="11" ry="6" fill="#a98467" />
      <ellipse cx="155" cy="135" rx="13" ry="8" fill="#6c584c" />
      <ellipse cx="155" cy="133" rx="9" ry="5" fill="#a98467" />
      <circle cx="120" cy="110" r="4" fill="#f8f3e7" opacity="0.35" />
      <circle cx="70" cy="115" r="3" fill="#f8f3e7" opacity="0.3" />
    </>
  ),
  veggie: (
    <>
      <ellipse cx="85" cy="90" rx="14" ry="9" fill="#e63946" opacity="0.75" />
      <ellipse cx="140" cy="80" rx="12" ry="8" fill="#2d6a4f" />
      <ellipse cx="100" cy="145" rx="13" ry="8" fill="#40916c" />
      <ellipse cx="155" cy="140" rx="11" ry="7" fill="#e63946" opacity="0.7" />
      <circle cx="120" cy="110" r="8" fill="#ff8c42" opacity="0.8" />
      <ellipse cx="70" cy="125" rx="10" ry="6" fill="#6a994e" />
      <ellipse cx="165" cy="105" rx="9" ry="5" fill="#bc6c25" />
      <ellipse cx="110" cy="75" rx="6" ry="4" fill="#2d6a4f" transform="rotate(-20 110 75)" />
    </>
  ),
  plain: null,
}

export function PizzaVisual({ variant = 'margherita', className = '', steam = false }: PizzaVisualProps) {
  return (
    <div className={`relative ${className}`}>
      {steam && (
        <div className="pointer-events-none absolute inset-x-0 -top-6 flex justify-center gap-4" aria-hidden>
          <span className="animate-steam h-10 w-1 rounded-full bg-white/30" style={{ animationDelay: '0s' }} />
          <span className="animate-steam h-12 w-1.5 rounded-full bg-white/25" style={{ animationDelay: '0.4s' }} />
          <span className="animate-steam h-8 w-1 rounded-full bg-white/20" style={{ animationDelay: '0.8s' }} />
        </div>
      )}
      <svg viewBox="0 0 240 240" className="h-full w-full drop-shadow-2xl" aria-hidden>
        <defs>
          <radialGradient id={`crust-${variant}`} cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#f4d35e" />
            <stop offset="55%" stopColor="#e9c46a" />
            <stop offset="78%" stopColor="#c4a574" />
            <stop offset="100%" stopColor="#8b6914" />
          </radialGradient>
          <radialGradient id={`cheese-${variant}`} cx="45%" cy="40%" r="50%">
            <stop offset="0%" stopColor="#fff3bf" />
            <stop offset="40%" stopColor="#f4d35e" />
            <stop offset="100%" stopColor="#e9c46a" />
          </radialGradient>
          <filter id={`glow-${variant}`}>
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle cx="120" cy="120" r="110" fill={`url(#crust-${variant})`} />
        <circle cx="120" cy="120" r="96" fill="#c1121f" opacity="0.9" />
        <circle cx="120" cy="120" r="90" fill={`url(#cheese-${variant})`} filter={`url(#glow-${variant})`} />
        {/* cheese texture */}
        <circle cx="80" cy="85" r="18" fill="#fff8e7" opacity="0.25" />
        <circle cx="150" cy="130" r="22" fill="#fff8e7" opacity="0.2" />
        <circle cx="100" cy="150" r="14" fill="#fff8e7" opacity="0.18" />
        {toppings[variant]}
        {/* crust highlights */}
        <path
          d="M40 100 Q50 45 110 30"
          stroke="#f8f3e7"
          strokeWidth="4"
          fill="none"
          opacity="0.25"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
