import { motion } from "framer-motion"
import { HeartHandshake, CheckCircle2, Shield, Sparkles, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { IslamicPattern } from "@/components/IslamicPattern"
import { TiltCard } from "@/components/TiltCard"
import { useState } from "react"
import { donationsApi } from "@/lib/api"

const AMOUNTS = ["$25", "$50", "$100", "$250", "$500", "Custom"]

export default function Donate() {
  const [selected, setSelected] = useState(1)
  const [frequency, setFrequency] = useState<"one" | "monthly">("one")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  const amountValue = selected < 5 ? AMOUNTS[selected].replace("$", "") : ""

  const handleDonate = async () => {
    if (!name || !email || !amountValue) {
      setError("Please fill in your name, email, and select an amount.")
      return
    }
    setSubmitting(true)
    setError("")
    try {
      await donationsApi.donate({
        name,
        email,
        amount: amountValue,
        frequency: frequency === "monthly" ? "monthly" : "one_time",
      })
      setSuccess(true)
    } catch (e: any) {
      setError(e.message ?? "Something went wrong. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="relative py-32 overflow-hidden" data-testid="section-donate-hero">
        <IslamicPattern opacity={0.06} color="hsl(43 85% 55%)" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background" />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[400px] bg-secondary/8 rounded-full blur-[120px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container relative z-10 px-4 md:px-8 text-center max-w-3xl mx-auto"
        >
          <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-secondary/10 border border-secondary/20 flex items-center justify-center">
            <HeartHandshake className="w-10 h-10 text-secondary" />
          </div>
          <h1
            className="font-serif text-5xl md:text-6xl font-bold mb-6"
            style={{
              background: "linear-gradient(135deg, #ffffff 0%, hsl(43 90% 70%) 50%, hsl(43 80% 50%) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Support Beneficial Knowledge
          </h1>
          <div className="glass rounded-2xl border border-secondary/15 p-6">
            <p className="text-foreground/70 text-lg leading-relaxed italic">
              "When a person dies, his deeds come to an end, except for three: ongoing charity, knowledge that is benefited from, and a righteous child who prays for him."
            </p>
            <p className="text-secondary font-semibold text-sm mt-3">— Sahih Muslim</p>
          </div>
        </motion.div>
      </section>

      {/* Donation Form */}
      <section className="py-16 relative z-20" data-testid="section-donate-form">
        <div className="container px-4 md:px-8">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="md:col-span-3"
            >
              <TiltCard className="rounded-2xl glass border border-white/8 p-8" glowColor="rgba(212, 175, 55, 0.15)">
                <h2 className="font-serif text-2xl font-bold mb-6 text-foreground" data-testid="heading-make-donation">Make a Donation</h2>

                {/* Frequency toggle */}
                <div className="flex bg-muted/50 border border-white/6 p-1 rounded-xl mb-8">
                  {(["one", "monthly"] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setFrequency(f)}
                      data-testid={`button-frequency-${f}`}
                      className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
                        frequency === f
                          ? "bg-secondary text-secondary-foreground shadow-md"
                          : "text-foreground/50 hover:text-foreground"
                      }`}
                    >
                      {f === "one" ? "One-time" : "Monthly"}
                    </button>
                  ))}
                </div>

                {/* Amount grid */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {AMOUNTS.map((amount, i) => (
                    <button
                      key={amount}
                      onClick={() => setSelected(i)}
                      data-testid={`button-amount-${amount.replace("$", "")}`}
                      className={`py-3 rounded-xl border font-semibold text-sm transition-all duration-200 ${
                        selected === i
                          ? "bg-secondary text-secondary-foreground border-secondary shadow-lg shadow-secondary/20"
                          : "border-white/8 text-foreground/60 hover:text-foreground hover:border-secondary/30 bg-white/2"
                      }`}
                    >
                      {amount}
                    </button>
                  ))}
                </div>

                {/* Form fields */}
                {success ? (
                  <div className="text-center py-8">
                    <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto mb-4" />
                    <h3 className="font-serif text-xl font-bold text-foreground mb-2">JazakAllah Khayran!</h3>
                    <p className="text-foreground/60 text-sm">Your donation has been recorded. May Allah accept it as Sadaqah Jariyah.</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4 mb-8">
                      <div>
                        <label className="text-sm font-medium mb-1.5 block text-foreground/70">Full Name</label>
                        <Input
                          placeholder="Enter your name"
                          value={name}
                          onChange={e => setName(e.target.value)}
                          className="bg-muted/30 border-white/10 focus:border-secondary/40"
                          data-testid="input-donor-name"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1.5 block text-foreground/70">Email Address</label>
                        <Input
                          type="email"
                          placeholder="Enter your email"
                          value={email}
                          onChange={e => setEmail(e.target.value)}
                          className="bg-muted/30 border-white/10 focus:border-secondary/40"
                          data-testid="input-donor-email"
                        />
                      </div>
                    </div>

                    {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

                    <Button
                      size="lg"
                      onClick={handleDonate}
                      disabled={submitting}
                      className="w-full h-14 text-base font-bold bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-xl shimmer"
                      data-testid="button-submit-donation"
                    >
                      {submitting ? "Processing..." : `Donate ${selected < 5 ? AMOUNTS[selected] : "Custom Amount"}`}
                      <Sparkles className="ml-2 w-4 h-4" />
                    </Button>

                    <div className="mt-5 flex items-center justify-center gap-2 text-sm text-foreground/40">
                      <Shield className="w-4 h-4 text-primary" />
                      Secure, encrypted payment
                    </div>
                  </>
                )}
              </TiltCard>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="md:col-span-2 space-y-5"
            >
              <div className="glass rounded-2xl border border-secondary/15 p-6" data-testid="card-your-impact">
                <h3 className="font-serif font-bold text-lg mb-4 flex items-center gap-2 text-foreground">
                  <CheckCircle2 className="text-secondary w-5 h-5" />
                  Your Impact
                </h3>
                <ul className="space-y-3 text-sm">
                  {[
                    "Keep Hablullah 100% ad-free",
                    "Fund new servers for smooth streaming",
                    "Sponsor scholars to create free content",
                    "Support convert mentorship programs",
                  ].map((item) => (
                    <li key={item} className="flex gap-2 text-foreground/70">
                      <span className="text-secondary font-bold mt-0.5 flex-shrink-0">
                        <Star className="w-3.5 h-3.5" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass rounded-2xl border border-primary/15 p-6" data-testid="card-sadaqah">
                <h3 className="font-serif font-bold text-base mb-3 text-foreground">Sadaqah Jariyah</h3>
                <p className="text-sm text-foreground/50 leading-relaxed">
                  By supporting a platform that spreads Islamic knowledge, you are earning continuous reward for every person who reads a verse, learns a dua, or grows closer to Allah through this site.
                </p>
              </div>

              <div className="glass rounded-2xl border border-accent/15 p-6">
                <h3 className="font-serif font-bold text-base mb-4 text-foreground">Ramadan Campaign</h3>
                <div className="w-full bg-muted/50 rounded-full h-2 mb-2">
                  <div className="bg-accent h-2 rounded-full" style={{ width: "67%" }} />
                </div>
                <div className="flex justify-between text-xs text-foreground/40">
                  <span>$33,500 raised</span>
                  <span>Goal: $50,000</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
