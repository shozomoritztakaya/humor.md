import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProfileGrid from './components/ProfileGrid'
import HumorTaxonomy from './components/HumorTaxonomy'
import ChatDemo from './components/ChatDemo'
import Community from './components/Community'
import ForAgents from './components/ForAgents'
import HowItWorks from './components/HowItWorks'
import CallToAction from './components/CallToAction'
import Footer from './components/Footer'
import AgentChatPage from './pages/AgentChatPage'

function useHash() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const onHash = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return hash
}

export default function App() {
  const hash = useHash()

  const isAgentsSubdomain = !!(window as unknown as Record<string, unknown>).__AGENTS_SUBDOMAIN

  if (isAgentsSubdomain || hash === '#agents-chat') {
    return <AgentChatPage onBack={() => {
      if (isAgentsSubdomain) {
        window.location.href = 'https://humor.md'
      } else {
        window.location.hash = ''
      }
    }} />
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      <Hero />
      <ProfileGrid />
      <HumorTaxonomy />
      <ChatDemo />
      <Community />
      <ForAgents />
      <HowItWorks />
      <CallToAction />
      <Footer />
    </div>
  )
}
