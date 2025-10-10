import React, { useState } from 'react'
import { Search, Filter, Star, MapPin, Wifi, Car, Coffee, Dumbbell, Heart, Calendar, Users } from 'lucide-react'
import { useTravelContext } from '../context/TravelContext'

const Hotels = () => {
  const { dispatch } = useTravelContext()
  const [searchLocation, setSearchLocation] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(2)
  const [priceRange, setPriceRange] = useState([0, 500])
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])
  const [sortBy, setSortBy] = useState('recommended')

  const hotels = [
    {
      id: '1',
      name: 'Grand Plaza Hotel',
      location: 'Downtown Paris',
      price: 180,
      rating: 4.8,
      reviews: 1250,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
      amenities: ['Wifi', 'Parking', 'Gym', 'Restaurant', 'Pool'],
      description: 'Luxury hotel in the heart of Paris with stunning city views and world-class amenities.',
      features: ['Free WiFi', 'Free Parking', 'Fitness Center', 'Restaurant', 'Swimming Pool']
    },
    {
      id: '2',
      name: 'Boutique Garden Inn',
      location: 'Montmartre, Paris',
      price: 120,
      rating: 4.6,
      reviews: 890,
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop',
      amenities: ['Wifi', 'Restaurant', 'Garden'],
      description: 'Charming boutique hotel with beautiful garden views and personalized service.',
      features: ['Free WiFi', 'Garden View', 'Restaurant', '24/7 Concierge']
    },
    {
      id: '3',
      name: 'Modern City Suites',
      location: 'Business District, Paris',
      price: 200,
      rating: 4.7,
      reviews: 650,
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop',
      amenities: ['Wifi', 'Gym', 'Business Center', 'Parking'],
      description: 'Contemporary suites perfect for business travelers with modern amenities.',
      features: ['Free WiFi', 'Business Center', 'Fitness Center', 'Valet Parking']
    },
    {
      id: '4',
      name: 'Historic Château Hotel',
      location: 'Versailles Area',
      price: 350,
      rating: 4.9,
      reviews: 420,
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop',
      amenities: ['Wifi', 'Spa', 'Restaurant', 'Garden', 'Pool'],
      description: 'Magnificent château hotel offering a royal experience with luxury amenities.',
      features: ['Free WiFi', 'Spa Services', 'Fine Dining', 'Historic Gardens', 'Indoor Pool']
    },
    {
      id: '5',
      name: 'Budget Comfort Lodge',
      location: 'Near Airport, Paris',
      price: 75,
      rating: 4.2,
      reviews: 1100,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=300&fit=crop',
      amenities: ['Wifi', 'Shuttle', 'Breakfast'],
      description: 'Affordable accommodation with essential amenities and airport shuttle service.',
      features: ['Free WiFi', 'Airport Shuttle', 'Continental Breakfast', 'Pet Friendly']
    },
    {
      id: '6',
      name: 'Riverside Luxury Resort',
      location: 'Seine Riverbank',
      price: 280,
      rating: 4.8,
      reviews: 780,
      image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&h=300&fit=crop',
      amenities: ['Wifi', 'Spa', 'Restaurant', 'Pool', 'River View'],
      description: 'Luxurious riverside resort with panoramic Seine views and premium facilities.',
      features: ['Free WiFi', 'River Views', 'Spa & Wellness', 'Fine Dining', 'Outdoor Pool']
    }
  ]

  const amenityIcons: { [key: string]: React.ElementType } = {
    'Wifi': Wifi,
    'Parking': Car,
    'Restaurant': Coffee,
    'Gym': Dumbbell,
    'Pool': Coffee, // Using Coffee as placeholder
    'Spa': Heart,
    'Business Center': Coffee,
    'Garden': Coffee,
    'Shuttle': Car,
    'Breakfast': Coffee,
    'River View': MapPin
  }

  const filterOptions = [
    { id: 'wifi', label: 'Free WiFi', icon: Wifi },
    { id: 'parking', label: 'Free Parking', icon: Car },
    { id: 'pool', label: 'Swimming Pool', icon: Coffee },
    { id: 'gym', label: 'Fitness Center', icon: Dumbbell },
    { id: 'restaurant', label: 'Restaurant', icon: Coffee },
    { id: 'spa', label: 'Spa Services', icon: Heart }
  ]

  const handleFilterToggle = (filterId: string) => {
    setSelectedFilters(prev => 
      prev.includes(filterId) 
        ? prev.filter(f => f !== filterId)
        : [...prev, filterId]
    )
  }

  const addToBooking = (hotel: any) => {
    dispatch({
      type: 'ADD_HOTEL',
      payload: hotel
    })
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ))
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Find Your Perfect Stay</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover amazing hotels worldwide with the best prices and amenities for your perfect getaway.
          </p>
        </div>

        {/* Search Form */}
        <div className="card p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="h-4 w-4 inline mr-1" />
                Location
              </label>
              <input
                type="text"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                placeholder="Where are you going?"
                className="input-field"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="h-4 w-4 inline mr-1" />
                Check-in
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="input-field"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="h-4 w-4 inline mr-1" />
                Check-out
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="input-field"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Users className="h-4 w-4 inline mr-1" />
                Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(parseInt(e.target.value))}
                className="input-field"
              >
                {[1, 2, 3, 4, 5, 6].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                ))}
              </select>
            </div>
          </div>
          
          <button className="btn-primary w-full md:w-auto flex items-center justify-center space-x-2">
            <Search className="h-5 w-5" />
            <span>Search Hotels</span>
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="card p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Filters
              </h3>
              
              {/* Price Range */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Price per night</h4>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="500"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>$0</span>
                    <span>${priceRange[1]}+</span>
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Amenities</h4>
                <div className="space-y-2">
                  {filterOptions.map((option) => {
                    const Icon = option.icon
                    return (
                      <label key={option.id} className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedFilters.includes(option.id)}
                          onChange={() => handleFilterToggle(option.id)}
                          className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                        />
                        <Icon className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-700">{option.label}</span>
                      </label>
                    )
                  })}
                </div>
              </div>

              {/* Sort By */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Sort by</h4>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="input-field"
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Guest Rating</option>
                  <option value="distance">Distance</option>
                </select>
              </div>
            </div>
          </div>

          {/* Hotels List */}
          <div className="lg:w-3/4">
            <div className="mb-6">
              <p className="text-gray-600">{hotels.length} hotels found</p>
            </div>
            
            <div className="space-y-6">
              {hotels.map((hotel) => (
                <div key={hotel.id} className="card p-6 hover:shadow-lg transition-shadow duration-200">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Hotel Image */}
                    <div className="md:w-1/3">
                      <img
                        src={hotel.image}
                        alt={hotel.name}
                        className="w-full h-48 md:h-full object-cover rounded-lg"
                      />
                    </div>
                    
                    {/* Hotel Details */}
                    <div className="md:w-2/3 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-xl font-semibold text-gray-900">{hotel.name}</h3>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary-600">${hotel.price}</div>
                            <div className="text-sm text-gray-600">per night</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2 mb-2">
                          <MapPin className="h-4 w-4 text-gray-500" />
                          <span className="text-gray-600">{hotel.location}</span>
                        </div>
                        
                        <div className="flex items-center space-x-2 mb-4">
                          <div className="flex items-center space-x-1">
                            {renderStars(hotel.rating)}
                          </div>
                          <span className="text-sm text-gray-600">
                            {hotel.rating} ({hotel.reviews} reviews)
                          </span>
                        </div>
                        
                        <p className="text-gray-700 mb-4">{hotel.description}</p>
                        
                        {/* Amenities */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {hotel.amenities.map((amenity, index) => {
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
                      
                      {/* Action Buttons */}
                      <div className="flex space-x-3">
                        <button
                          onClick={() => addToBooking(hotel)}
                          className="btn-primary flex-1"
                        >
                          Book Now
                        </button>
                        <button className="btn-secondary">
                          <Heart className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Load More */}
            <div className="text-center mt-8">
              <button className="btn-secondary">
                Load More Hotels
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hotels