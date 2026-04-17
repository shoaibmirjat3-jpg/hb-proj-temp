import { motion } from "framer-motion"
import { Calendar as CalendarIcon, MapPin, Video, Users } from "lucide-react"
import { SectionHeader } from "@/components/SectionHeader"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const events = [
  {
    id: 1,
    title: "Weekly Tafsir Circle: Surah Yusuf",
    date: "Every Friday",
    time: "7:00 PM - 8:30 PM EST",
    hijriDate: "Shawwal 1445",
    type: "Virtual",
    icon: Video,
    desc: "Join us for an in-depth study of Surah Yusuf, exploring the beautiful lessons of patience, resilience, and family dynamics.",
    attendees: 120
  },
  {
    id: 2,
    title: "Youth Halaqa: Navigating High School & College",
    date: "May 15, 2024",
    time: "5:00 PM - 7:00 PM EST",
    hijriDate: "7 Dhul Qa'dah 1445",
    type: "In-Person",
    icon: MapPin,
    location: "Hablullah Community Center, NY",
    desc: "A safe space for teenagers to discuss peer pressure, identity, and balancing faith with modern expectations.",
    attendees: 45
  },
  {
    id: 3,
    title: "Convert Support & Mentorship Meetup",
    date: "May 18, 2024",
    time: "11:00 AM - 1:00 PM EST",
    hijriDate: "10 Dhul Qa'dah 1445",
    type: "Hybrid",
    icon: Users,
    location: "Center & Zoom",
    desc: "Monthly gathering for new Muslims to ask questions, learn basics of prayer, and build community connections.",
    attendees: 80
  },
  {
    id: 4,
    title: "Sisters' Seerah Study: The Mothers of Believers",
    date: "May 22, 2024",
    time: "6:00 PM - 8:00 PM EST",
    hijriDate: "14 Dhul Qa'dah 1445",
    type: "Virtual",
    icon: Video,
    desc: "An inspiring series exploring the lives, contributions, and profound wisdom of the wives of Prophet Muhammad (ﷺ).",
    attendees: 200
  }
]

export default function Events() {
  return (
    <div className="flex flex-col min-h-screen pb-24">
      <section className="bg-primary/5 py-16">
        <div className="container px-4 md:px-8">
          <SectionHeader 
            title="Events & Meetups" 
            subtitle="Join our local and global community for classes, discussions, and spiritual gatherings."
          />
          
          <div className="space-y-6 max-w-4xl mx-auto">
            {events.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="overflow-hidden hover:border-primary/40 transition-colors">
                  <div className="flex flex-col md:flex-row">
                    {/* Date Block */}
                    <div className="bg-muted p-6 flex flex-col justify-center items-center md:w-48 border-r md:border-b-0 border-border text-center">
                      <CalendarIcon className="w-8 h-8 text-primary mb-3" />
                      <span className="font-bold text-foreground block">{event.date}</span>
                      <span className="text-sm text-muted-foreground mt-1">{event.time}</span>
                      <span className="text-xs font-medium text-secondary mt-3 px-2 py-1 bg-secondary/10 rounded-full">{event.hijriDate}</span>
                    </div>
                    
                    {/* Content Block */}
                    <CardContent className="p-6 md:p-8 flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2 text-sm font-medium text-primary mb-2">
                          <event.icon className="w-4 h-4" />
                          {event.type} {event.location && `• ${event.location}`}
                        </div>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Users className="w-3 h-3" /> {event.attendees} Attending
                        </span>
                      </div>
                      
                      <h3 className="font-serif font-bold text-2xl mb-3">{event.title}</h3>
                      <p className="text-muted-foreground mb-6 leading-relaxed flex-1">
                        {event.desc}
                      </p>
                      
                      <div className="flex gap-3 mt-auto pt-4 border-t">
                        <Button>Register Now</Button>
                        <Button variant="outline">Share</Button>
                      </div>
                    </CardContent>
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
