import React, { useState } from 'react'
import { Search, Plane, Calendar, Users, ArrowRightLeft, Clock, Wifi, Coffee, Monitor, Utensils } from 'lucide-react'
import { useTravelContext } from '../context/TravelContext'

const Flights = () => {
  const { dispatch } = useTravelContext()
  const [tripType, setTripType] = useState('roundtrip')
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')
  const [departureDate, setDepartureDate] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const [passengers, setPassengers] = useState(1)
  const [classType, setClassType] = useState('economy')
  const [showResults, setShowResults] = useState(false)

  const flights = [
    {
      id: '1',
      airline: 'SkyWings Airlines',
      logo: '✈️',
      origin: 'New York (JFK)',
      destination: 'Paris (CDG)',
      departureTime: '08:30',
      arrivalTime: '21:45',
      duration: '7h 15m',
      stops: 'Non-stop',
      price: 650,
      class: 'Economy',
      amenities: ['WiFi', 'Entertainment', 'Meals'],
      aircraft: 'Boeing 787'
    },
    {
      id: '2',
      airline: 'Global Express',
      logo: '🛫',
      origin: 'New York (JFK)',
      destination: 'Paris (CDG)',
      departureTime: '14:20',
      arrivalTime: '03:35+1',
      duration: '7h 15m',
      stops: 'Non-stop',
      price: 720,
      class: 'Economy',
      amenities: ['WiFi', 'Entertainment', 'Meals', 'Extra Legroom'],
      aircraft: 'Airbus A350'
    },
    {
      id: '3',
      airline: 'Budget Air',
      logo: '🚁',
      origin: 'New York (JFK)',
      destination: 'Paris (CDG)',
      departureTime: '23:15',
      arrivalTime: '12:30+1',
      duration: '7h 15m',
      stops: 'Non-stop',
      price: 480,
      class: 'Economy',
      amenities: ['Entertainment'],
      aircraft: 'Boeing 737'
    },
    {
      id: '4',
      airline: 'Premium Airways',
      logo: '🛩️',
      origin: 'New York (JFK)',
      destination: 'Paris (CDG)',
      departureTime: '10:45',
      arrivalTime: '00:00+1',
      duration: '7h 15m',
      stops: 'Non-stop',
      price: 1250,
      class: 'Business',
      amenities: ['WiFi', 'Entertainment', 'Premium Meals', 'Lie-flat Seats'],
      aircraft: 'Boeing 777'
    },
    {
      id: '5',
      airline: 'Connect Airlines',
      logo: '✈️',
      origin: 'New York (JFK)',
      destination: 'Paris (CDG)',
      departureTime: '16:30',
      arrivalTime: '08:15+1',
      duration: '9h 45m',
      stops: '1 stop (London)',
      price: 420,
      class: 'Economy',
      amenities: ['WiFi', 'Entertainment'],
      aircraft: 'Airbus A320'
    },
    {
      id: '6',
      airline: 'Luxury Jets',
      logo: '🛫',
      origin: 'New York (JFK)',
      destination: 'Paris (CDG)',
      departureTime: '19:00',
      arrivalTime: '08:15+1',
      duration: '7h 15m',
      stops: 'Non-stop',
      price: 2800,
      class: 'First Class',
      amenities: ['WiFi', 'Entertainment', 'Gourmet Meals', 'Private Suite'],
      aircraft: 'Airbus A380'
    }
  ]

  const amenityIcons: { [key: string]: React.ElementType } = {
    'WiFi': Wifi,
    'Entertainment': Monitor,
    'Meals': Utensils,
    'Premium Meals': Utensils,
    'Gourmet Meals': Utensils,
    'Extra Legroom': Users,
    'Lie-flat Seats': Users,
    'Private Suite': Users
  }

  const handleSearch = () => {
    if (origin && destination && departureDate) {
      setShowResults(true)
    }
  }

  const addToBooking = (flight: any) => {
    dispatch({
      type: 'ADD_FLIGHT',
      payload: flight
    })
  }

  const swapLocations = () => {
    const temp = origin
    setOrigin(destination)
    setDestination(temp)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Find Your Perfect Flight</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Compare flights from hundreds of airlines and find the best deals for your journey.
          </p>
        </div>

        {/* Search Form */}
        <div className="card p-6 mb-8">
          {/* Trip Type */}
          <div className="flex space-x-4 mb-6">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="tripType"
                value="roundtrip"
                checked={tripType === 'roundtrip'}
                onChange={(e) => setTripType(e.target.value)}
                className="text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm font-medium text-gray-700">Round trip</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="tripType"
                value="oneway"
                checked={tripType === 'oneway'}
                onChange={(e) => setTripType(e.target.value)}
                className="text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm font-medium text-gray-700">One way</span>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
            {/* Origin */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">From</label>
              <input
                type="text"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                placeholder="Departure city"
                className="input-field pr-10"
              />
              <button
                onClick={swapLocations}
                className="absolute right-2 top-9 p-1 hover:bg-gray-100 rounded-full transition-colors duration-200"
              >
                <ArrowRightLeft className="h-4 w-4 text-gray-500" />
              </button>
            </div>

            {/* Destination */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Destination city"
                className="input-field"
              />
            </div>

            {/* Departure Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="h-4 w-4 inline mr-1" />
                Departure
              </label>
              <input
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                className="input-field"
              />
            </div>

            {/* Return Date */}
            {tripType === 'roundtrip' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="h-4 w-4 inline mr-1" />
                  Return
                </label>
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="input-field"
                />
              </div>
            )}

            {/* Passengers & Class */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Users className="h-4 w-4 inline mr-1" />
                Travelers
              </label>
              <div className="flex space-x-2">
                <select
                  value={passengers}
                  onChange={(e) => setPassengers(parseInt(e.target.value))}
                  className="input-field flex-1"
                >
                  {[1, 2, 3, 4, 5, 6].map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
                <select
                  value={classType}
                  onChange={(e) => setClassType(e.target.value)}
                  className="input-field flex-1"
                >
                  <option value="economy">Economy</option>
                  <option value="business">Business</option>
                  <option value="first">First Class</option>
                </select>
              </div>
            </div>
          </div>

          <button
            onClick={handleSearch}
            className="btn-primary w-full md:w-auto flex items-center justify-center space-x-2"
          >
            <Search className="h-5 w-5" />
            <span>Search Flights</span>
          </button>
        </div>

        {/* Results Section */}
        {showResults && (
          <div>
            {/* Results Header */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900">Available Flights</h2>
                <p className="text-gray-600">{flights.length} flights found</p>
              </div>
              <div className="flex space-x-4">
                <select className="input-field">
                  <option>Sort by: Recommended</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Duration: Shortest</option>
                  <option>Departure Time</option>
                </select>
              </div>
            </div>

            {/* Flights List */}
            <div className="space-y-4">
              {flights.map((flight) => (
                <div key={flight.id} className="card p-6 hover:shadow-lg transition-shadow duration-200">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    {/* Flight Info */}
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="text-2xl">{flight.logo}</div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{flight.airline}</h3>
                          <p className="text-sm text-gray-600">{flight.aircraft}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                        {/* Departure */}
                        <div className="text-center">
                          <div className="text-2xl font-bold text-gray-900">{flight.departureTime}</div>
                          <div className="text-sm text-gray-600">{flight.origin}</div>
                        </div>

                        {/* Duration & Stops */}
                        <div className="text-center">
                          <div className="flex items-center justify-center space-x-2 mb-2">
                            <div className="w-8 h-px bg-gray-300"></div>
                            <Plane className="h-4 w-4 text-gray-400" />
                            <div className="w-8 h-px bg-gray-300"></div>
                          </div>
                          <div className="text-sm text-gray-600">
                            <Clock className="h-4 w-4 inline mr-1" />
                            {flight.duration}
                          </div>
                          <div className="text-xs text-gray-500">{flight.stops}</div>
                        </div>

                        {/* Arrival */}
                        <div className="text-center">
                          <div className="text-2xl font-bold text-gray-900">{flight.arrivalTime}</div>
                          <div className="text-sm text-gray-600">{flight.destination}</div>
                        </div>
                      </div>

                      {/* Amenities */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {flight.amenities.map((amenity, index) => {
                          const Icon = amenityIcons[amenity] || Coffee
                          return (
                            <div key={index} className="flex items-center space-x-1 bg-gray-100 px-2 py-1 rounded-full">
                              <Icon className="h-3 w-3 text-gray-600" />
                              <span className="text-xs text-gray-700">{amenity}</span>
                            </div>
                          )
                        })}
                      </div>
                    </div>

                    {/* Price & Book */}
                    <div className="lg:ml-6 text-center lg:text-right">
                      <div className="mb-2">
                        <span className="text-sm text-gray-600 block">{flight.class}</span>
                        <span className="text-3xl font-bold text-primary-600">${flight.price}</span>
                        <span className="text-sm text-gray-600 block">per person</span>
                      </div>
                      <button
                        onClick={() => addToBooking(flight)}
                        className="btn-primary w-full lg:w-auto"
                      >
                        Select Flight
                      </button>
                      <div className="text-xs text-gray-500 mt-2">
                        Includes taxes and fees
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-8">
              <button className="btn-secondary">
                Load More Flights
              </button>
            </div>
          </div>
        )}

        {/* Popular Routes */}
        {!showResults && (
          <div className="mt-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Popular Routes</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { route: 'New York → Paris', price: 'from $480', image: 'https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=300&h=200&fit=crop' },
                { route: 'London → Tokyo', price: 'from $650', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=300&h=200&fit=crop' },
                { route: 'Los Angeles → Sydney', price: 'from $890', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop' }
              ].map((route, index) => (
                <div key={index} className="card group cursor-pointer hover:shadow-lg transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <img
                      src={route.image}
                      alt={route.route}
                      className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="font-semibold">{route.route}</h3>
                      <p className="text-sm">{route.price}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Flights