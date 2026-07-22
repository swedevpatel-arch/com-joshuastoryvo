import Header from '@/components/Header'
import Hero from '@/components/Hero'
import SampleGrid from '@/components/SampleGrid'
import StudioInfo from '@/components/StudioInfo'
import Contact from '@/components/Contact'
import { samples } from '@/data/samples'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <section id="samples" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold mb-8 text-center">Voice Samples</h2>
        <SampleGrid samples={samples} />
      </section>
      <StudioInfo />
      <Contact />
      <footer className="text-center py-6 text-sm text-gray-500 border-t">
        © {new Date().getFullYear()} Joshua Story. All rights reserved.
      </footer>
    </main>
  )
}