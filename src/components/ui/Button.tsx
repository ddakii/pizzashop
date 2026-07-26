import type { ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline'
type Size = 'sm' | 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-white shadow-md shadow-primary/20 hover:bg-[#b01f1f]',
  secondary: 'bg-secondary text-white shadow-md shadow-secondary/25 hover:bg-[#d45303]',
  ghost: 'bg-bg-soft text-ink border border-line hover:border-primary/40',
  outline: 'border-2 border-ink text-ink hover:bg-ink hover:text-bg',
}

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm md:text-base',
  lg: 'px-8 py-4 text-base md:text-lg',
}

function cx(variant: Variant, size: Size, className: string) {
  return `inline-flex items-center justify-center gap-2 rounded-2xl font-heading font-bold tracking-wide transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] ${variants[variant]} ${sizes[size]} ${className}`
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  onClick,
}: {
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
  type?: 'button' | 'submit' | 'reset'
  onClick?: () => void
}) {
  return (
    <button type={type} onClick={onClick} className={cx(variant, size, className)}>
      {children}
    </button>
  )
}

export function ButtonLink({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  target,
  rel,
  onClick,
}: {
  children: ReactNode
  href: string
  variant?: Variant
  size?: Size
  className?: string
  target?: string
  rel?: string
  onClick?: () => void
}) {
  return (
    <a href={href} target={target} rel={rel} onClick={onClick} className={cx(variant, size, className)}>
      {children}
    </a>
  )
}
