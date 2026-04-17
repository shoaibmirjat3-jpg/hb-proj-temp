import { motion } from "framer-motion"

interface SectionHeaderProps {
  title: string
  subtitle?: string
  badge?: string
  align?: "left" | "center"
  glowColor?: "teal" | "gold" | "purple"
  className?: string
}

export function SectionHeader({
  title,
  subtitle,
  badge,
  align = "center",
  glowColor = "teal",
  className = "",
}: SectionHeaderProps) {
  const gradients: Record<string, string> = {
    teal: "linear-gradient(135deg, #ffffff 0%, hsl(190 80% 65%) 60%, hsl(190 80% 45%) 100%)",
    gold: "linear-gradient(135deg, #ffffff 0%, hsl(43 90% 70%) 60%, hsl(43 80% 50%) 100%)",
    purple: "linear-gradient(135deg, #ffffff 0%, hsl(262 70% 75%) 60%, hsl(262 60% 55%) 100%)",
  }

  return (
    <div className={`mb-14 ${align === "center" ? "text-center" : "text-left"} ${className}`}>
      {badge && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={align === "center" ? "flex justify-center mb-4" : "mb-4"}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            {badge}
          </span>
        </motion.div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-5"
        style={{
          background: gradients[glowColor],
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={`text-foreground/50 text-lg max-w-2xl leading-relaxed ${align === "center" ? "mx-auto" : ""}`}
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className={`mt-6 h-px bg-gradient-to-r ${align === "center" ? "max-w-xs mx-auto" : "max-w-xs"} from-transparent via-primary/40 to-transparent`}
      />
    </div>
  )
}
