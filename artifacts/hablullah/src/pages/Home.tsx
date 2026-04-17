import { motion } from "framer-motion"
import { Link } from "wouter"
import { BookOpen, Calendar, Heart, PlayCircle, Users } from "lucide-react"
import { SectionHeader } from "@/components/SectionHeader"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-bg.png" 
            alt="Islamic architecture interior with golden light" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm dark:bg-background/90" />
        </div>
        
        <div className="container relative z-10 px-4 md:px-8 text-center mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              Welcome to Hablullah
            </span>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 leading-tight">
              Where spiritual depth meets <span className="text-primary">modern life.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Your digital home for Islamic knowledge, combining Quran, Hadith, learning, and community in one beautiful experience.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/quran">
                <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 bg-primary text-primary-foreground hover:bg-primary/90">
                  Begin Learning
                </Button>
              </Link>
              <Link href="/community">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8">
                  Join Community
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Modules */}
      <section className="py-24 bg-card">
        <div className="container px-4 md:px-8">
          <SectionHeader 
            title="Explore Knowledge" 
            subtitle="Curated resources for your daily spiritual journey, designed for clarity and deep reflection."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Quran Hub",
                desc: "Beautiful recitations, translations, and word-by-word breakdowns.",
                icon: BookOpen,
                href: "/quran",
                color: "bg-primary/10 text-primary"
              },
              {
                title: "Hadith Hub",
                desc: "Authentic collections organized by topics relevant to modern life.",
                icon: BookOpen,
                href: "/hadith",
                color: "bg-secondary/10 text-secondary"
              },
              {
                title: "Daily Duas",
                desc: "Supplications for every emotion, moment, and time of day.",
                icon: Heart,
                href: "/duas",
                color: "bg-accent/10 text-accent"
              },
              {
                title: "Islamic Topics",
                desc: "In-depth articles on Seerah, Fiqh, Aqeeda, and history.",
                icon: BookOpen,
                href: "/topics",
                color: "bg-primary/10 text-primary"
              },
              {
                title: "Videos & Lectures",
                desc: "Inspiring talks from respected scholars and educators.",
                icon: PlayCircle,
                href: "/videos",
                color: "bg-accent/10 text-accent"
              },
              {
                title: "Events",
                desc: "Join virtual and in-person meetups to grow together.",
                icon: Calendar,
                href: "/events",
                color: "bg-secondary/10 text-secondary"
              }
            ].map((module, i) => (
              <motion.div
                key={module.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Link href={module.href}>
                  <div className="group h-full p-8 rounded-2xl border bg-card hover:shadow-lg hover:border-primary/20 transition-all cursor-pointer">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${module.color} group-hover:scale-110 transition-transform`}>
                      <module.icon className="w-7 h-7" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{module.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{module.desc}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Teaser */}
      <section className="py-24 bg-muted/50 overflow-hidden">
        <div className="container px-4 md:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-square lg:aspect-[4/3] shadow-2xl">
                <img 
                  src="/images/community-section.png" 
                  alt="Diverse Muslim families learning together" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <p className="text-lg font-medium opacity-90 mb-2">"Hablullah feels like walking into a warm, welcoming mosque."</p>
                  <p className="text-sm opacity-75">— Sarah, Community Member</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary mb-6">
                <Users className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">
                More than a website. A worldwide family.
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Connect with mentors, ask questions in a safe space, find convert support, and meet youth navigating the same challenges you are.
              </p>
              
              <ul className="space-y-4 mb-10">
                {["Live Q&A Sessions", "Mentorship Programs", "Convert Support Circles", "Youth Study Groups"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-foreground font-medium">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
              
              <Link href="/community">
                <Button size="lg" className="h-12 px-8">Explore Community</Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M54.627 0l.83.83-25.074 25.074 25.074 25.073-.83.83-25.074-25.074L4.48 51.807l-.83-.83 25.074-25.073L3.65.83l.83-.83 25.074 25.074L54.627 0z\' fill=\'%23ffffff\' fill-opacity=\'1\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")' }} />
        
        <div className="container relative z-10 px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Support the spread of beneficial knowledge</h2>
            <p className="text-xl opacity-90 mb-10">
              Hablullah is built by the community, for the community. Help us keep this platform free, beautiful, and accessible to everyone.
            </p>
            <Link href="/donate">
              <Button size="lg" variant="secondary" className="text-secondary-foreground font-bold h-14 px-10 text-lg hover:bg-white hover:text-primary transition-colors">
                Support Our Mission
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
