import { motion } from 'framer-motion'
import { Send, Github, Linkedin, Globe, Briefcase } from 'lucide-react'
import { profile } from '../../data'
import { Section, SectionHeading } from '../ui/Section'
import { Button } from '../ui/Button'
import { motionVariants } from '../../lib/motion'

const { fadeUp } = motionVariants

const socialLinks = [
  { label: 'GitHub', href: profile.social.github, icon: Github },
  { label: 'LinkedIn', href: profile.social.linkedin, icon: Linkedin },
  { label: 'Upwork', href: profile.social.upwork, icon: Briefcase },
  { label: 'Portfolio', href: profile.social.portfolio, icon: Globe },
].filter((link) => link.href)

export function Contact() {
  return (
    <Section id="contact" className="bg-surface/30">
      <SectionHeading
        eyebrow="Contact"
        title="Let's work together"
        description="Have a project in mind or want to collaborate? I'd love to hear from you."
      />

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="mx-auto mt-14 max-w-xl"
      >
        <form
          className="space-y-5 rounded-2xl border border-border bg-surface/50 p-6 backdrop-blur-sm sm:p-8"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-foreground">
                Name
              </span>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                className="w-full rounded-xl border border-input bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-muted/60 transition-colors focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-foreground">
                Email
              </span>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                className="w-full rounded-xl border border-input bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-muted/60 transition-colors focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-foreground">
              Message
            </span>
            <textarea
              name="message"
              rows={5}
              placeholder="Tell me about your project..."
              className="w-full resize-none rounded-xl border border-input bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-muted/60 transition-colors focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </label>

          <Button type="submit" size="lg" className="w-full sm:w-auto">
            <Send size={16} />
            Send Message
          </Button>
        </form>

        <div className="mt-10 flex flex-col items-center gap-6">
          <p className="text-sm text-muted">Or reach out directly</p>
          <div className="flex flex-col items-center gap-1">
            <a
              href={`mailto:${profile.email}`}
              className="text-base font-medium text-accent transition-colors hover:text-accent/80"
            >
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phone}`}
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              {profile.phone}
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="rounded-xl border border-border bg-surface/50 p-3 text-muted transition-all hover:border-accent/20 hover:text-accent"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <p className="text-muted/70">
          Built with React, Vite & Tailwind CSS
        </p>
      </div>
    </footer>
  )
}
