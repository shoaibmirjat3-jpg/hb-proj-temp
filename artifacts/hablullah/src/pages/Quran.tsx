import { useState } from "react"
import { motion } from "framer-motion"
import { Search, BookOpen, Grid3X3, List } from "lucide-react"
import { SectionHeader } from "@/components/SectionHeader"
import { Input } from "@/components/ui/input"
import { IslamicPattern } from "@/components/IslamicPattern"
import { quranApi } from "@/lib/api"
import { useApi } from "@/hooks/useApi"

export default function Quran() {
  const [query, setQuery] = useState("")
  const [view, setView] = useState<"list" | "grid">("grid")

  const { data, loading } = useApi(() => quranApi.getSurahs(), [])
  const surahs: any[] = data?.surahs ?? []

  const filtered = query
    ? surahs.filter(s =>
        s.nameEnglish.toLowerCase().includes(query.toLowerCase()) ||
        s.nameTransliteration.toLowerCase().includes(query.toLowerCase())
      )
    : surahs

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <IslamicPattern opacity={0.05} />
        <div className="absolute inset-0 bg-gradient-to-b from-background to-background" />
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-20 pointer-events-none hidden md:block">
          <img src="/images/quran-section.png" alt="" className="w-full h-full object-cover rounded-l-[100px]" />
        </div>
        <div className="container relative z-10 px-4 md:px-8">
          <SectionHeader
            title="The Noble Quran"
            subtitle="Read, study, and listen to the word of Allah with clear translations and beautiful recitations."
            align="left"
            className="max-w-2xl mb-8"
          />
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40 w-5 h-5" />
            <Input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search surahs..."
              className="pl-12 h-14 text-base rounded-xl bg-muted/30 border-white/8 focus-visible:ring-primary"
            />
          </div>
        </div>
      </section>

      {/* Surahs */}
      <section className="py-8 flex-1">
        <div className="container px-4 md:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-xl font-bold text-foreground">
              Surahs {!loading && <span className="text-foreground/40 text-base font-normal">({filtered.length})</span>}
            </h2>
            <div className="flex gap-2">
              <button
                onClick={() => setView("list")}
                className={`p-2 rounded-lg transition-all ${view === "list" ? "bg-primary text-primary-foreground" : "text-foreground/40 hover:text-foreground"}`}
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setView("grid")}
                className={`p-2 rounded-lg transition-all ${view === "grid" ? "bg-primary text-primary-foreground" : "text-foreground/40 hover:text-foreground"}`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {loading ? (
            <div className={`${view === "grid" ? "grid grid-cols-1 md:grid-cols-2 gap-4" : "space-y-3"}`}>
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="glass rounded-xl border border-white/6 p-4 animate-pulse h-20" />
              ))}
            </div>
          ) : view === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map((surah, i) => (
                <motion.div
                  key={surah.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="glass border border-white/6 rounded-xl p-4 flex items-center gap-4 hover:border-primary/30 transition-all cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-sm flex-shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    {surah.number}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-semibold text-foreground truncate">{surah.nameTransliteration}</span>
                      <span className="text-xs text-foreground/40 bg-muted/50 px-1.5 py-0.5 rounded">{surah.revelationType}</span>
                    </div>
                    <span className="text-sm text-foreground/50">{surah.nameEnglish} · {surah.verseCount} verses</span>
                  </div>
                  <span className="text-xl font-arabic text-secondary/80 flex-shrink-0">{surah.nameArabic}</span>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {filtered.map((surah, i) => (
                <motion.div
                  key={surah.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="glass border border-white/6 rounded-xl px-5 py-3 flex items-center gap-4 hover:border-primary/30 transition-all cursor-pointer"
                >
                  <span className="w-8 text-center text-sm text-foreground/40 font-mono">{surah.number}</span>
                  <div className="flex-1">
                    <span className="font-medium text-foreground">{surah.nameTransliteration}</span>
                    <span className="text-foreground/40 text-sm ml-2">— {surah.nameEnglish}</span>
                  </div>
                  <span className="text-xs text-foreground/30">{surah.verseCount} ayat</span>
                  <span className="text-lg font-arabic text-secondary/70">{surah.nameArabic}</span>
                </motion.div>
              ))}
            </div>
          )}

          {!loading && filtered.length === 0 && (
            <div className="text-center py-20 text-foreground/40">
              <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No surahs found for "{query}"</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
