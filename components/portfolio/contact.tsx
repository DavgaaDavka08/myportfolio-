'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Github, Linkedin, Twitter, Send, MapPin, Clock } from 'lucide-react'

const socials = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/iderbat', handle: '@iderbat' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/iderbat', handle: 'Iderbat D.' },
  { icon: Twitter, label: 'Twitter', href: 'https://twitter.com/iderbat', handle: '@iderbat' },
  { icon: Mail, label: 'Имэйл', href: 'mailto:iderbat@example.com', handle: 'iderbat@example.com' },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    await new Promise((r) => setTimeout(r, 1200))
    setSending(false)
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  }
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section id="contact" className="py-28 relative" ref={ref}>
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-64 opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, oklch(0.78 0.18 200 / 0.5), transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="flex flex-col gap-14"
        >
          {/* Header */}
          <motion.div variants={item} className="flex flex-col gap-3 text-center items-center">
            <span className="text-xs font-medium tracking-widest uppercase text-primary">
              05 — Холбоо барих
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Хамтран{' '}
              <span className="gradient-text">Ажиллацгаая</span>
            </h2>
            <p className="text-muted-foreground max-w-lg leading-relaxed">
              Сонирхолтой төсөл, ажлын боломж, эсвэл зүгээр л холбоо барихыг хүсэж байвал —
              миний имэйл үргэлж нээлттэй.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-10">
            {/* Info panel */}
            <motion.div variants={item} className="flex flex-col gap-6">
              {/* Info cards */}
              <div className="flex flex-col gap-3">
                <div className="glass rounded-2xl p-5 border-border/40 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: 'oklch(0.78 0.18 200 / 0.1)' }}>
                    <MapPin size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Байршил</p>
                    <p className="text-sm font-medium text-foreground">Монгол / Дэлхийн хаанаас ч</p>
                  </div>
                </div>
                <div className="glass rounded-2xl p-5 border-border/40 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: 'oklch(0.78 0.18 200 / 0.1)' }}>
                    <Clock size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Боломж</p>
                    <p className="text-sm font-medium text-foreground">
                      Байнгын болон фрилансын ажлын байранд нээлттэй
                    </p>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div className="grid grid-cols-2 gap-3">
                {socials.map(({ icon: Icon, label, href, handle }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="glass rounded-2xl p-4 border-border/40 hover:border-primary/30 transition-all duration-200 group flex items-center gap-3"
                  >
                    <Icon size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
                    <div>
                      <p className="text-xs font-medium text-foreground">{label}</p>
                      <p className="text-xs text-muted-foreground truncate">{handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Contact form */}
            <motion.div variants={item}>
              <div className="glass rounded-2xl p-7 border-border/40">
                {sent ? (
                  <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                    <div className="w-14 h-14 rounded-full flex items-center justify-center"
                      style={{ background: 'oklch(0.78 0.18 200 / 0.1)' }}>
                      <Send size={22} className="text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground">Мессеж илгээгдлээ!</h3>
                    <p className="text-sm text-muted-foreground">
                      Холбоо барьсанд баярлалаа. 24 цагийн дотор хариу илгээх болно.
                    </p>
                    <button
                      onClick={() => setSent(false)}
                      className="text-sm text-primary hover:underline"
                    >
                      Дахин мессеж илгээх
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <h3 className="font-semibold text-foreground text-lg">Мессеж илгээх</h3>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="name" className="text-xs text-muted-foreground font-medium">
                          Нэр
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Таны нэр"
                          className="rounded-xl px-4 py-3 text-sm bg-secondary/50 border border-border/60 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="text-xs text-muted-foreground font-medium">
                          Имэйл
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="та@company.com"
                          className="rounded-xl px-4 py-3 text-sm bg-secondary/50 border border-border/60 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="message" className="text-xs text-muted-foreground font-medium">
                        Мессеж
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Төсөл эсвэл ажлын боломжийнхоо тухай хэлээрэй..."
                        className="rounded-xl px-4 py-3 text-sm bg-secondary/50 border border-border/60 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={sending}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium text-sm bg-primary text-primary-foreground hover:opacity-90 transition-all duration-200 glow-cyan disabled:opacity-60"
                    >
                      {sending ? (
                        <>
                          <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                          Илгээж байна...
                        </>
                      ) : (
                        <>
                          <Send size={15} />
                          Мессеж илгээх
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
