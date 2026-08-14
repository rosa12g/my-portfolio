import { motion } from 'framer-motion'
import { GraduationCap, MapPin } from 'lucide-react'
import { education } from '../../data'
import { Section, SectionHeading } from '../ui/Section'
import { motionVariants } from '../../lib/motion'

const { fadeUp, staggerContainer } = motionVariants

export function Education() {
  return (
    <Section id="education">
      <SectionHeading
        eyebrow="Education"
        title="Academic background"
        description="Building a strong foundation in software engineering and computer science."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="mt-14 space-y-6"
      >
        {education.map((item, index) => (
          <motion.article
            key={item.id}
            variants={fadeUp}
            custom={index * 0.1}
            className="rounded-2xl border border-border bg-surface/50 p-6 backdrop-blur-sm sm:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <GraduationCap size={18} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {item.degree}
                  </h3>
                  <p className="mt-0.5 text-sm text-accent">{item.institution}</p>
                </div>
              </div>
              <time className="text-sm font-medium text-muted">{item.period}</time>
            </div>

            <div className="mt-4 flex items-center gap-2 text-sm text-muted">
              <MapPin size={14} className="text-accent" />
              {item.location}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted">
              {item.description}
            </p>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  )
}
