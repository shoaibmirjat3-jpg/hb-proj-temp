import { motion } from "framer-motion"
import { Book, Quote } from "lucide-react"
import { SectionHeader } from "@/components/SectionHeader"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const collections = [
  { name: "Sahih Bukhari", count: "7,563" },
  { name: "Sahih Muslim", count: "3,033" },
  { name: "Sunan an-Nasa'i", count: "5,758" },
  { name: "Sunan Abi Dawud", count: "5,761" },
  { name: "Jami' at-Tirmidhi", count: "3,956" },
  { name: "Sunan Ibn Majah", count: "4,341" },
]

const ahadith = [
  {
    id: 1,
    topic: "Intention",
    source: "Sahih Bukhari 1",
    arabic: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى",
    english: "Actions are judged by intentions, and everyone will have what they intended.",
    narrator: "Umar bin Al-Khattab"
  },
  {
    id: 2,
    topic: "Character",
    source: "Sahih Bukhari 6035",
    arabic: "إِنَّ مِنْ خِيَارِكُمْ أَحْسَنَكُمْ أَخْلاَقًا",
    english: "The best among you are those who have the best manners and character.",
    narrator: "Abdullah bin 'Amr"
  },
  {
    id: 3,
    topic: "Kindness",
    source: "Sahih Muslim 2592",
    arabic: "إِنَّ اللَّهَ رَفِيقٌ يُحِبُّ الرِّفْقَ وَيُعْطِي عَلَى الرِّفْقِ مَا لاَ يُعْطِي عَلَى الْعُنْفِ",
    english: "Allah is gentle and loves gentleness, and He grants reward for it that He does not grant for harshness.",
    narrator: "Aisha"
  },
  {
    id: 4,
    topic: "Faith",
    source: "Sahih Muslim 34",
    arabic: "قُلْ آمَنْتُ بِاللَّهِ ثُمَّ اسْتَقِمْ",
    english: "Say: 'I believe in Allah,' and then remain steadfast.",
    narrator: "Sufyan bin 'Abdullah"
  }
]

export default function Hadith() {
  return (
    <div className="flex flex-col min-h-screen pb-24">
      <section className="bg-card py-16 md:py-24 border-b">
        <div className="container px-4 md:px-8 text-center max-w-3xl mx-auto">
          <Badge variant="outline" className="mb-4 text-secondary border-secondary">Hadith of the Day</Badge>
          <Quote className="w-12 h-12 text-primary/20 mx-auto mb-6 rotate-180" />
          <p className="text-2xl md:text-3xl font-serif leading-relaxed mb-6">
             "None of you truly believes until he loves for his brother what he loves for himself."
          </p>
          <div className="text-muted-foreground flex flex-col items-center gap-1">
            <span className="font-medium text-foreground">Anas bin Malik</span>
            <span>Sahih Bukhari 13</span>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container px-4 md:px-8">
          <SectionHeader 
            title="Hadith Hub" 
            subtitle="Explore the profound sayings and traditions of Prophet Muhammad (ﷺ), categorized for easy learning."
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h3 className="font-serif font-bold text-xl mb-4">Major Collections</h3>
                <div className="flex flex-col gap-2">
                  {collections.map((c) => (
                    <Button key={c.name} variant="ghost" className="justify-between w-full font-normal">
                      <span>{c.name}</span>
                      <span className="text-muted-foreground text-xs">{c.count}</span>
                    </Button>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="font-serif font-bold text-xl mb-4">Topics</h3>
                <div className="flex flex-wrap gap-2">
                  {["Prayer", "Fasting", "Charity", "Character", "Family", "Patience", "Knowledge"].map(topic => (
                    <Badge key={topic} variant="secondary" className="cursor-pointer bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-6">
              {ahadith.map((hadith, i) => (
                <motion.div
                  key={hadith.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="overflow-hidden hover:border-primary/30 transition-colors">
                    <CardContent className="p-6 md:p-8">
                      <div className="flex justify-between items-start mb-6">
                        <Badge className="bg-primary/10 text-primary hover:bg-primary/20 pointer-events-none">
                          {hadith.topic}
                        </Badge>
                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                          <Book className="w-3 h-3" />
                          {hadith.source}
                        </span>
                      </div>
                      
                      <div className="mb-6 text-right font-serif text-2xl md:text-3xl text-foreground leading-[2]">
                        {hadith.arabic}
                      </div>
                      
                      <p className="text-lg text-foreground/90 leading-relaxed mb-6 border-l-4 border-primary/30 pl-4">
                        "{hadith.english}"
                      </p>
                      
                      <div className="text-sm text-muted-foreground border-t pt-4">
                        Narrated by: <span className="font-medium text-foreground">{hadith.narrator}</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
              
              <div className="flex justify-center pt-8">
                <Button variant="outline" size="lg">Load More</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
