import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { projects } from '../../data'
import { Section, SectionHeading } from '../ui/Section'
import { motionVariants } from '../../lib/motion'
import { cn } from '../../lib/cn'

const { fadeUp, staggerContainer } = motionVariants

function ProjectCard({ project, index }) {
  return (
    <motion.article
      variants={fadeUp}
      custom={index * 0.08}
      className={cn(
        'group flex flex-col rounded-2xl border border-border bg-surface/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-accent/20 hover:shadow-lg hover:shadow-accent/5',
        project.featured && 'md:col-span-2',
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
            {project.title}
          </h3>
          {project.period && (
            <p className="mt-1 text-xs text-muted">{project.period}</p>
          )}
        </div>
        <div className="flex shrink-0 gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub`}
              className="rounded-lg p-2 text-muted transition-colors hover:bg-accent/10 hover:text-accent"
            >
              <Github size={16} />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              className="rounded-lg p-2 text-muted transition-colors hover:bg-accent/10 hover:text-accent"
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-accent/20 bg-accent/5 px-3 py-1 text-xs font-medium text-accent"
          >
            {tag}
          </li>
        ))}
      </ul>
    </motion.article>
  )
}

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Projects"
        title="Things I've built"
        description="Selected work spanning mobile apps, web platforms, and backend systems."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="mt-14 grid gap-6 md:grid-cols-2"
      >
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </motion.div>
    </Section>
  )
}
