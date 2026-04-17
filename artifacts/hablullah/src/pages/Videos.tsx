import { motion } from "framer-motion"
import { PlayCircle, Clock, Eye } from "lucide-react"
import { SectionHeader } from "@/components/SectionHeader"
import { Badge } from "@/components/ui/badge"

const videos = [
  {
    id: 1,
    title: "The Life of Prophet Muhammad (ﷺ) - Part 1: Before Revelation",
    speaker: "Dr. Yasir Qadhi",
    duration: "1:15:30",
    views: "1.2M",
    topic: "Seerah",
    image: "https://images.unsplash.com/photo-1564683214964-1628d052b61a?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Finding Peace in a Chaotic World",
    speaker: "Shaykh Omar Suleiman",
    duration: "45:20",
    views: "850K",
    topic: "Spirituality",
    image: "https://images.unsplash.com/photo-1507692049590-4080e14a796e?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Understanding Surah Al-Kahf - Session 1",
    speaker: "Nouman Ali Khan",
    duration: "55:10",
    views: "420K",
    topic: "Tafsir",
    image: "https://images.unsplash.com/photo-1608889825103-eb5ed706fc64?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "The Concept of Rizq (Provision) in Islam",
    speaker: "Mufti Menk",
    duration: "32:15",
    views: "2.1M",
    topic: "Aqeeda",
    image: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "How to Build a Habit of Tahajjud",
    speaker: "Imam Omar Suleiman",
    duration: "25:40",
    views: "640K",
    topic: "Practice",
    image: "https://images.unsplash.com/photo-1585036156171-384164a8c675?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Islam and Mental Health",
    speaker: "Dr. Rania Awaad",
    duration: "1:05:00",
    views: "310K",
    topic: "Mental Health",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=600&auto=format&fit=crop"
  }
]

export default function Videos() {
  return (
    <div className="flex flex-col min-h-screen pb-24">
      <section className="bg-background py-16">
        <div className="container px-4 md:px-8">
          <SectionHeader 
            title="Lectures & Videos" 
            subtitle="Watch inspiring lectures, series, and short reminders from trusted scholars around the world."
          />
          
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            <Badge variant="default" className="text-sm px-4 py-1">All Videos</Badge>
            {["Seerah", "Spirituality", "Tafsir", "Aqeeda", "Family", "Q&A"].map(tag => (
              <Badge key={tag} variant="outline" className="text-sm px-4 py-1 hover:bg-primary/10 cursor-pointer transition-colors bg-card">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video, i) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group flex flex-col bg-card rounded-xl overflow-hidden border border-border hover:border-primary/40 transition-colors cursor-pointer"
              >
                <div className="aspect-video relative overflow-hidden bg-muted">
                  <img 
                    src={video.image} 
                    alt={video.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                    <PlayCircle className="w-12 h-12 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-medium px-2 py-1 rounded backdrop-blur-sm">
                    {video.duration}
                  </div>
                  <div className="absolute top-2 left-2">
                    <Badge className="bg-primary text-primary-foreground border-none">
                      {video.topic}
                    </Badge>
                  </div>
                </div>
                
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-bold text-lg mb-2 text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-tight">
                    {video.title}
                  </h3>
                  <p className="text-sm text-primary font-medium mb-4">{video.speaker}</p>
                  
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mt-auto">
                    <div className="flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5" />
                      <span>{video.views} views</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Recently added</span>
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
