"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, Download, Mail, Github, ChevronRight } from "lucide-react";

const stats = [
  { value: "3+", label: "Жил бүтээсэн" },
  { value: "10+", label: "Дуусгасан төсөл" },
  { value: "6+", label: "Технологийн стек" },
  { value: "100%", label: "Хариуцлага" },
];

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      a: number;
    }[] = [];
    for (let i = 0; i < 70; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.2 + 0.4,
        a: Math.random() * 0.35 + 0.08,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(120, 180, 255, ${p.a})`;
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(100, 160, 255, ${0.06 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Animated canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Ambient gradient blobs */}
      <div
        className="absolute top-0 left-0 w-[700px] h-[700px] -translate-x-1/3 -translate-y-1/3 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.78 0.18 200 / 0.12), transparent 65%)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] translate-x-1/3 translate-y-1/3 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.65 0.22 295 / 0.12), transparent 65%)",
        }}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.97 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(0.97 0 0) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-center">
          {/* ── Left content ── */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-7"
          >
            {/* Status badge */}
            <motion.div variants={item} className="flex items-center gap-2 w-fit">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium glass border-primary/30 text-primary">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Ажлын боломжид нээлттэй
              </span>
            </motion.div>

            {/* Title */}
            <motion.div variants={item}>
              <h1 className="text-5xl sm:text-6xl lg:text-[5.5rem] font-bold leading-[1.05] tracking-tight">
                <span className="text-foreground/90">Iderbat</span>
                <br />
                <span className="gradient-text text-glow-cyan">Dagvadorj</span>
              </h1>
              <p className="mt-3 text-base sm:text-lg font-medium text-primary/80 tracking-wide">
                Бүрэн Стек Хөгжүүлэгч
              </p>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={item}
              className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-[520px]"
            >
              Орчин үеийн технологиудыг ашиглан өргөтгөх боломжтой вэб
              програмуудыг бүтээх туршлагатай, анхааралтай бөгөөд өндөр урам
              зоригтой хөгжүүлэгч. Цэвэр код. Зоримог санаа. Бодит үр дүн.
            </motion.p>

            {/* CTA row */}
            <motion.div variants={item} className="flex flex-wrap gap-3">
              <button
                onClick={() =>
                  document
                    .querySelector("#projects")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm bg-primary text-primary-foreground hover:opacity-90 active:scale-95 transition-all duration-200 glow-cyan"
              >
                Төслүүд үзэх
                <ChevronRight size={15} />
              </button>
              <a
                href="/resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm glass border-border/60 hover:border-primary/40 text-foreground active:scale-95 transition-all duration-200"
              >
                <Download size={15} />
                Намтар татах
              </a>
              <button
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm glass border-border/60 hover:border-accent/40 text-foreground active:scale-95 transition-all duration-200"
              >
                <Mail size={15} />
                Холбоо барих
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={item}
              className="flex gap-6 sm:gap-10 pt-2"
            >
              {stats.map(({ value, label }) => (
                <div key={label} className="flex flex-col gap-0.5">
                  <span className="text-2xl sm:text-3xl font-bold gradient-text leading-none">
                    {value}
                  </span>
                  <span className="text-xs text-muted-foreground leading-tight mt-1">
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Quick social links */}
            <motion.div variants={item} className="flex items-center gap-4 pt-1">
              <span className="text-xs text-muted-foreground">Холбогдох:</span>
              <a
                href="https://github.com/iderbat"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors group"
              >
                <Github size={14} className="group-hover:text-primary transition-colors" />
                GitHub
              </a>
              <span className="text-border">·</span>
              <a
                href="mailto:iderbat@example.com"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                iderbat@example.com
              </a>
            </motion.div>
          </motion.div>

          {/* ── Right — Profile card ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Outer ambient glow */}
              <div
                className="absolute inset-[-20px] rounded-full opacity-30 pointer-events-none"
                style={{
                  background:
                    "conic-gradient(from 180deg, oklch(0.78 0.18 200 / 0.4), oklch(0.65 0.22 295 / 0.4), oklch(0.78 0.18 200 / 0.4))",
                  filter: "blur(30px)",
                }}
              />
              {/* Spinning ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-3px] rounded-full"
                style={{
                  background:
                    "conic-gradient(from 0deg, oklch(0.78 0.18 200), transparent 55%, oklch(0.65 0.22 295), transparent 80%)",
                  borderRadius: "9999px",
                }}
              />
              {/* Profile image */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-2 border-border/40"
                style={{ background: 'oklch(0.12 0.015 265)' }}
              >
                <Image
                  src="/profile.jpg"
                  alt="Iderbat Dagvadorj — Full Stack Developer"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Status chip — top right */}
              <motion.div
                initial={{ opacity: 0, x: 20, y: -10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 1.1, duration: 0.5 }}
                className="absolute -right-4 top-10 glass rounded-2xl px-3.5 py-2.5 text-xs font-medium text-foreground border-primary/30 shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span>Ажилд бэлэн</span>
                </div>
              </motion.div>
              {/* Stack chip — bottom left */}
              <motion.div
                initial={{ opacity: 0, x: -20, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 1.3, duration: 0.5 }}
                className="absolute -left-6 bottom-14 glass rounded-2xl px-3.5 py-2.5 text-xs font-medium text-foreground border-accent/30 shadow-lg"
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-accent font-bold text-sm">Full Stack</span>
                  <span className="text-muted-foreground">React · Node · Cloud</span>
                </div>
              </motion.div>
              {/* Experience chip — bottom right */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5, duration: 0.5 }}
                className="absolute -right-2 bottom-8 glass rounded-2xl px-3 py-2 text-xs font-medium text-foreground border-border/30 shadow-lg"
              >
                <div className="flex flex-col gap-0.5 text-center">
                  <span className="text-primary font-bold text-base leading-none">3+</span>
                  <span className="text-muted-foreground text-[10px]">Жил</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-[10px] tracking-widest uppercase opacity-60">
            Доош гүйлгэх
          </span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          >
            <ArrowDown size={14} className="opacity-60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
