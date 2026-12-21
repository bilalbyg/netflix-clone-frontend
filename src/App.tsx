import { Header } from './components/Header'
import { FeaturedBanner } from './features/browse/FeaturedBanner'

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="px-4 pb-10 pt-24 md:px-12">
        <FeaturedBanner />
      </main>
    </div>
  )
}
