import { motion } from "framer-motion"
import { Sun, Moon, Briefcase, Heart, Plane, ShieldAlert } from "lucide-react"
import { SectionHeader } from "@/components/SectionHeader"
import { Card } from "@/components/ui/card"

const categories = [
  { name: "Morning", icon: Sun, color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-500" },
  { name: "Evening", icon: Moon, color: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-500" },
  { name: "Travel", icon: Plane, color: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-500" },
  { name: "Anxiety", icon: ShieldAlert, color: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-500" },
  { name: "Gratitude", icon: Heart, color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-500" },
  { name: "Work", icon: Briefcase, color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-500" },
]

const duas = [
  {
    id: 1,
    title: "Upon Waking Up",
    category: "Morning",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    transliteration: "Alhamdu lillahil-lathee ahyana ba'da ma amatana wa-ilayhin-nushoor",
    translation: "All praise is for Allah who gave us life after having taken it from us and unto Him is the resurrection.",
    source: "Al-Bukhari 11/113"
  },
  {
    id: 2,
    title: "For Relief from Anxiety",
    category: "Anxiety",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ",
    transliteration: "Allahumma inni a'udhu bika minal-hammi wal-hazan",
    translation: "O Allah, I seek refuge in You from anxiety and sorrow.",
    source: "Al-Bukhari 7/158"
  },
  {
    id: 3,
    title: "Leaving the House",
    category: "Travel",
    arabic: "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    transliteration: "Bismillahi, tawakkaltu 'alal-lahi, wa la hawla wa la quwwata illa billah",
    translation: "In the name of Allah, I place my trust in Allah, and there is no might nor power except with Allah.",
    source: "Abu Dawud 4/325"
  },
  {
    id: 4,
    title: "Seeking Beneficial Knowledge",
    category: "Work",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",
    transliteration: "Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbalan",
    translation: "O Allah, I ask You for knowledge that is of benefit, a good provision, and deeds that will be accepted.",
    source: "Ibn Majah 1/152"
  }
]

export default function Duas() {
  return (
    <div className="flex flex-col min-h-screen pb-24">
      <section className="bg-gradient-to-b from-accent/10 to-background py-16 md:py-24">
        <div className="container px-4 md:px-8">
          <SectionHeader 
            title="Hisnul Muslim (Fortress of the Muslim)" 
            subtitle="Authentic supplications and remembrances for every moment of your day."
          />
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="flex flex-col items-center justify-center gap-3 p-4 rounded-2xl border bg-card hover:border-primary/50 hover:shadow-md cursor-pointer transition-all h-full">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${cat.color}`}>
                    <cat.icon className="w-6 h-6" />
                  </div>
                  <span className="font-medium text-sm text-center">{cat.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container px-4 md:px-8 max-w-4xl mx-auto">
          <div className="space-y-8">
            {duas.map((dua, i) => (
              <motion.div
                key={dua.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-6 md:p-8 bg-card border hover:border-accent/40 transition-colors shadow-sm">
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="font-bold text-xl text-foreground">{dua.title}</h3>
                    <span className="text-xs font-medium px-3 py-1 bg-muted text-muted-foreground rounded-full">
                      {dua.category}
                    </span>
                  </div>
                  
                  <div className="text-right font-serif text-3xl md:text-4xl text-primary leading-loose mb-6 dir-rtl">
                    {dua.arabic}
                  </div>
                  
                  <div className="bg-accent/5 rounded-xl p-4 mb-6 border border-accent/10">
                    <p className="text-sm font-medium text-accent mb-1 uppercase tracking-wider">Transliteration</p>
                    <p className="italic text-foreground/80">{dua.transliteration}</p>
                  </div>
                  
                  <p className="text-lg text-foreground/90 leading-relaxed mb-6">
                    "{dua.translation}"
                  </p>
                  
                  <div className="text-sm text-muted-foreground border-t pt-4 font-medium">
                    Reference: {dua.source}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
