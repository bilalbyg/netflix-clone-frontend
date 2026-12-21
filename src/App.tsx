import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { ContentRows } from './features/browse/ContentRows'
import { FeaturedBanner } from './features/browse/FeaturedBanner'

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="px-4 pb-10 pt-24 md:px-12">
        <FeaturedBanner />
        <ContentRows />
      </main>
      <Footer />
    </div>
  )
}
