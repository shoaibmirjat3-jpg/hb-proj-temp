import { motion, useScroll, useTransform } from "framer-motion"
import { Link } from "wouter"
import {
  BookOpen, Heart, PlayCircle, Calendar, Users, Star,
  ChevronRight, Sparkles, Globe, Shield, Zap, ArrowRight
} from "lucide-react"
import { SectionHeader } from "@/components/SectionHeader"
import { IslamicPattern, FloatingIslamicShape, IslamicGeometricBorder } from "@/components/IslamicPattern"
import { TiltCard } from "@/components/TiltCard"
import { Button } from "@/components/ui/button"
import { useRef } from "react"

const MODULES = [
  {
    title: "Quran Hub",
    desc: "Word-by-word translations, beautiful recitations, and Tajweed guidance.",
    icon: BookOpen,
    href: "/quran",
    glowColor: "rgba(0, 200, 212, 0.15)",
    badge: "Core",
    color: "primary",
  },
  {
    title: "Hadith Hub",
    desc: "Authentic collections from Sahih Bukhari, Muslim, and more.",
    icon: Shield,
    href: "/hadith",
    glowColor: "rgba(212, 175, 55, 0.15)",
    badge: "Essential",
    color: "secondary",
  },
  {
    title: "Daily Duas",
    desc: "Supplications for every moment — morning, evening, travel, and beyond.",
    icon: Heart,
    href: "/duas",
    glowColor: "rgba(139, 92, 246, 0.15)",
    badge: "Daily",
    color: "accent",
  },
  {
    title: "Islamic Topics",
    desc: "Articles on Seerah, Aqeeda, Fiqh, and guidance for modern life.",
    icon: Globe,
    href: "/topics",
    glowColor: "rgba(0, 200, 212, 0.15)",
    badge: "Learning",
    color: "primary",
  },
  {
    title: "Videos & Lectures",
    desc: "Inspiring talks from respected scholars, educators, and speakers.",
    icon: PlayCircle,
    href: "/videos",
    glowColor: "rgba(212, 175, 55, 0.15)",
    badge: "Media",
    color: "secondary",
  },
  {
    title: "Events",
    desc: "Join virtual and in-person meetups, webinars, and study circles.",
    icon: Calendar,
    href: "/events",
    glowColor: "rgba(139, 92, 246, 0.15)",
    badge: "Live",
    color: "accent",
  },
]

const STATS = [
  { value: "50K+", label: "Active Learners" },
  { value: "1,200+", label: "Articles & Lectures" },
  { value: "114", label: "Surahs Covered" },
  { value: "40+", label: "Countries Reached" },
]

const FEATURES = [
  {
    icon: Zap,
    title: "Youth-First Design",
    desc: "Built specifically for young Muslims navigating faith in the modern world.",
  },
  {
    icon: Shield,
    title: "Authentic Sources",
    desc: "Every piece of content reviewed against verified Islamic scholarship.",
  },
  {
    icon: Globe,
    title: "Global Community",
    desc: "Connect with Muslims from over 40 countries in a safe, moderated space.",
  },
  {
    icon: Sparkles,
    title: "Daily Inspiration",
    desc: "Hadith of the day, morning azkar reminders, and weekly study guides.",
  },
]

export default function Home() {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <div className="flex flex-col min-h-screen overflow-hidden">

      {/* ========== HERO SECTION ========== */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        data-testid="section-hero"
      >
        {/* Background layers */}
        <div className="absolute inset-0 z-0">
          {/* Deep radial gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background" />
          {/* Center glow */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[600px] h-[600px] bg-primary/8 rounded-full blur-[120px]" />
          </div>
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-secondary/6 rounded-full blur-[100px]" />
          <div className="absolute top-20 right-1/4 w-[300px] h-[300px] bg-accent/6 rounded-full blur-[80px]" />
        </div>

        {/* Islamic patterns */}
        <IslamicPattern opacity={0.05} color="hsl(190 80% 50%)" />

        {/* Floating geometric shapes */}
        <FloatingIslamicShape
          className="top-20 left-10 float-slow"
          size={180}
          color="rgba(0, 200, 212, 0.05)"
          delay={0}
        />
        <FloatingIslamicShape
          className="bottom-24 right-8 float-slow"
          size={140}
          color="rgba(212, 175, 55, 0.05)"
          delay={2}
        />
        <FloatingIslamicShape
          className="top-1/3 right-20 float-medium"
          size={100}
          color="rgba(139, 92, 246, 0.05)"
          delay={1}
        />

        {/* Hero content */}
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 container px-4 md:px-8 text-center mt-20"
        >
          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center mb-8"
          >
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium"
              data-testid="badge-welcome"
            >
              <Star className="w-3.5 h-3.5" />
              Hold Firm. Stay Guided.
              <Star className="w-3.5 h-3.5" />
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-[1.05] tracking-tight"
          >
            <span
              style={{
                background: "linear-gradient(135deg, #ffffff 0%, hsl(190 80% 80%) 40%, hsl(190 80% 55%) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                display: "block",
              }}
            >
              A Youth-Oriented
            </span>
            <span
              style={{
                background: "linear-gradient(135deg, hsl(43 90% 75%) 0%, hsl(43 85% 55%) 60%, hsl(43 80% 45%) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                display: "block",
              }}
            >
              Path to Guidance
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-foreground/50 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Watch podcasts, reels, and Quranic lessons that connect faith to
            everyday life and help youth apply Sunnah in practical ways.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/quran" data-testid="link-begin-learning">
              <Button
                size="lg"
                className="relative overflow-hidden h-14 px-8 text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl shimmer"
                data-testid="button-begin-learning"
              >
                Begin Learning
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/community" data-testid="link-join-community">
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 text-base font-semibold rounded-xl border-white/10 text-foreground/70 hover:text-foreground hover:bg-white/5 hover:border-white/20"
                data-testid="button-join-community"
              >
                Join Community
              </Button>
            </Link>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto"
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center" data-testid={`stat-${stat.label.toLowerCase().replace(/\s/g, "-")}`}>
                <div
                  className="font-serif text-2xl md:text-3xl font-bold"
                  style={{
                    background: "linear-gradient(135deg, hsl(190 80% 65%), hsl(43 85% 60%))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-foreground/40 mt-1 tracking-wide">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
      </section>

      {/* ========== MODULES GRID ========== */}
      <section className="relative py-28 overflow-hidden" data-testid="section-modules">
        <IslamicPattern opacity={0.04} color="hsl(43 85% 55%)" />
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/4 rounded-full blur-[120px]" />
        </div>

        <div className="container px-4 md:px-8 relative z-10">
          <SectionHeader
            title="Explore Knowledge"
            subtitle="Curated Islamic content for your daily spiritual journey — from Quran to modern life guidance."
            badge="Modules"
            glowColor="teal"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MODULES.map((module, i) => (
              <motion.div
                key={module.title}
                initial={{ opacity: 0, y: 30, rotateX: 15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                data-testid={`card-module-${module.title.toLowerCase().replace(/\s/g, "-")}`}
              >
                <TiltCard
                  className="h-full rounded-2xl glass border border-white/6 overflow-hidden"
                  glowColor={module.glowColor}
                >
                  <Link href={module.href} className="block h-full p-7 group">
                    {/* Badge */}
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-semibold uppercase tracking-widest text-foreground/30 px-2 py-0.5 rounded bg-white/5">
                        {module.badge}
                      </span>
                      <ChevronRight className="w-4 h-4 text-foreground/20 group-hover:text-primary group-hover:translate-x-1 transition-all duration-200" />
                    </div>

                    {/* Icon */}
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 ${
                      module.color === "primary" ? "bg-primary/10 border border-primary/20" :
                      module.color === "secondary" ? "bg-secondary/10 border border-secondary/20" :
                      "bg-accent/10 border border-accent/20"
                    }`}>
                      <module.icon className={`w-6 h-6 ${
                        module.color === "primary" ? "text-primary" :
                        module.color === "secondary" ? "text-secondary" :
                        "text-accent"
                      }`} />
                    </div>

                    {/* Content */}
                    <h3 className="font-serif text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                      {module.title}
                    </h3>
                    <p className="text-foreground/50 text-sm leading-relaxed">{module.desc}</p>

                    {/* Bottom line */}
                    <div className="mt-5 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Link>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CATEGORIES SECTION (like hablullah.live) ========== */}
      <section className="relative py-24 overflow-hidden" data-testid="section-categories">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5" />
        <div className="container px-4 md:px-8 relative z-10">
          <SectionHeader
            title="Categories"
            subtitle="Explore Islamic knowledge organized by the topics that matter most to you."
            badge="Browse"
            glowColor="gold"
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {[
              { label: "QURAN", icon: BookOpen, href: "/quran", desc: "Recitation & Study", color: "primary" },
              { label: "DUA", icon: Heart, href: "/duas", desc: "Daily Supplications", color: "accent" },
              { label: "SEERAH", icon: Star, href: "/topics", desc: "Prophet's Life", color: "secondary" },
              { label: "HADITH", icon: Shield, href: "/hadith", desc: "Authentic Sayings", color: "primary" },
              { label: "SOCIETY", icon: Users, href: "/community", desc: "Community & Life", color: "accent" },
            ].map((cat, i) => (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.5 }}
                data-testid={`card-category-${cat.label.toLowerCase()}`}
              >
                <Link href={cat.href}>
                  <TiltCard
                    className={`rounded-2xl glass border overflow-hidden cursor-pointer ${
                      cat.color === "primary" ? "border-primary/10 hover:border-primary/30" :
                      cat.color === "secondary" ? "border-secondary/10 hover:border-secondary/30" :
                      "border-accent/10 hover:border-accent/30"
                    }`}
                    glowColor={
                      cat.color === "primary" ? "rgba(0, 200, 212, 0.2)" :
                      cat.color === "secondary" ? "rgba(212, 175, 55, 0.2)" :
                      "rgba(139, 92, 246, 0.2)"
                    }
                    intensity={8}
                  >
                    <div className="p-6 text-center group">
                      <div className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 ${
                        cat.color === "primary" ? "bg-primary/10" :
                        cat.color === "secondary" ? "bg-secondary/10" :
                        "bg-accent/10"
                      }`}>
                        <cat.icon className={`w-7 h-7 ${
                          cat.color === "primary" ? "text-primary" :
                          cat.color === "secondary" ? "text-secondary" :
                          "text-accent"
                        }`} />
                      </div>
                      <div className={`font-serif font-bold text-sm uppercase tracking-widest mb-1 ${
                        cat.color === "primary" ? "text-primary" :
                        cat.color === "secondary" ? "text-secondary" :
                        "text-accent"
                      }`}>
                        {cat.label}
                      </div>
                      <div className="text-foreground/40 text-xs">{cat.desc}</div>
                    </div>
                  </TiltCard>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== COMMUNITY SECTION ========== */}
      <section className="relative py-28 overflow-hidden" data-testid="section-community">
        <IslamicPattern opacity={0.04} color="hsl(262 60% 65%)" />
        <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="container px-4 md:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Image side */}
            <motion.div
              initial={{ opacity: 0, x: -60, rotateY: 10 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="lg:w-1/2 perspective-1000"
              data-testid="section-community-image"
            >
              <div className="relative">
                <div className="rounded-3xl overflow-hidden border border-white/8 relative">
                  <img
                    src="/images/community-section.png"
                    alt="Muslim community learning together"
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="glass rounded-xl p-4 border border-white/10">
                      <p className="text-foreground/80 text-sm font-medium leading-relaxed mb-2">
                        "Hablullah changed how I understand my deen. It's designed for people like me."
                      </p>
                      <p className="text-primary text-xs font-semibold">— Sarah, 22, Community Member</p>
                    </div>
                  </div>
                </div>
                {/* Floating glow */}
                <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -top-8 -left-8 w-32 h-32 bg-secondary/10 rounded-full blur-2xl pointer-events-none" />
              </div>
            </motion.div>

            {/* Content side */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="lg:w-1/2"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase tracking-widest mb-6">
                <Users className="w-3.5 h-3.5" />
                Community
              </span>
              <h2
                className="font-serif text-4xl md:text-5xl font-bold mb-6 leading-tight"
                style={{
                  background: "linear-gradient(135deg, #ffffff 0%, hsl(262 70% 75%) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                More than a website. A worldwide family.
              </h2>
              <p className="text-foreground/50 text-lg leading-relaxed mb-8">
                Connect with mentors, ask questions in a safe space, find convert support,
                and meet youth navigating the same challenges you are — across 40+ countries.
              </p>
              <ul className="space-y-3 mb-10">
                {[
                  "Live Q&A Sessions with Scholars",
                  "Mentorship Programs",
                  "Convert Support Circles",
                  "Youth Study Groups",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-foreground/70 text-sm" data-testid={`feature-${item.toLowerCase().replace(/\s/g, "-")}`}>
                    <div className="w-5 h-5 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <IslamicGeometricBorder className="mb-8 max-w-xs" />
              <Link href="/community">
                <Button
                  size="lg"
                  className="h-12 px-8 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold rounded-xl"
                  data-testid="button-explore-community"
                >
                  Explore Community
                  <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========== FEATURES ROW ========== */}
      <section className="relative py-20 overflow-hidden" data-testid="section-features">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent" />

        <div className="container px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="glass rounded-2xl p-6 border border-white/6 hover:border-primary/20 transition-colors group"
                data-testid={`card-feature-${feat.title.toLowerCase().replace(/\s/g, "-")}`}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feat.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-serif text-base font-bold mb-2 text-foreground">{feat.title}</h3>
                <p className="text-foreground/50 text-sm leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== DONATION CTA ========== */}
      <section className="relative py-28 overflow-hidden" data-testid="section-donate-cta">
        <IslamicPattern opacity={0.06} color="hsl(43 85% 55%)" />

        {/* Glow orbs */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[700px] h-[400px] bg-secondary/8 rounded-full blur-[100px]" />
        </div>

        <div className="container relative z-10 px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-semibold uppercase tracking-widest mb-8">
              <Sparkles className="w-3.5 h-3.5" />
              Support the Mission
            </span>

            <h2
              className="font-serif text-4xl md:text-6xl font-bold mb-6 leading-tight"
              style={{
                background: "linear-gradient(135deg, #ffffff 0%, hsl(43 90% 70%) 50%, hsl(43 80% 50%) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Spread Beneficial Knowledge
            </h2>

            <p className="text-foreground/50 text-lg mb-4 leading-relaxed">
              "When a person dies, his deeds come to an end except for three: ongoing charity, knowledge that is benefited from, and a righteous child who prays for him."
            </p>
            <p className="text-secondary/80 text-sm font-semibold mb-10">— Sahih Muslim</p>

            <div className="glass rounded-2xl border border-secondary/15 p-8 mb-8">
              <div className="grid grid-cols-3 gap-6 mb-8">
                {[["$10", "Monthly"], ["$50", "One-Time"], ["$100", "Supporter"]].map(([amount, label]) => (
                  <div
                    key={amount}
                    className="rounded-xl border border-secondary/15 p-4 cursor-pointer hover:border-secondary/40 hover:bg-secondary/5 transition-all"
                    data-testid={`button-donate-${amount.replace("$", "")}`}
                  >
                    <div className="font-serif text-xl font-bold text-secondary">{amount}</div>
                    <div className="text-xs text-foreground/40 mt-1">{label}</div>
                  </div>
                ))}
              </div>

              <Link href="/donate">
                <Button
                  size="lg"
                  className="w-full h-14 text-base font-bold bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-xl shimmer"
                  data-testid="button-donate-cta"
                >
                  Support Hablullah
                  <Sparkles className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
