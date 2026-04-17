import { useState } from "react"
import { motion } from "framer-motion"
import { Search, Quote, BookMarked } from "lucide-react"
import { Input } from "@/components/ui/input"
import { SectionHeader } from "@/components/SectionHeader"
import { IslamicPattern } from "@/components/IslamicPattern"
import { hadithsApi } from "@/lib/api"
import { useApi } from "@/hooks/useApi"

const COLLECTIONS = ["All", "Sahih Bukhari", "Sahih Muslim", "Sunan Abu Dawud", "Sunan Ibn Majah"]

export default function Hadith() {
  const [query, setQuery] = useState("")
  const [activeCollection, setActiveCollection] = useState("All")

  const { data, loading } = useApi(() => hadithsApi.getHadiths({ limit: 50 }), [])
  const all: any[] = data?.hadiths ?? []

  const filtered = all.filter(h => {
    const matchesCollection = activeCollection === "All" || h.collection === activeCollection
    const matchesQuery = !query ||
      h.textEnglish.toLowerCase().includes(query.toLowerCase()) ||
      (h.narrator ?? "").toLowerCase().includes(query.toLowerCase()) ||
      (h.topic ?? "").toLowerCase().includes(query.toLowerCase())
    return matchesCollection && matchesQuery
  })

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <IslamicPattern opacity={0.05} color="hsl(190 80% 50%)" />
        <div className="absolute inset-0 bg-gradient-to-b from-background to-background" />
        <div className="container relative z-10 px-4 md:px-8">
          <SectionHeader
            title="Hadith Collections"
            subtitle="Explore authentic sayings and actions of the Prophet Muhammad (PBUH) with verified chains of narration."
            align="left"
            className="max-w-2xl mb-8"
          />
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40 w-5 h-5" />
            <Input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search hadiths by text, narrator, or topic..."
              className="pl-12 h-14 rounded-xl bg-muted/30 border-white/8 focus-visible:ring-primary"
            />
          </div>
        </div>
      </section>

      <section className="flex-1 py-8">
        <div className="container px-4 md:px-8">
          {/* Collection filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {COLLECTIONS.map(col => (
              <button
                key={col}
                onClick={() => setActiveCollection(col)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCollection === col
                    ? "bg-primary text-primary-foreground"
                    : "glass border border-white/8 text-foreground/60 hover:text-foreground"
                }`}
              >
                {col}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="glass rounded-2xl border border-white/6 p-6 animate-pulse h-32" />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((hadith, i) => (
                <motion.div
                  key={hadith.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="glass border border-white/6 rounded-2xl p-6 hover:border-primary/20 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <Quote className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        {hadith.topic && (
                          <span className="text-xs font-semibold bg-secondary/10 text-secondary border border-secondary/20 px-2 py-0.5 rounded-full">
                            {hadith.topic}
                          </span>
                        )}
                        <span className="text-xs text-foreground/40">
                          <BookMarked className="w-3 h-3 inline mr-1" />
                          {hadith.collection} {hadith.hadithNumber && `· #${hadith.hadithNumber}`}
                        </span>
                      </div>
                      <p className="text-foreground/80 leading-relaxed mb-3">"{hadith.textEnglish}"</p>
                      {hadith.narrator && (
                        <p className="text-sm text-foreground/40">— {hadith.narrator}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
              {filtered.length === 0 && (
                <div className="text-center py-20 text-foreground/40">
                  <Quote className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>No hadiths found for your search.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
