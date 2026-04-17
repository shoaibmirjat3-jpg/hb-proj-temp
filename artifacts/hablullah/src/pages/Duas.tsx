import { useState } from "react"
import { motion } from "framer-motion"
import { Search, Sun, Moon, Briefcase, Heart, Plane, ShieldAlert, Book, Users, Star } from "lucide-react"
import { Input } from "@/components/ui/input"
import { SectionHeader } from "@/components/SectionHeader"
import { IslamicPattern } from "@/components/IslamicPattern"
import { duasApi } from "@/lib/api"
import { useApi } from "@/hooks/useApi"

const CATEGORY_ICONS: Record<string, any> = {
  "Morning & Evening": Sun,
  "Morning": Sun,
  "Evening": Moon,
  "Travel": Plane,
  "Hardship": ShieldAlert,
  "Forgiveness": Heart,
  "Prayer": Book,
  "Knowledge": Book,
  "Family": Users,
  "Food & Drink": Star,
  "Daily": Star,
}

const CATEGORY_COLORS: Record<string, string> = {
  "Morning & Evening": "text-amber-400 bg-amber-400/10 border-amber-400/20",
  "Morning": "text-amber-400 bg-amber-400/10 border-amber-400/20",
  "Evening": "text-indigo-400 bg-indigo-400/10 border-indigo-400/20",
  "Travel": "text-sky-400 bg-sky-400/10 border-sky-400/20",
  "Hardship": "text-rose-400 bg-rose-400/10 border-rose-400/20",
  "Forgiveness": "text-pink-400 bg-pink-400/10 border-pink-400/20",
  "Prayer": "text-primary bg-primary/10 border-primary/20",
  "Knowledge": "text-teal-400 bg-teal-400/10 border-teal-400/20",
  "Family": "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  "Food & Drink": "text-orange-400 bg-orange-400/10 border-orange-400/20",
  "Daily": "text-secondary bg-secondary/10 border-secondary/20",
}

export default function Duas() {
  const [query, setQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")
  const [expanded, setExpanded] = useState<number | null>(null)

  const { data, loading } = useApi(() => duasApi.getDuas(), [])
  const all: any[] = data?.duas ?? []
  const categories = ["All", ...Array.from(new Set(all.map(d => d.category)))]

  const filtered = all.filter(d => {
    const matchesCat = activeCategory === "All" || d.category === activeCategory
    const matchesQ = !query ||
      d.title.toLowerCase().includes(query.toLowerCase()) ||
      d.translation.toLowerCase().includes(query.toLowerCase())
    return matchesCat && matchesQ
  })

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <IslamicPattern opacity={0.05} color="hsl(43 85% 55%)" />
        <div className="absolute inset-0 bg-gradient-to-b from-background to-background" />
        <div className="container relative z-10 px-4 md:px-8">
          <SectionHeader
            title="Duas & Supplications"
            subtitle="Connect with Allah through authentic duas for every moment of your day."
            align="left"
            className="max-w-2xl mb-8"
          />
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40 w-5 h-5" />
            <Input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search duas..."
              className="pl-12 h-14 rounded-xl bg-muted/30 border-white/8 focus-visible:ring-primary"
            />
          </div>
        </div>
      </section>

      <section className="flex-1 py-8">
        <div className="container px-4 md:px-8">
          {/* Category pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map(cat => {
              const Icon = CATEGORY_ICONS[cat]
              const colorClass = CATEGORY_COLORS[cat] ?? "text-foreground/60"
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                    activeCategory === cat
                      ? "bg-secondary text-secondary-foreground border-secondary"
                      : `glass border-white/8 text-foreground/60 hover:text-foreground`
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  {cat}
                </button>
              )
            })}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="glass rounded-2xl border border-white/6 p-6 animate-pulse h-40" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map((dua, i) => {
                const Icon = CATEGORY_ICONS[dua.category] ?? Star
                const colorClass = CATEGORY_COLORS[dua.category] ?? "text-secondary bg-secondary/10 border-secondary/20"
                const isExpanded = expanded === dua.id
                return (
                  <motion.div
                    key={dua.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="glass border border-white/6 rounded-2xl p-6 hover:border-secondary/20 transition-all cursor-pointer"
                    onClick={() => setExpanded(isExpanded ? null : dua.id)}
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-lg border flex items-center justify-center ${colorClass}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-sm text-foreground">{dua.title}</h3>
                          <span className="text-xs text-foreground/40">{dua.category}</span>
                        </div>
                      </div>
                      {dua.isFeatured && (
                        <span className="text-xs bg-secondary/10 text-secondary border border-secondary/20 px-2 py-0.5 rounded-full flex-shrink-0">
                          Featured
                        </span>
                      )}
                    </div>

                    <p className="text-right text-xl font-arabic text-secondary/80 mb-3 leading-loose">{dua.arabicText}</p>
                    <p className="text-sm text-foreground/50 italic mb-2">{dua.transliteration}</p>

                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="overflow-hidden"
                      >
                        <p className="text-sm text-foreground/70 border-t border-white/6 pt-3 mt-1 leading-relaxed">
                          {dua.translation}
                        </p>
                        {dua.source && (
                          <p className="text-xs text-foreground/30 mt-2">Source: {dua.source}</p>
                        )}
                      </motion.div>
                    )}
                    {!isExpanded && (
                      <p className="text-xs text-primary/60 mt-2">Tap to see translation</p>
                    )}
                  </motion.div>
                )
              })}
              {filtered.length === 0 && !loading && (
                <div className="col-span-2 text-center py-20 text-foreground/40">
                  <Heart className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>No duas found.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
