import { Routes, Route } from 'react-router-dom'
import { TravelProvider } from './context/TravelContext'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import TripPlanner from './pages/TripPlanner'
import Hotels from './pages/Hotels'
import Flights from './pages/Flights'
import Destinations from './pages/Destinations'
import Adventures from './pages/Adventures'

function App() {
  return (
    <TravelProvider>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/trip-planner" element={<TripPlanner />} />
            <Route path="/hotels" element={<Hotels />} />
            <Route path="/flights" element={<Flights />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/adventures" element={<Adventures />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </TravelProvider>
  )
}

export default App