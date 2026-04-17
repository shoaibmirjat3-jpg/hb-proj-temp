import { useState } from "react"
import { motion } from "framer-motion"
import { Calendar, MapPin, Video, Users, CheckCircle2 } from "lucide-react"
import { SectionHeader } from "@/components/SectionHeader"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { IslamicPattern } from "@/components/IslamicPattern"
import { eventsApi } from "@/lib/api"
import { useApi } from "@/hooks/useApi"

export default function Events() {
  const [registering, setRegistering] = useState<number | null>(null)
  const [form, setForm] = useState({ name: "", email: "" })
  const [success, setSuccess] = useState<number | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const { data, loading } = useApi(() => eventsApi.getEvents(), [])
  const events: any[] = data?.events ?? []

  const handleRegister = async (eventId: number) => {
    if (!form.name || !form.email) return
    setSubmitting(true)
    try {
      await eventsApi.registerForEvent(eventId, form)
      setSuccess(eventId)
      setRegistering(null)
      setForm({ name: "", email: "" })
    } catch {
      // show error
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <IslamicPattern opacity={0.05} color="hsl(262 60% 65%)" />
        <div className="absolute inset-0 bg-gradient-to-b from-background to-background" />
        <div className="container relative z-10 px-4 md:px-8">
          <SectionHeader
            title="Events & Meetups"
            subtitle="Join our local and global community for classes, discussions, and spiritual gatherings."
            align="center"
            className="max-w-2xl mx-auto"
          />
        </div>
      </section>

      <section className="flex-1 py-8">
        <div className="container px-4 md:px-8 max-w-4xl mx-auto">
          {loading ? (
            <div className="space-y-5">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="glass rounded-2xl border border-white/6 h-40 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="space-y-5">
              {events.map((event, i) => {
                const isVirtual = event.type === "virtual"
                const Icon = isVirtual ? Video : MapPin
                const isRegistering = registering === event.id
                const isDone = success === event.id

                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass border border-white/6 rounded-2xl overflow-hidden hover:border-primary/20 transition-all"
                  >
                    <div className="flex flex-col md:flex-row">
                      {/* Date panel */}
                      <div className="md:w-44 bg-muted/30 border-b md:border-b-0 md:border-r border-white/6 p-5 flex flex-col items-center justify-center gap-2 flex-shrink-0">
                        <Calendar className="w-6 h-6 text-primary mb-1" />
                        <span className="text-sm font-semibold text-foreground text-center">{event.date}</span>
                        {event.time && <span className="text-xs text-foreground/40 text-center">{event.time}</span>}
                      </div>

                      {/* Content */}
                      <div className="flex-1 p-5">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border ${
                            isVirtual
                              ? "text-primary bg-primary/10 border-primary/20"
                              : "text-secondary bg-secondary/10 border-secondary/20"
                          }`}>
                            <Icon className="w-3 h-3" />
                            {isVirtual ? "Virtual" : "In-Person"}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-foreground/40">
                            <Users className="w-3 h-3" />
                            {event.attendeeCount} Attending
                          </span>
                          {event.maxAttendees && (
                            <span className="text-xs text-foreground/30">of {event.maxAttendees} max</span>
                          )}
                        </div>

                        <h3 className="font-serif font-bold text-lg text-foreground mb-1">{event.title}</h3>
                        {event.location && (
                          <p className="text-xs text-foreground/40 mb-2 flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {event.location}
                          </p>
                        )}
                        <p className="text-sm text-foreground/60 leading-relaxed mb-4">{event.description}</p>

                        {isDone ? (
                          <div className="flex items-center gap-2 text-sm text-emerald-400 font-medium">
                            <CheckCircle2 className="w-4 h-4" />
                            Registered! JazakAllah Khayran.
                          </div>
                        ) : isRegistering ? (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            className="flex flex-col sm:flex-row gap-3"
                          >
                            <Input
                              placeholder="Your name"
                              value={form.name}
                              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                              className="bg-muted/30 border-white/10 text-sm"
                            />
                            <Input
                              type="email"
                              placeholder="Your email"
                              value={form.email}
                              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                              className="bg-muted/30 border-white/10 text-sm"
                            />
                            <Button
                              onClick={() => handleRegister(event.id)}
                              disabled={submitting}
                              className="bg-primary text-primary-foreground whitespace-nowrap"
                            >
                              {submitting ? "Registering..." : "Confirm"}
                            </Button>
                            <Button
                              variant="ghost"
                              onClick={() => setRegistering(null)}
                              className="text-foreground/40"
                            >
                              Cancel
                            </Button>
                          </motion.div>
                        ) : (
                          <div className="flex gap-3">
                            <Button
                              onClick={() => setRegistering(event.id)}
                              className="bg-primary text-primary-foreground hover:bg-primary/90"
                            >
                              Register Now
                            </Button>
                            <Button variant="ghost" className="text-foreground/50 hover:text-foreground">
                              Share
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
