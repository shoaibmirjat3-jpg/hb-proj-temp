import { motion } from "framer-motion"
import { SectionHeader } from "@/components/SectionHeader"
import { CheckCircle2 } from "lucide-react"

export default function About() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="relative py-24 bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-20 mix-blend-overlay hidden lg:block">
          <img 
            src="/images/about-section.png" 
            alt="Islamic geometry" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container relative z-10 px-4 md:px-8">
          <div className="max-w-2xl">
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Our Mission</h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed font-serif">
              "Hold firmly to the rope of Allah all together and do not become divided." <br/>
              <span className="text-base font-sans opacity-75 mt-2 block">— Quran 3:103</span>
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-background">
        <div className="container px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6 text-lg text-muted-foreground leading-relaxed"
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-8">The Story of Hablullah</h2>
              <p>
                In a digital age overflowing with distractions, finding authentic, accessible, and beautifully presented Islamic knowledge can be overwhelming.
              </p>
              <p>
                Hablullah (The Rope of Allah) was born from a simple idea: what if learning your Deen felt as seamless, intuitive, and beautifully designed as the best modern apps? We believe that spiritual depth and excellent design are not mutually exclusive.
              </p>
              <p>
                Our team of developers, designers, and students of knowledge came together to build a platform that serves the modern Muslim family—a place that is intellectually rigorous but visually calm.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card border rounded-2xl p-8 md:p-12 shadow-lg"
            >
              <h3 className="font-bold text-2xl mb-6 text-foreground">Our Core Values</h3>
              <ul className="space-y-6">
                {[
                  { title: "Authenticity", desc: "Rooted in the Quran and authentic Sunnah." },
                  { title: "Beauty (Ihsan)", desc: "Doing things with excellence, from code to UI." },
                  { title: "Accessibility", desc: "Free and understandable for everyone, regardless of background." },
                  { title: "Community", desc: "Fostering brotherhood and sisterhood in faith." }
                ].map((val) => (
                  <li key={val.title} className="flex gap-4">
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-foreground">{val.title}</h4>
                      <p className="text-sm text-muted-foreground">{val.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
