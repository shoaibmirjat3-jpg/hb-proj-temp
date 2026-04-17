import { motion } from "framer-motion"
import { Play, Search, BookOpen, Volume2 } from "lucide-react"
import { SectionHeader } from "@/components/SectionHeader"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const surahs = [
  { num: 1, name: "Al-Fatiha", englishName: "The Opening", meaning: "The Opening", verses: 7, type: "Meccan", desc: "The foundational prayer of Islam." },
  { num: 2, name: "Al-Baqarah", englishName: "The Cow", meaning: "The Cow", verses: 286, type: "Medinan", desc: "The longest surah covering laws, history, and guidance." },
  { num: 18, name: "Al-Kahf", englishName: "The Cave", meaning: "The Cave", verses: 110, type: "Meccan", desc: "Stories of faith, wealth, knowledge, and power." },
  { num: 36, name: "Ya-Sin", englishName: "Yaseen", meaning: "Ya-Sin", verses: 83, type: "Meccan", desc: "The heart of the Quran." },
  { num: 55, name: "Ar-Rahman", englishName: "The Beneficent", meaning: "The Beneficent", verses: 78, type: "Medinan", desc: "A beautiful enumeration of Allah's favors." },
  { num: 112, name: "Al-Ikhlas", englishName: "The Sincerity", meaning: "The Sincerity", verses: 4, type: "Meccan", desc: "The pure declaration of monotheism." },
  { num: 113, name: "Al-Falaq", englishName: "The Daybreak", meaning: "The Daybreak", verses: 5, type: "Meccan", desc: "Seeking refuge in the Lord of the dawn." },
  { num: 114, name: "An-Nas", englishName: "Mankind", meaning: "The Mankind", verses: 6, type: "Meccan", desc: "Seeking refuge from whisperings." },
]

export default function Quran() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-primary/5 py-16 md:py-24 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-30 mix-blend-multiply pointer-events-none hidden md:block">
          <img src="/images/quran-section.png" alt="Quran background" className="w-full h-full object-cover rounded-l-[100px]" />
        </div>
        <div className="container px-4 md:px-8 relative z-10">
          <SectionHeader 
            title="The Noble Quran" 
            subtitle="Read, study, and listen to the word of Allah with clear translations and beautiful recitations."
            align="left"
            className="max-w-2xl mb-8"
          />
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input 
              type="text" 
              placeholder="Search surahs, verses, or topics..." 
              className="pl-12 h-14 text-lg rounded-xl bg-background border-primary/20 focus-visible:ring-primary shadow-sm"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-background flex-1">
        <div className="container px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1 hidden lg:block">
              <div className="sticky top-28 bg-card border rounded-xl p-6 shadow-sm">
                <h3 className="font-serif font-bold text-xl mb-4">Jump To</h3>
                <ul className="space-y-3">
                  {["Juz 1-10", "Juz 11-20", "Juz 21-30", "Meccan Surahs", "Medinan Surahs", "Saved Bookmarks"].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-serif text-2xl font-bold">Surahs</h2>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">List View</Button>
                  <Button variant="outline" size="sm" className="bg-primary/5">Grid View</Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {surahs.map((surah, i) => (
                  <motion.div
                    key={surah.num}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="group border border-border hover:border-primary/40 bg-card rounded-xl p-5 hover:shadow-md transition-all cursor-pointer flex gap-4"
                  >
                    <div className="w-12 h-12 flex-shrink-0 bg-primary/10 text-primary rounded-lg flex items-center justify-center font-bold relative overflow-hidden group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHBhdGggZD0iTTEwIDBMMSA1djEwbDkgNWw5LTVWNWwtOS01eiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiLz48L3N2Zz4=')] bg-center group-hover:opacity-10" />
                      {surah.num}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <div>
                          <h3 className="font-bold text-foreground text-lg group-hover:text-primary transition-colors">{surah.name}</h3>
                          <p className="text-sm text-muted-foreground">{surah.englishName}</p>
                        </div>
                        <span className="font-serif text-xl font-bold text-primary opacity-80">{surah.meaning}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground mt-3">
                        <span className="bg-muted px-2 py-1 rounded-md">{surah.type}</span>
                        <span>{surah.verses} Verses</span>
                        <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                          <Volume2 className="w-4 h-4 text-primary" />
                          <Play className="w-4 h-4 text-primary" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
