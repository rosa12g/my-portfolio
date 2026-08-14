import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { motionVariants } from '../../lib/motion'

const { fadeUp } = motionVariants

export function SectionHeading({ eyebrow, title, description, className }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={cn('mx-auto max-w-2xl text-center', className)}
    >
      {eyebrow && (
        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted">{description}</p>
      )}
    </motion.div>
  )
}

export function Section({ id, children, className }) {
  return (
    <section id={id} className={cn('scroll-mt-24 py-20 sm:py-28', className)}>
      <div className="mx-auto max-w-6xl px-6">{children}</div>
    </section>
  )
}
