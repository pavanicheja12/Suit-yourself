import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home'
import FindTailors from './pages/FindTailors'
import OrderTracking from './pages/OrderTracking'
import { LanguageProvider } from './context/LanguageContext'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { ScrollProvider } from './context/ScrollContext'
import BookingConfirmation from './pages/BookingConfirmation'
import FabricGuide from './pages/FabricGuide'
import SareeReuse from './pages/SareeReuse'
import ForTailors from './pages/ForTailors'
import About from './pages/About'
import Contact from './pages/Contact'
import FAQ from './pages/FAQ'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'

function App() {
  return (
    <LanguageProvider>
      <ScrollProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-cream dark:bg-indigo">
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/find-tailors" element={<FindTailors />} />
                <Route path="/order-tracking/:orderId" element={<OrderTracking />} />
                <Route path="/booking-confirmation" element={<BookingConfirmation />} />
                <Route path="/fabric-guide" element={<FabricGuide />} />
                <Route path="/saree-reuse" element={<SareeReuse />} />
                <Route path="/for-tailors" element={<ForTailors />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </ScrollProvider>
    </LanguageProvider>
  )
}

export default App