import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { experience } from '../../data'
import { Section, SectionHeading } from '../ui/Section'
import { motionVariants } from '../../lib/motion'

const { fadeUp, staggerContainer } = motionVariants

export function Experience() {
  return (
    <Section id="experience" className="bg-surface/30">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've worked"
        description="Building products and growing as a developer along the way."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="relative mt-14 space-y-8"
      >
        <div
          aria-hidden
          className="absolute top-0 left-6 hidden h-full w-px bg-gradient-to-b from-accent/40 via-accent/10 to-transparent md:block"
        />

        {experience.map((item, index) => (
          <motion.article
            key={item.id}
            variants={fadeUp}
            custom={index * 0.1}
            className="relative md:pl-16"
          >
            <div className="absolute left-4 hidden h-4 w-4 -translate-x-1/2 rounded-full border-2 border-accent bg-background md:block" />

            <div className="rounded-2xl border border-border bg-surface/50 p-6 backdrop-blur-sm transition-colors hover:border-accent/20 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Briefcase size={18} />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold text-foreground">
                        {item.role}
                      </h3>
                      {item.type && (
                        <span className="rounded-full border border-accent/20 bg-accent/5 px-2 py-0.5 text-xs font-medium text-accent">
                          {item.type}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm text-accent">{item.company}</p>
                    {item.location && (
                      <p className="mt-1 text-xs text-muted">{item.location}</p>
                    )}
                  </div>
                </div>
                <time className="text-sm font-medium text-muted">{item.period}</time>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                {item.description}
              </p>

              <ul className="mt-4 space-y-2">
                {item.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-sm text-muted"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  )
}
