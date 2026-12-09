import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import Navbar from './components/Navbar'
import PackagesPage from './pages/PackagesPage'
import PortfolioPage from './pages/PortfolioPage'

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'

  const page = {
    '/': <HomePage />,
    '/portfolio': <PortfolioPage />,
    '/about': <AboutPage />,
    '/packages': <PackagesPage />,
    '/contact': <ContactPage />,
  }[path] ?? <PortfolioPage />

  return (
    <div className="min-h-screen bg-full-white">
      <Navbar />
      {page}
    </div>
  )
}

export default App
