import { motion } from "framer-motion"
import { Clock, User } from "lucide-react"
import { SectionHeader } from "@/components/SectionHeader"
import { Badge } from "@/components/ui/badge"

const articles = [
  {
    id: 1,
    title: "Understanding Tawheed: The Core of Islamic Belief",
    category: "Aqeeda",
    author: "Dr. Yasir Qadhi",
    readTime: "8 min read",
    excerpt: "Tawheed is not just declaring that God is One; it is the fundamental paradigm through which a Muslim views the entire universe...",
    image: "https://images.unsplash.com/photo-1585036156171-384164a8c675?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Lessons from the Treaty of Hudaybiyyah",
    category: "Seerah",
    author: "Shaykh Omar Suleiman",
    readTime: "12 min read",
    excerpt: "What appeared as a defeat to many companions turned out to be the greatest political victory in the early history of Islam...",
    image: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Navigating Modern Finance: Islamic Perspectives",
    category: "Fiqh",
    author: "Mufti Taqi Usmani",
    readTime: "15 min read",
    excerpt: "As the global financial system grows more complex, Muslims must understand how the timeless principles of Islamic finance apply...",
    image: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "The Forgotten History of Muslims in the Americas",
    category: "History",
    author: "Dr. Sylviane Diouf",
    readTime: "10 min read",
    excerpt: "Long before the 20th century, enslaved African Muslims brought Islam to the shores of the Americas, leaving a hidden legacy...",
    image: "https://images.unsplash.com/photo-1519817914152-2a640c547c61?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Patience and Gratitude: Twin Wings of Faith",
    category: "Spirituality",
    author: "Imam Ibn Qayyim (Adapted)",
    readTime: "7 min read",
    excerpt: "The life of a believer fluctuates between two states: patience in times of hardship, and gratitude in times of ease...",
    image: "https://images.unsplash.com/photo-1507692049590-4080e14a796e?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Raising Children with Islamic Values Today",
    category: "Family",
    author: "Ustadha Yasmin Mogahed",
    readTime: "14 min read",
    excerpt: "In an age of screens and endless distractions, how do we instill a genuine love for Allah and His Messenger in our children?",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=600&auto=format&fit=crop"
  }
]

export default function Topics() {
  return (
    <div className="flex flex-col min-h-screen pb-24">
      <section className="bg-muted/30 py-16">
        <div className="container px-4 md:px-8">
          <SectionHeader 
            title="Islamic Topics & Articles" 
            subtitle="Deep dive into theology, history, jurisprudence, and spiritual growth written by respected scholars and thinkers."
            align="left"
          />
          
          <div className="flex flex-wrap gap-2 mb-12">
            <Badge variant="default" className="text-sm px-4 py-1">All Topics</Badge>
            {["Aqeeda", "Seerah", "Fiqh", "History", "Spirituality", "Family", "Modern Life"].map(tag => (
              <Badge key={tag} variant="outline" className="text-sm px-4 py-1 hover:bg-primary/10 cursor-pointer transition-colors bg-card">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, i) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group flex flex-col bg-card rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="aspect-[16/9] overflow-hidden relative">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-background/90 text-foreground backdrop-blur hover:bg-background/90">{article.category}</Badge>
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-serif font-bold text-xl mb-3 text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-6 flex-1 line-clamp-3">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-muted-foreground border-t pt-4">
                    <div className="flex items-center gap-2">
                      <User className="w-3 h-3" />
                      <span>{article.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
