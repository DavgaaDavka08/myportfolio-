'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, Mail } from 'lucide-react'

const socials = [
  { icon: Github, href: 'https://github.com/iderbat', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/iderbat', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com/iderbat', label: 'Twitter' },
  { icon: Mail, href: 'mailto:iderbat@example.com', label: 'Email' },
]

export default function Footer() {
  return (
    <footer className="border-t border-border/40 py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3"
          >
            <span className="font-bold text-base gradient-text">ID.</span>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">Iderbat Dagvadorj</span>
              <span className="text-xs text-muted-foreground">Full Stack Developer</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-2"
          >
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full glass border-border/30 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-200"
              >
                <Icon size={15} />
              </a>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xs text-muted-foreground text-center sm:text-right"
          >
            Next.js · Tailwind CSS · Framer Motion
            <br />
            <span className="opacity-50">© {new Date().getFullYear()} Iderbat Dagvadorj</span>
          </motion.p>
        </div>
      </div>
    </footer>
  )
}
