'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, ChevronRight } from 'lucide-react'

const filters = ['Бүгд', 'Бүрэн Стек', 'Фронтенд', 'Бэкэнд', 'Клауд']

const projects = [
  {
    id: 1,
    title: 'ScaleCart Цахим Дэлгүүрийн Платформ',
    description:
      'Бодит цагийн нөөцийн удирдлага, Stripe төлбөр, админ хяналтын самбартай бүрэн стек цахим дэлгүүрийн платформ. Next.js, Node.js, PostgreSQL-ээр бүтээж AWS дээр байрлуулсан.',
    tags: ['Бүрэн Стек', 'Next.js', 'Node.js', 'PostgreSQL', 'AWS', 'Stripe'],
    category: 'Бүрэн Стек',
    gradient: 'from-primary/20 to-accent/10',
    status: 'Дууссан',
  },
  {
    id: 2,
    title: 'GraphQL API Гарц',
    description:
      'Нэвтрэлт танилт, хурдны хязгаарлалт, кэш болон микросервисийн зохицуулалттай өргөтгөх боломжтой Apollo GraphQL API гарц. Өдөрт 50к+ хүсэлтийг дэмждэг.',
    tags: ['Бэкэнд', 'Apollo GraphQL', 'Node.js', 'Redis', 'Docker'],
    category: 'Бэкэнд',
    gradient: 'from-accent/20 to-primary/10',
    status: 'Дууссан',
  },
  {
    id: 3,
    title: 'Бодит Цагийн Аналитикийн Самбар',
    description:
      'WebSocket шууд шинэчлэлт, захиалгат диаграм болон олон эзэмшигчийн дэмжлэгтэй интерактив өгөгдлийн дүрслэлийн самбар. React, TypeScript, Firebase.',
    tags: ['Фронтенд', 'React', 'TypeScript', 'Firebase', 'D3.js'],
    category: 'Фронтенд',
    gradient: 'from-primary/20 to-accent/10',
    status: 'Дууссан',
  },
  {
    id: 4,
    title: 'Клауд Даалгаврын Зохицуулалтын Систем',
    description:
      'Автомат өргөтгөлт, үхлийн захидлын дараалал болон иж бүрэн хяналтын самбартай GCP дээр байрлуулсан тархсан даалгаврын дараалал болон ажилтны систем.',
    tags: ['Клауд', 'GCP', 'Node.js', 'Pub/Sub', 'Terraform'],
    category: 'Клауд',
    gradient: 'from-accent/20 to-primary/10',
    status: 'Дууссан',
  },
  {
    id: 5,
    title: 'AI-д суурилсан Кодын Шүүмж Бот',
    description:
      'LLM API ашиглан PR шүүж, кодын алдаа илрүүлж, сайжруулалт санал болгон, тест автоматаар үүсгэдэг GitHub бот. TypeScript болон OpenAI-ээр бүтээсэн.',
    tags: ['Бүрэн Стек', 'TypeScript', 'OpenAI', 'GitHub API', 'Azure'],
    category: 'Бүрэн Стек',
    gradient: 'from-primary/20 to-accent/10',
    status: 'Явцад',
  },
  {
    id: 6,
    title: 'Тестийн Фреймворкийн CLI',
    description:
      'Jest & Cypress-ийн тестийн иж бүрдлийг дэр тавих захиалгат CLI хэрэгсэл. Компонентийн бүтцээс мок, хавсаргалт болон тестийн загваруудыг автоматаар үүсгэдэг.',
    tags: ['Бэкэнд', 'Node.js', 'Jest', 'Cypress', 'CLI'],
    category: 'Бэкэнд',
    gradient: 'from-accent/20 to-primary/10',
    status: 'Дууссан',
  },
]

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [active, setActive] = useState('Бүгд')

  const filtered = active === 'Бүгд' ? projects : projects.filter((p) => p.category === active)

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  }
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section id="projects" className="py-28 relative" ref={ref}>
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="flex flex-col gap-12"
        >
          {/* Header */}
          <motion.div variants={item} className="flex flex-col gap-3">
            <span className="text-xs font-medium tracking-widest uppercase text-primary">
              04 — Портфолио
            </span>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
                Онцлох <span className="gradient-text">Төслүүд</span>
              </h2>
              <a
                href="https://github.com/iderbat"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github size={16} />
                GitHub-д бүгдийг үзэх
                <ChevronRight size={14} />
              </a>
            </div>
          </motion.div>

          {/* Filter tabs */}
          <motion.div variants={item} className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  active === f
                    ? 'bg-primary text-primary-foreground'
                    : 'glass text-muted-foreground hover:text-foreground border-border/40'
                }`}
              >
                {f}
              </button>
            ))}
          </motion.div>

          {/* Project grid */}
          <AnimatePresence mode="popLayout">
            <motion.div
              layout
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {filtered.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.35 }}
                  className="glass rounded-2xl p-6 flex flex-col gap-4 border-border/40 hover:border-primary/30 transition-colors duration-300 group"
                >
                  {/* Gradient header */}
                  <div className={`h-1.5 w-full rounded-full bg-gradient-to-r ${project.gradient}`} />

                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-foreground text-sm leading-snug">
                      {project.title}
                    </h3>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${
                        project.status === 'Явцад'
                          ? 'bg-accent/10 text-accent border border-accent/20'
                          : 'bg-primary/10 text-primary border border-primary/20'
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(1, 4).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-0.5 rounded-md glass text-muted-foreground border-border/30"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="text-xs px-2 py-0.5 rounded-md text-muted-foreground">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="flex gap-3 pt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button className="inline-flex items-center gap-1.5 text-xs text-primary font-medium">
                      <Github size={13} /> GitHub
                    </button>
                    <button className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground font-medium">
                      <ExternalLink size={13} /> Live
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
