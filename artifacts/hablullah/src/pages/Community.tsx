import { motion } from "framer-motion"
import { MessageCircle, HeartHandshake, BookOpen, Users } from "lucide-react"
import { SectionHeader } from "@/components/SectionHeader"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function Community() {
  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Hero */}
      <section className="bg-background py-16 md:py-24 border-b">
        <div className="container px-4 md:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <Badge className="mb-4">Community Hub</Badge>
              <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-foreground">You don't have to journey alone.</h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Whether you're a lifelong Muslim, a recent convert, or just curious about Islam, there's a place for you here.
              </p>
              <Button size="lg" className="h-14 px-8 text-lg">Join the Discord</Button>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <img 
                  src="/images/community-section.png" 
                  alt="Community gathering" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-24 bg-muted/30">
        <div className="container px-4 md:px-8">
          <SectionHeader 
            title="How We Support Each Other" 
            subtitle="Hablullah is more than content; it's connection."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Convert Support",
                desc: "Mentorship, care packages, and a judgment-free zone to ask basic questions.",
                icon: HeartHandshake,
                color: "text-rose-500 bg-rose-500/10"
              },
              {
                title: "Youth Safe Space",
                desc: "Discussions on modern challenges, identity, and peer pressure tailored for teens.",
                icon: Users,
                color: "text-blue-500 bg-blue-500/10"
              },
              {
                title: "Study Circles",
                desc: "Accountability groups for memorizing Quran and reading Islamic books.",
                icon: BookOpen,
                color: "text-emerald-500 bg-emerald-500/10"
              },
              {
                title: "Q&A Forums",
                desc: "Ask questions anonymously and get answers rooted in authentic tradition.",
                icon: MessageCircle,
                color: "text-amber-500 bg-amber-500/10"
              }
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full p-6 bg-card border-border hover:shadow-md transition-shadow">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${item.color}`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function Badge({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <span className={`inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-medium text-sm ${className || ""}`}>
      {children}
    </span>
  )
}
