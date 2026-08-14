import { motion } from 'framer-motion'
import { MapPin, Mail, Phone } from 'lucide-react'
import { profile, skillCategories } from '../../data'
import { Section, SectionHeading } from '../ui/Section'
import { motionVariants } from '../../lib/motion'

const { fadeUp, staggerContainer } = motionVariants

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About Me"
        title="Software Developer"
        description="Flutter developer building mobile apps with Firebase, clean architecture, and real-world impact."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="mt-14 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]"
      >
        <motion.div
          variants={fadeUp}
          custom={0}
          className="rounded-2xl border border-border bg-surface/50 p-8 backdrop-blur-sm"
        >
          <p className="text-base leading-relaxed whitespace-pre-line text-muted">
            {profile.bio.trim()}
          </p>
        </motion.div>

        <motion.div variants={fadeUp} custom={0.1} className="space-y-4">
          <div className="rounded-2xl border border-border bg-surface/50 p-6 backdrop-blur-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 shrink-0 text-accent" size={18} />
              <div>
                <p className="text-sm font-medium text-foreground">Location</p>
                <p className="mt-1 text-sm text-muted">{profile.location}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface/50 p-6 backdrop-blur-sm">
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 shrink-0 text-accent" size={18} />
              <div>
                <p className="text-sm font-medium text-foreground">Email</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-1 block text-sm text-accent transition-colors hover:text-accent/80"
                >
                  {profile.email}
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface/50 p-6 backdrop-blur-sm">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 shrink-0 text-accent" size={18} />
              <div>
                <p className="text-sm font-medium text-foreground">Phone</p>
                <a
                  href={`tel:${profile.phone}`}
                  className="mt-1 block text-sm text-accent transition-colors hover:text-accent/80"
                >
                  {profile.phone}
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"p 
        viewport={{ once: true, margin: '-80px' }}
        className="mt-8 grid gap-6 md:grid-cols-3"
      >
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            variants={fadeUp}
            custom={index * 0.08}
            className="rounded-2xl border border-border bg-surface/50 p-6 backdrop-blur-sm"
          >
            <h3 className="text-sm font-semibold text-foreground">{category.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {category.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-accent/20 bg-accent/5 px-3 py-1 text-xs font-medium text-accent"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}
