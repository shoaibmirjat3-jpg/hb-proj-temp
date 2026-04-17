import { Link } from "wouter"
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 mt-auto">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="font-serif text-3xl font-bold">Hablullah</span>
            </Link>
            <p className="text-primary-foreground/80 max-w-sm mb-6 leading-relaxed">
              The premier digital home for Islamic knowledge, connecting youth and families to their faith through beautiful design and authentic learning.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-secondary transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:text-secondary transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="hover:text-secondary transition-colors"><Youtube className="h-5 w-5" /></a>
              <a href="#" className="hover:text-secondary transition-colors"><Facebook className="h-5 w-5" /></a>
            </div>
          </div>

          <div>
            <h3 className="font-serif font-bold text-xl mb-4 text-secondary">Learn</h3>
            <ul className="space-y-3">
              <li><Link href="/quran" className="text-primary-foreground/80 hover:text-white transition-colors">Quran</Link></li>
              <li><Link href="/hadith" className="text-primary-foreground/80 hover:text-white transition-colors">Hadith</Link></li>
              <li><Link href="/duas" className="text-primary-foreground/80 hover:text-white transition-colors">Duas</Link></li>
              <li><Link href="/topics" className="text-primary-foreground/80 hover:text-white transition-colors">Topics</Link></li>
              <li><Link href="/videos" className="text-primary-foreground/80 hover:text-white transition-colors">Videos</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif font-bold text-xl mb-4 text-secondary">Community</h3>
            <ul className="space-y-3">
              <li><Link href="/events" className="text-primary-foreground/80 hover:text-white transition-colors">Events</Link></li>
              <li><Link href="/community" className="text-primary-foreground/80 hover:text-white transition-colors">Community Corner</Link></li>
              <li><Link href="/volunteer" className="text-primary-foreground/80 hover:text-white transition-colors">Volunteer</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif font-bold text-xl mb-4 text-secondary">Support</h3>
            <ul className="space-y-3">
              <li><Link href="/donate" className="text-primary-foreground/80 hover:text-white transition-colors">Donate</Link></li>
              <li><Link href="/contact" className="text-primary-foreground/80 hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/about" className="text-primary-foreground/80 hover:text-white transition-colors">About Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center text-sm text-primary-foreground/60 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Hablullah. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
