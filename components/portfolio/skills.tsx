'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const categories = [
  {
    title: 'Фронтенд',
    color: 'text-primary',
    bg: 'oklch(0.78 0.18 200 / 0.1)',
    border: 'oklch(0.78 0.18 200 / 0.2)',
    skills: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'HTML5', 'CSS3', 'Material UI'],
  },
  {
    title: 'Бэкэнд',
    color: 'text-accent',
    bg: 'oklch(0.65 0.22 295 / 0.1)',
    border: 'oklch(0.65 0.22 295 / 0.2)',
    skills: ['Node.js', 'Express.js', 'Apollo GraphQL', 'REST API'],
  },
  {
    title: 'Мэдээллийн сан',
    color: 'text-primary',
    bg: 'oklch(0.78 0.18 200 / 0.1)',
    border: 'oklch(0.78 0.18 200 / 0.2)',
    skills: ['MongoDB', 'MySQL', 'PostgreSQL'],
  },
  {
    title: 'Тест',
    color: 'text-accent',
    bg: 'oklch(0.65 0.22 295 / 0.1)',
    border: 'oklch(0.65 0.22 295 / 0.2)',
    skills: ['Cypress', 'Jest', 'Нэгж тест', 'Интеграцийн тест', 'E2E тест'],
  },
  {
    title: 'Клауд / DevOps',
    color: 'text-primary',
    bg: 'oklch(0.78 0.18 200 / 0.1)',
    border: 'oklch(0.78 0.18 200 / 0.2)',
    skills: ['AWS', 'Azure', 'GCP', 'Firebase', 'Vercel'],
  },
  {
    title: 'Инженерчлэл',
    color: 'text-accent',
    bg: 'oklch(0.65 0.22 295 / 0.1)',
    border: 'oklch(0.65 0.22 295 / 0.2)',
    skills: ['Өгөгдлийн бүтэц', 'Алгоритм', 'Өргөтгөх системүүд', 'Тархсан системүүд'],
  },
]

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  }
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
  }
  const badgeItem = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: 'backOut' } },
  }

  return (
    <section id="skills" className="py-28 relative" ref={ref}>
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="flex flex-col gap-14"
        >
          {/* Header */}
          <motion.div variants={item} className="flex flex-col gap-3">
            <span className="text-xs font-medium tracking-widest uppercase text-primary">
              02 — Технологийн Стек
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Чадвар &amp; <span className="gradient-text">Технологиуд</span>
            </h2>
            <p className="text-muted-foreground max-w-lg leading-relaxed">
              Хөгжүүлэлтийн бүх үе шатыг хамрах цогц хэрэгслийн багц —
              пиксель нарийвчлалтай UI-аас өргөтгөх боломжтой тархсан системүүд хүртэл.
            </p>
          </motion.div>

          {/* Category grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map(({ title, color, bg, border, skills }) => (
              <motion.div
                key={title}
                variants={item}
                whileHover={{ y: -3 }}
                className="glass rounded-2xl p-6 flex flex-col gap-4 border-border/40 hover:border-primary/20 transition-colors duration-300"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: color.includes('primary')
                      ? 'oklch(0.78 0.18 200)'
                      : 'oklch(0.65 0.22 295)' }}
                  />
                  <h3 className={`font-semibold text-sm ${color}`}>{title}</h3>
                </div>
                <motion.div
                  variants={container}
                  initial="hidden"
                  animate={inView ? 'show' : 'hidden'}
                  className="flex flex-wrap gap-2"
                >
                  {skills.map((skill) => (
                    <motion.span
                      key={skill}
                      variants={badgeItem}
                      whileHover={{ scale: 1.05 }}
                      className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium text-foreground transition-all duration-200 cursor-default"
                      style={{
                        background: bg,
                        border: `1px solid ${border}`,
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
