'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Brain, Code2, Trophy, Users, Github, Linkedin, Twitter, Mail, ExternalLink } from 'lucide-react'

const traits = [
  {
    icon: Brain,
    title: 'Бүтээлч сэтгэлгээ',
    desc: 'Фронтенд болон бэкэнд системд нарийн анхаарал хандуулж, шинэлэг асуудал шийдвэрлэх чадвартай.',
    color: 'text-primary',
    bg: 'oklch(0.78 0.18 200 / 0.08)',
  },
  {
    icon: Code2,
    title: 'Цэвэр архитектур',
    desc: 'Дахин ашиглах боломжтой, сайн тестлэгдсэн, бүтээгдэхүүнтэй цуг өргөтгөх кодыг бичихэд хүсэл эрмэлзэлтэй.',
    color: 'text-accent',
    bg: 'oklch(0.65 0.22 295 / 0.08)',
  },
  {
    icon: Trophy,
    title: 'Тестийн соёл',
    desc: 'Нэгж, интеграц болон E2E тестэд — Cypress, Jest болон бусад хэрэгслүүдэд зориулагдсан.',
    color: 'text-primary',
    bg: 'oklch(0.78 0.18 200 / 0.08)',
  },
  {
    icon: Users,
    title: 'Манлайлал & Багийн ажил',
    desc: 'Спортын дасгалжуулагчаар ажиллаж, тамирчдыг сахилга бат, стратегиар удирдан манлайлах чадваруудаа хөгжүүлсэн.',
    color: 'text-accent',
    bg: 'oklch(0.65 0.22 295 / 0.08)',
  },
]

const statCards = [
  { value: '3+', label: 'Жил суралцаж бүтээсэн', color: 'text-primary' },
  { value: '10+', label: 'Дуусгасан төслүүд', color: 'text-accent' },
  { value: 'Бүрэн Стек', label: 'Бэлэн', color: 'text-primary' },
  { value: 'Баг', label: 'Манлайллын туршлага', color: 'text-accent' },
]

const socialLinks = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/iderbat', handle: '@iderbat' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/iderbat', handle: 'Iderbat D.' },
  { icon: Twitter, label: 'Twitter', href: 'https://twitter.com/iderbat', handle: '@iderbat' },
  { icon: Mail, label: 'Имэйл', href: 'mailto:iderbat@example.com', handle: 'iderbat@example.com' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  }
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section id="about" className="py-28 relative" ref={ref}>
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="flex flex-col gap-16"
        >
          {/* Header */}
          <motion.div variants={item} className="flex flex-col gap-4 max-w-2xl">
            <span className="text-xs font-medium tracking-widest uppercase text-primary">
              01 — Миний тухай
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
              Санаануудыг
              <br />
              <span className="gradient-text">бодит бүтээгдэхүүн болгох</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Би фронтенд болон бэкэнд системд хүчтэй суурьтай бүтээлч Бүрэн Стек Хөгжүүлэгч юм.
              Архитектураас UI хүртэл хурдан, өргөтгөх боломжтой, гоёмсог бүтээгдэхүүн бүтээхэд
              хүсэл эрмэлзэлтэй. Цэвэр код. Зоримог санаа. Бодит үр дүн.
            </p>
          </motion.div>

          {/* Trait cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {traits.map(({ icon: Icon, title, desc, color, bg }) => (
              <motion.div
                key={title}
                variants={item}
                whileHover={{ y: -4, scale: 1.01 }}
                className="glass rounded-2xl p-6 flex flex-col gap-4 border-border/40 hover:border-primary/20 transition-all duration-300 cursor-default"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: bg }}
                >
                  <Icon size={20} className={color} />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-foreground mb-1.5">{title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {statCards.map(({ value, label, color }) => (
              <motion.div
                key={label}
                variants={item}
                whileHover={{ scale: 1.02 }}
                className="glass rounded-2xl p-6 text-center border-border/40 hover:border-primary/20 transition-all duration-300 cursor-default"
              >
                <span className={`text-3xl font-bold block ${color}`}>{value}</span>
                <span className="text-xs text-muted-foreground mt-1.5 block leading-snug">{label}</span>
              </motion.div>
            ))}
          </div>

          {/* Social quick links */}
          <motion.div variants={item} className="flex flex-col gap-4">
            <span className="text-xs font-medium tracking-widest uppercase text-muted-foreground">
              Сошиал холбоос
            </span>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map(({ icon: Icon, label, href, handle }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl glass border-border/40 hover:border-primary/30 text-sm text-foreground transition-all duration-200 group"
                >
                  <Icon size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
                  <span className="font-medium">{label}</span>
                  <span className="text-muted-foreground text-xs">{handle}</span>
                  <ExternalLink size={11} className="text-muted-foreground/50 group-hover:text-primary/60 transition-colors" />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
