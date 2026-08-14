import { motion } from 'framer-motion'
import { profile, skills } from '../../data'
import { ButtonLink } from '../ui/Button'
import { motionVariants } from '../../lib/motion'

const { fadeUp, staggerContainer } = motionVariants

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen scroll-mt-24 flex-col items-center justify-center px-6 pt-28 pb-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-1/4 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        <motion.p
          variants={fadeUp}
          custom={0}
          className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent"
        >
          {profile.title}
        </motion.p>

        <motion.h1
          variants={fadeUp}
          custom={0.05}
          className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {profile.greeting}{' '}
          <span className="text-accent">{profile.name}</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          custom={0.1}
          className="mt-5 text-lg text-muted sm:text-xl"
        >
          {profile.tagline}
        </motion.p>

        <motion.ul
          variants={fadeUp}
          custom={0.2}
          className="mt-12 flex flex-wrap items-center justify-center gap-8 sm:gap-10"
        >
          {skills.map(({ name, icon: Icon }) => (
            <li key={name} className="flex flex-col items-center gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/20 bg-accent/5 text-accent transition-colors hover:border-accent/40 hover:bg-accent/10">
                <Icon size={24} aria-hidden />
              </div>
              <span className="text-xs font-medium text-muted">{name}</span>
            </li>
          ))}
        </motion.ul>

        <motion.div
          variants={fadeUp}
          custom={0.3}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <ButtonLink href="#projects" variant="outline" size="lg">
            Explore My Work
          </ButtonLink>
          <ButtonLink href={profile.resumeUrl} variant="primary" size="lg">
            Resume
          </ButtonLink>
        </motion.div>
      </motion.div>
    </section>
  )
}
