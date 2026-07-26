import { motion } from 'framer-motion'
import { HiArrowUpRight } from 'react-icons/hi2'
import { SiDoordash, SiUbereats } from 'react-icons/si'

type PlatformCardProps = {
  name: string
  url: string
  color: string
  description: string
  id: string
  index?: number
}

function PlatformLogo({ id, color }: { id: string; color: string }) {
  if (id === 'uber-eats') return <SiUbereats className="text-3xl" style={{ color }} />
  if (id === 'doordash') return <SiDoordash className="text-3xl" style={{ color }} />
  const label = id === 'grubhub' ? 'GH' : id === 'toasttab' ? 'T' : 'S'
  return (
    <span
      className="flex h-9 w-9 items-center justify-center rounded-xl font-heading text-xs font-extrabold text-white"
      style={{ background: color }}
    >
      {label}
    </span>
  )
}

export function PlatformCard({ name, url, color, description, id, index = 0 }: PlatformCardProps) {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="group flex items-start justify-between gap-4 rounded-3xl border border-line bg-bg p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-bg-soft ring-1 ring-line">
          <PlatformLogo id={id} color={color} />
        </div>
        <div>
          <h3 className="font-heading text-lg font-bold text-ink">{name}</h3>
          <p className="mt-1 text-sm text-ink-muted">{description}</p>
        </div>
      </div>
      <span className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-bg-soft text-ink-muted transition group-hover:bg-primary group-hover:text-white">
        <HiArrowUpRight className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </motion.a>
  )
}
