import { Link } from "wouter"
import { Instagram, Twitter, Youtube, Facebook, Star, Mail, MapPin } from "lucide-react"
import { IslamicPattern } from "@/components/IslamicPattern"

export function Footer() {
  return (
    <footer className="relative bg-background border-t border-primary/10 pt-16 pb-8 mt-auto overflow-hidden">
      <IslamicPattern opacity={0.04} color="hsl(190 80% 50%)" />

      {/* Gradient top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-8 bg-primary/5 blur-2xl" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2 mb-5" data-testid="link-footer-logo">
              <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Star className="w-4 h-4 text-primary" />
              </div>
              <span
                className="font-serif text-2xl font-bold"
                style={{
                  background: "linear-gradient(135deg, #ffffff 0%, hsl(190 80% 65%) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Hablullah
              </span>
            </Link>
            <p className="text-foreground/50 max-w-xs mb-6 leading-relaxed text-sm">
              A Youth-Oriented Path to Quranic Guidance and Sunnah Living. Hold Firm. Stay Guided.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, label: "Instagram" },
                { icon: Twitter, label: "Twitter" },
                { icon: Youtube, label: "YouTube" },
                { icon: Facebook, label: "Facebook" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  data-testid={`link-social-${label.toLowerCase()}`}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-foreground/50 hover:text-primary hover:bg-primary/10 hover:border-primary/20 transition-all duration-200"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Learn */}
          <div>
            <h3 className="font-serif font-bold text-sm uppercase tracking-widest mb-5 text-primary/80">Learn</h3>
            <ul className="space-y-3">
              {[
                { href: "/quran", label: "Quran" },
                { href: "/hadith", label: "Hadith" },
                { href: "/duas", label: "Duas & Azkar" },
                { href: "/topics", label: "Islamic Topics" },
                { href: "/videos", label: "Videos" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-foreground/50 hover:text-primary transition-colors"
                    data-testid={`link-footer-${label.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="font-serif font-bold text-sm uppercase tracking-widest mb-5 text-secondary/80">Community</h3>
            <ul className="space-y-3">
              {[
                { href: "/events", label: "Events" },
                { href: "/community", label: "Community Corner" },
                { href: "/community", label: "Volunteer" },
                { href: "/about", label: "About Us" },
              ].map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-foreground/50 hover:text-secondary transition-colors"
                    data-testid={`link-footer-${label.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-serif font-bold text-sm uppercase tracking-widest mb-5 text-accent/80">Support</h3>
            <ul className="space-y-3">
              {[
                { href: "/donate", label: "Donate" },
                { href: "/about", label: "Contact" },
              ].map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-foreground/50 hover:text-accent transition-colors"
                    data-testid={`link-footer-${label.toLowerCase()}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-3">
              <a
                href="mailto:info@hablullah.com"
                className="flex items-center gap-2 text-sm text-foreground/40 hover:text-primary transition-colors"
                data-testid="link-footer-email"
              >
                <Mail className="w-3.5 h-3.5" />
                info@hablullah.com
              </a>
              <div className="flex items-center gap-2 text-sm text-foreground/40">
                <MapPin className="w-3.5 h-3.5" />
                Worldwide Community
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-foreground/30">
            &copy; {new Date().getFullYear()} Hablullah. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-foreground/30 hover:text-foreground/60 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-foreground/30 hover:text-foreground/60 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
