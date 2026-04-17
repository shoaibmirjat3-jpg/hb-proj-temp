import { Switch, Route, Router as WouterRouter } from "wouter"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { Toaster } from "@/components/ui/toaster"
import { TooltipProvider } from "@/components/ui/tooltip"
import { ThemeProvider } from "@/components/ThemeProvider"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { ParticleCanvas } from "@/components/ParticleCanvas"

import Home from "@/pages/Home"
import Quran from "@/pages/Quran"
import Hadith from "@/pages/Hadith"
import Duas from "@/pages/Duas"
import Topics from "@/pages/Topics"
import Videos from "@/pages/Videos"
import Events from "@/pages/Events"
import Donate from "@/pages/Donate"
import Community from "@/pages/Community"
import About from "@/pages/About"
import NotFound from "@/pages/not-found"

const queryClient = new QueryClient()

function Router() {
  return (
    <div className="flex min-h-[100dvh] flex-col relative">
      <ParticleCanvas />
      <Navbar />
      <main className="flex-1 relative z-10">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/quran" component={Quran} />
          <Route path="/hadith" component={Hadith} />
          <Route path="/duas" component={Duas} />
          <Route path="/topics" component={Topics} />
          <Route path="/videos" component={Videos} />
          <Route path="/events" component={Events} />
          <Route path="/donate" component={Donate} />
          <Route path="/community" component={Community} />
          <Route path="/about" component={About} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="hablullah-theme">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  )
}

export default App
