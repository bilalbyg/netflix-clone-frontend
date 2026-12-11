import { HeroBanner, type FeaturedContent } from './features/browse/HeroBanner'

// Static until the catalog API exists (backend step 5); then it comes from the API.
const featured: FeaturedContent = {
  title: 'Big Buck Bunny',
  description:
    'Kocaman ama yumuşak kalpli bir tavşan, orman halkına zorbalık eden üç kemirgenden öcünü alır.',
  attribution: '(c) copyright Blender Foundation | www.blender.org',
  attributionUrl: 'https://peach.blender.org/',
}

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="absolute inset-x-0 top-0 z-20 flex items-center px-6 py-5 md:px-14">
        <span className="text-2xl font-black tracking-widest text-red-600">NETFLIX CLONE</span>
      </header>
      <main>
        <HeroBanner content={featured} />
      </main>
    </div>
  )
}
