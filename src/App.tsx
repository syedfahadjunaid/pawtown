import { useEffect, useRef } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Footer, Nav } from './components/Nav'
import AddPet from './pages/AddPet'
import CareGuides from './pages/CareGuides'
import Chat from './pages/Chat'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import PetProfile from './pages/PetProfile'
import Pets from './pages/Pets'
import Quiz from './pages/Quiz'
import { PetsProvider } from './state/PetsContext'

/** Jump back to the top when moving to a new page (but not between care-guide tabs). */
function ScrollToTop() {
  const { pathname } = useLocation()
  const previous = useRef(pathname)
  useEffect(() => {
    const betweenGuides = previous.current.startsWith('/care') && pathname.startsWith('/care')
    previous.current = pathname
    if (!betweenGuides) window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <PetsProvider>
        <ScrollToTop />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pets" element={<Pets />} />
            <Route path="/pets/:id" element={<PetProfile />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/care" element={<CareGuides />} />
            <Route path="/care/:species" element={<CareGuides />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/add" element={<AddPet />} />
            <Route path="/edit/:id" element={<AddPet />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </PetsProvider>
    </BrowserRouter>
  )
}
