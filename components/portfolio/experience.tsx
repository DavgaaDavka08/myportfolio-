'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Briefcase, GraduationCap, Award } from 'lucide-react'

const experiences = [
  {
    type: 'work',
    icon: Briefcase,
    title: 'Програм хангамжийн хөгжүүлэгч',
    org: 'Академийн & Freelance Төслүүд',
    period: '2022 — Одоог хүртэл',
    color: 'text-primary',
    border: 'border-primary/30',
    dotColor: 'bg-primary',
    points: [
      'React, Next.js, Node.js, GraphQL ашиглан бүрэн стек вэб програмуудыг бүтээсэн',
      'Зохих баталгаажуулалт болон нэвтрэлт бүхий RESTful болон GraphQL API хэрэгжүүлсэн',
      'AWS, GCP, Vercel дээр клауд дэд бүтцийг байрлуулж удирдсан',
      'Jest, Cypress болон интеграцийн тестийг ашиглан өндөр тестийн бүрхэцийг хадгалсан',
      'PostgreSQL, MySQL, MongoDB харилцааны болон NoSQL мэдээллийн сангуудтай ажилласан',
    ],
  },
  {
    type: 'leadership',
    icon: Award,
    title: 'Волейболын дасгалжуулагч',
    org: 'Алтай Барс Клуб',
    period: '2019 — 2022',
    color: 'text-accent',
    border: 'border-accent/30',
    dotColor: 'bg-accent',
    points: [
      'Тамирчдын багийг сахилга бат, хамтын ажиллагааг хөгжүүлэхэд удирдаж зөвлөсөн',
      'Хувь хүний өсөлт, гүйцэтгэлд чиглэсэн сургалтын хөтөлбөрүүдийг боловсруулсан',
      'Дарамт дор хүчтэй харилцааны болон манлайллын чадваруудаа хөгжүүлсэн',
      'Багийн стратеги, логистик болон тоглогчдын хөгжлийн төлөвлөгөөг удирдсан',
    ],
  },
]

const education = [
  {
    degree: 'Мэдээллийн технологийн бакалавр',
    institution: 'Технологийн Их Сургууль',
    period: '2021 — 2025',
    note: 'Бүрэн Стек Хөгжүүлэлт, Клауд Тооцоолол болон Тархсан Системүүдэд анхаарал хандуулсан',
  },
]

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  }
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section id="experience" className="py-28 relative" ref={ref}>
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
              03 — Намтар
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Туршлага &amp; <span className="gradient-text">Боловсрол</span>
            </h2>
          </motion.div>

          {/* Experience cards */}
          <div className="flex flex-col gap-5">
            {experiences.map((exp) => {
              const Icon = exp.icon
              return (
                <motion.div
                  key={exp.title}
                  variants={item}
                  whileHover={{ y: -2 }}
                  className={`glass rounded-2xl p-7 border-border/40 hover:${exp.border} transition-colors duration-300`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                    {/* Icon */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: exp.color.includes('primary')
                          ? 'oklch(0.78 0.18 200 / 0.1)'
                          : 'oklch(0.65 0.22 295 / 0.1)',
                      }}
                    >
                      <Icon size={22} className={exp.color} />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-1">
                        <h3 className="font-semibold text-foreground">{exp.title}</h3>
                        <span className="text-xs px-2 py-0.5 rounded-full glass text-muted-foreground">
                          {exp.period}
                        </span>
                      </div>
                      <p className={`text-sm font-medium ${exp.color} mb-4`}>{exp.org}</p>
                      <ul className="flex flex-col gap-2">
                        {exp.points.map((point, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                            <span className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${exp.dotColor}`} />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Education */}
          <motion.div variants={item}>
            <h3 className="text-xl font-semibold text-foreground mb-5 flex items-center gap-2">
              <GraduationCap size={20} className="text-primary" />
              Боловсрол
            </h3>
            <div className="flex flex-col gap-4">
              {education.map((edu) => (
                <div
                  key={edu.degree}
                  className="glass rounded-2xl p-6 border-border/40"
                >
                  <div className="flex flex-wrap items-center gap-3 mb-1">
                    <h4 className="font-semibold text-foreground">{edu.degree}</h4>
                    <span className="text-xs px-2 py-0.5 rounded-full glass text-muted-foreground">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-sm text-primary font-medium mb-2">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground">{edu.note}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
