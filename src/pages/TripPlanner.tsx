import { useState } from 'react'
import { Calendar, MapPin, Users, DollarSign, Search, Clock, Star } from 'lucide-react'
import { useTravelContext } from '../context/TravelContext'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'

const TripPlanner = () => {
  const { state, dispatch } = useTravelContext()
  const { tripData } = state
  
  const [showResults, setShowResults] = useState(false)
  
  const handleInputChange = (field: string, value: any) => {
    dispatch({
      type: 'SET_TRIP_DATA',
      payload: { [field]: value }
    })
  }

  const handleSearch = () => {
    if (tripData.origin && tripData.destination && tripData.startDate) {
      setShowResults(true)
    }
  }

  const suggestedRoutes = [
    {
      id: '1',
      name: 'Scenic Mountain Route',
      duration: '2 days',
      highlights: ['Mountain Views', 'Local Cuisine', 'Historic Sites'],
      rating: 4.8
    },
    {
      id: '2',
      name: 'Coastal Adventure',
      duration: '1 day',
      highlights: ['Beach Stops', 'Lighthouse', 'Seafood'],
      rating: 4.6
    },
    {
      id: '3',
      name: 'Cultural Heritage Trail',
      duration: '3 days',
      highlights: ['Museums', 'Art Galleries', 'Local Markets'],
      rating: 4.9
    }
  ]

  const pointsOfInterest = [
    {
      id: '1',
      name: 'Grand Canyon National Park',
      type: 'Natural Wonder',
      distance: '45 miles from route',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=300&h=200&fit=crop'
    },
    {
      id: '2',
      name: 'Historic Downtown',
      type: 'Cultural Site',
      distance: '12 miles from route',
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=200&fit=crop'
    },
    {
      id: '3',
      name: 'Local Winery',
      type: 'Food & Drink',
      distance: '8 miles from route',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Plan Your Perfect Trip</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Create personalized itineraries with our intelligent trip planner. 
            Discover amazing places, plan your route, and find everything you need for an unforgettable journey.
          </p>
        </div>

        {/* Trip Planning Form */}
        <div className="card p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Trip Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {/* Origin */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="h-4 w-4 inline mr-1" />
                From
              </label>
              <input
                type="text"
                value={tripData.origin}
                onChange={(e) => handleInputChange('origin', e.target.value)}
                placeholder="Enter departure city"
                className="input-field"
              />
            </div>

            {/* Destination */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="h-4 w-4 inline mr-1" />
                To
              </label>
              <input
                type="text"
                value={tripData.destination}
                onChange={(e) => handleInputChange('destination', e.target.value)}
                placeholder="Enter destination city"
                className="input-field"
              />
            </div>

            {/* Start Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="h-4 w-4 inline mr-1" />
                Departure Date
              </label>
              <DatePicker
                selected={tripData.startDate}
                onChange={(date) => handleInputChange('startDate', date)}
                placeholderText="Select date"
                className="input-field"
                minDate={new Date()}
              />
            </div>

            {/* End Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="h-4 w-4 inline mr-1" />
                Return Date
              </label>
              <DatePicker
                selected={tripData.endDate}
                onChange={(date) => handleInputChange('endDate', date)}
                placeholderText="Select date"
                className="input-field"
                minDate={tripData.startDate || new Date()}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Travelers */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Users className="h-4 w-4 inline mr-1" />
                Number of Travelers
              </label>
              <select
                value={tripData.travelers}
                onChange={(e) => handleInputChange('travelers', parseInt(e.target.value))}
                className="input-field"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'Traveler' : 'Travelers'}</option>
                ))}
              </select>
            </div>

            {/* Budget */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <DollarSign className="h-4 w-4 inline mr-1" />
                Budget (USD)
              </label>
              <input
                type="number"
                value={tripData.budget}
                onChange={(e) => handleInputChange('budget', parseInt(e.target.value))}
                placeholder="Enter your budget"
                className="input-field"
                min="0"
              />
            </div>
          </div>

          <button
            onClick={handleSearch}
            className="btn-primary w-full md:w-auto flex items-center justify-center space-x-2"
          >
            <Search className="h-5 w-5" />
            <span>Plan My Trip</span>
          </button>
        </div>

        {/* Results Section */}
        {showResults && (
          <div className="space-y-8">
            {/* Route Suggestions */}
            <div className="card p-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                <MapPin className="h-6 w-6 mr-2 text-primary-600" />
                Suggested Routes
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {suggestedRoutes.map((route) => (
                  <div key={route.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">{route.name}</h3>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600">{route.rating}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-600 mb-4">
                      <Clock className="h-4 w-4 mr-1" />
                      {route.duration}
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <p className="text-sm font-medium text-gray-700">Highlights:</p>
                      <div className="flex flex-wrap gap-2">
                        {route.highlights.map((highlight, index) => (
                          <span key={index} className="bg-primary-100 text-primary-700 px-2 py-1 rounded-full text-xs">
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <button className="btn-primary w-full text-sm">
                      Select Route
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Points of Interest */}
            <div className="card p-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                <MapPin className="h-6 w-6 mr-2 text-primary-600" />
                Points of Interest Along Your Route
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {pointsOfInterest.map((poi) => (
                  <div key={poi.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-200">
                    <img
                      src={poi.image}
                      alt={poi.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{poi.name}</h3>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-sm text-gray-600">{poi.rating}</span>
                        </div>
                      </div>
                      
                      <p className="text-sm text-primary-600 mb-2">{poi.type}</p>
                      <p className="text-sm text-gray-600 mb-4">{poi.distance}</p>
                      
                      <button className="btn-secondary w-full text-sm">
                        Add to Itinerary
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card p-6 text-center">
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Find Hotels</h3>
                <p className="text-gray-600 mb-4">Discover perfect accommodations for your stay</p>
                <button className="btn-primary w-full">Search Hotels</button>
              </div>
              
              <div className="card p-6 text-center">
                <div className="bg-secondary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="h-8 w-8 text-secondary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Book Flights</h3>
                <p className="text-gray-600 mb-4">Compare and book the best flight deals</p>
                <button className="btn-primary w-full">Find Flights</button>
              </div>
              
              <div className="card p-6 text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Plan Adventures</h3>
                <p className="text-gray-600 mb-4">Explore exciting activities and experiences</p>
                <button className="btn-primary w-full">Browse Adventures</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default TripPlanner