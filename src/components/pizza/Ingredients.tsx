import type { CSSProperties } from 'react'

type IngredientProps = {
  className?: string
  style?: CSSProperties
}

export function BasilLeaf({ className = '', style }: IngredientProps) {
  return (
    <svg viewBox="0 0 40 50" className={className} style={style} aria-hidden>
      <ellipse cx="20" cy="28" rx="14" ry="20" fill="#2d6a4f" />
      <ellipse cx="20" cy="28" rx="10" ry="16" fill="#40916c" />
      <path d="M20 10 Q22 28 20 46" stroke="#1b4332" strokeWidth="1.5" fill="none" />
      <path d="M20 20 Q12 26 14 34" stroke="#1b4332" strokeWidth="1" fill="none" opacity="0.6" />
      <path d="M20 22 Q28 28 26 36" stroke="#1b4332" strokeWidth="1" fill="none" opacity="0.6" />
    </svg>
  )
}

export function PepperoniSlice({ className = '', style }: IngredientProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden>
      <circle cx="24" cy="24" r="22" fill="#9b2226" />
      <circle cx="24" cy="24" r="18" fill="#e63946" />
      <circle cx="16" cy="18" r="3" fill="#c1121f" opacity="0.5" />
      <circle cx="28" cy="16" r="2.5" fill="#c1121f" opacity="0.45" />
      <circle cx="30" cy="28" r="3.5" fill="#c1121f" opacity="0.4" />
      <circle cx="18" cy="30" r="2" fill="#c1121f" opacity="0.5" />
    </svg>
  )
}

export function Mushroom({ className = '', style }: IngredientProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden>
      <ellipse cx="24" cy="22" rx="18" ry="12" fill="#a98467" />
      <ellipse cx="24" cy="20" rx="14" ry="8" fill="#d4a373" />
      <rect x="18" y="22" width="12" height="16" rx="4" fill="#e6ccb2" />
      <circle cx="16" cy="18" r="2.5" fill="#6c584c" opacity="0.35" />
      <circle cx="28" cy="16" r="2" fill="#6c584c" opacity="0.3" />
    </svg>
  )
}

export function Tomato({ className = '', style }: IngredientProps) {
  return (
    <svg viewBox="0 0 44 44" className={className} style={style} aria-hidden>
      <circle cx="22" cy="24" r="16" fill="#e63946" />
      <circle cx="18" cy="20" r="5" fill="#ff6b6b" opacity="0.4" />
      <path d="M16 10 Q22 4 28 10" stroke="#2d6a4f" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="22" cy="10" r="2.5" fill="#40916c" />
    </svg>
  )
}

export function CheesePiece({ className = '', style }: IngredientProps) {
  return (
    <svg viewBox="0 0 40 32" className={className} style={style} aria-hidden>
      <path d="M4 28 L20 4 L36 28 Z" fill="#f4d35e" />
      <path d="M4 28 L20 4 L36 28 Z" fill="#fff3bf" opacity="0.35" />
      <circle cx="16" cy="20" r="2.5" fill="#e9c46a" />
      <circle cx="24" cy="22" r="2" fill="#e9c46a" />
      <circle cx="20" cy="14" r="1.5" fill="#e9c46a" />
    </svg>
  )
}
