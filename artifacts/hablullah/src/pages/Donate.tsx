import { motion } from "framer-motion"
import { HeartHandshake, CheckCircle2, Shield } from "lucide-react"
import { SectionHeader } from "@/components/SectionHeader"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function Donate() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative py-24 overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute inset-0 opacity-10 mix-blend-overlay">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="islamic-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M20 0L40 20L20 40L0 20Z" fill="none" stroke="currentColor" strokeWidth="1" />
                <path d="M20 10L30 20L20 30L10 20Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#islamic-pattern)" />
          </svg>
        </div>
        
        <div className="container relative z-10 px-4 md:px-8 text-center max-w-3xl mx-auto">
          <HeartHandshake className="w-16 h-16 mx-auto mb-6 text-secondary" />
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Support Beneficial Knowledge</h1>
          <p className="text-xl opacity-90 leading-relaxed">
            "When a person dies, his deeds come to an end, except for three: ongoing charity, knowledge that is benefited from, and a righteous child who prays for him."
          </p>
          <p className="text-sm mt-4 opacity-75">— Sahih Muslim</p>
        </div>
      </section>

      <section className="py-16 -mt-12 relative z-20">
        <div className="container px-4 md:px-8">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8">
            <div className="md:col-span-3">
              <Card className="p-1 shadow-xl border-none">
                <CardContent className="p-6 md:p-8 bg-card rounded-lg">
                  <h2 className="font-bold text-2xl mb-6">Make a Donation</h2>
                  
                  <div className="flex bg-muted p-1 rounded-lg mb-8">
                    <button className="flex-1 bg-background shadow-sm rounded-md py-2 text-sm font-medium">One-time</button>
                    <button className="flex-1 text-muted-foreground py-2 text-sm font-medium hover:text-foreground transition-colors">Monthly</button>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {["$25", "$50", "$100", "$250", "$500", "Custom"].map((amount, i) => (
                      <button 
                        key={amount} 
                        className={`py-3 rounded-lg border font-medium transition-all ${
                          i === 1 ? "bg-primary text-primary-foreground border-primary" : "hover:border-primary/50 text-foreground bg-background"
                        }`}
                      >
                        {amount}
                      </button>
                    ))}
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Full Name</label>
                      <Input placeholder="Enter your name" className="bg-background" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Email Address</label>
                      <Input type="email" placeholder="Enter your email" className="bg-background" />
                    </div>
                  </div>
                  
                  <Button size="lg" className="w-full h-14 text-lg bg-primary hover:bg-primary/90">
                    Donate $50
                  </Button>
                  
                  <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <Shield className="w-4 h-4 text-green-500" />
                    Secure, encrypted payment
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="md:col-span-2 space-y-6">
              <div className="bg-secondary/10 border border-secondary/20 rounded-xl p-6 text-foreground">
                <h3 className="font-serif font-bold text-xl mb-3 flex items-center gap-2">
                  <CheckCircle2 className="text-secondary w-5 h-5" /> Your Impact
                </h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex gap-2"><span className="text-secondary font-bold">✓</span> Keep Hablullah 100% ad-free</li>
                  <li className="flex gap-2"><span className="text-secondary font-bold">✓</span> Fund new servers for smooth streaming</li>
                  <li className="flex gap-2"><span className="text-secondary font-bold">✓</span> Sponsor scholars to create free content</li>
                  <li className="flex gap-2"><span className="text-secondary font-bold">✓</span> Support convert mentorship programs</li>
                </ul>
              </div>
              
              <div className="bg-card border rounded-xl p-6">
                <h3 className="font-bold mb-2">Sadaqah Jariyah</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  By supporting a platform that spreads Islamic knowledge, you are earning continuous reward (Sadaqah Jariyah) for every person who reads a verse, learns a dua, or grows closer to Allah through this site.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
