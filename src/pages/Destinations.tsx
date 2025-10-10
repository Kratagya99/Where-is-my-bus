import { useState } from 'react'
import { Search, Star, MapPin, Calendar, Thermometer, Camera, Heart, Globe, Mountain, Waves, Building } from 'lucide-react'
import { useTravelContext } from '../context/TravelContext'

const Destinations = () => {
  const { dispatch } = useTravelContext()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedRegion, setSelectedRegion] = useState('all')
  const [sortBy, setSortBy] = useState('popular')

  const destinations = [
    {
      id: '1',
      name: 'Paris',
      country: 'France',
      region: 'Europe',
      category: 'cultural',
      rating: 4.8,
      reviews: 15420,
      image: 'https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=500&h=400&fit=crop',
      description: 'The City of Light offers world-class museums, iconic landmarks, and romantic ambiance.',
      attractions: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame Cathedral', 'Arc de Triomphe'],
      bestTime: 'April - June, September - October',
      averageTemp: '15°C - 25°C',
      budget: 'Moderate to High',
      duration: '4-7 days',
      highlights: ['Art & Culture', 'Architecture', 'Cuisine', 'Romance']
    },
    {
      id: '2',
      name: 'Bali',
      country: 'Indonesia',
      region: 'Asia',
      category: 'beach',
      rating: 4.7,
      reviews: 12850,
      image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=500&h=400&fit=crop',
      description: 'Tropical paradise with stunning beaches, ancient temples, and vibrant culture.',
      attractions: ['Uluwatu Temple', 'Rice Terraces', 'Mount Batur', 'Seminyak Beach'],
      bestTime: 'April - October',
      averageTemp: '26°C - 30°C',
      budget: 'Low to Moderate',
      duration: '5-10 days',
      highlights: ['Beaches', 'Temples', 'Nature', 'Wellness']
    },
    {
      id: '3',
      name: 'Tokyo',
      country: 'Japan',
      region: 'Asia',
      category: 'urban',
      rating: 4.9,
      reviews: 18200,
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=500&h=400&fit=crop',
      description: 'Ultra-modern metropolis blending cutting-edge technology with traditional culture.',
      attractions: ['Shibuya Crossing', 'Senso-ji Temple', 'Tokyo Skytree', 'Tsukiji Market'],
      bestTime: 'March - May, September - November',
      averageTemp: '10°C - 26°C',
      budget: 'High',
      duration: '5-8 days',
      highlights: ['Technology', 'Culture', 'Food', 'Shopping']
    },
    {
      id: '4',
      name: 'Santorini',
      country: 'Greece',
      region: 'Europe',
      category: 'beach',
      rating: 4.6,
      reviews: 9850,
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=500&h=400&fit=crop',
      description: 'Breathtaking island with white-washed buildings, blue domes, and stunning sunsets.',
      attractions: ['Oia Village', 'Red Beach', 'Akrotiri', 'Fira Town'],
      bestTime: 'April - October',
      averageTemp: '18°C - 28°C',
      budget: 'Moderate to High',
      duration: '3-5 days',
      highlights: ['Sunsets', 'Architecture', 'Wine', 'Romance']
    },
    {
      id: '5',
      name: 'Machu Picchu',
      country: 'Peru',
      region: 'South America',
      category: 'adventure',
      rating: 4.9,
      reviews: 7650,
      image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=500&h=400&fit=crop',
      description: 'Ancient Incan citadel perched high in the Andes Mountains.',
      attractions: ['Machu Picchu Ruins', 'Huayna Picchu', 'Inca Trail', 'Sacred Valley'],
      bestTime: 'May - September',
      averageTemp: '8°C - 20°C',
      budget: 'Moderate',
      duration: '3-7 days',
      highlights: ['History', 'Hiking', 'Mountains', 'Culture']
    },
    {
      id: '6',
      name: 'New York City',
      country: 'United States',
      region: 'North America',
      category: 'urban',
      rating: 4.5,
      reviews: 22100,
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=500&h=400&fit=crop',
      description: 'The city that never sleeps, offering world-class entertainment, dining, and culture.',
      attractions: ['Statue of Liberty', 'Central Park', 'Times Square', 'Brooklyn Bridge'],
      bestTime: 'April - June, September - November',
      averageTemp: '5°C - 26°C',
      budget: 'High',
      duration: '4-7 days',
      highlights: ['Entertainment', 'Museums', 'Food', 'Shopping']
    },
    {
      id: '7',
      name: 'Dubai',
      country: 'UAE',
      region: 'Middle East',
      category: 'luxury',
      rating: 4.7,
      reviews: 13400,
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=500&h=400&fit=crop',
      description: 'Futuristic city with luxury shopping, ultramodern architecture, and desert adventures.',
      attractions: ['Burj Khalifa', 'Dubai Mall', 'Palm Jumeirah', 'Desert Safari'],
      bestTime: 'November - March',
      averageTemp: '20°C - 35°C',
      budget: 'High',
      duration: '4-6 days',
      highlights: ['Luxury', 'Shopping', 'Architecture', 'Desert']
    },
    {
      id: '8',
      name: 'Iceland',
      country: 'Iceland',
      region: 'Europe',
      category: 'nature',
      rating: 4.8,
      reviews: 8900,
      image: 'https://images.unsplash.com/photo-1539066033143-f5301bc6af2f?w=500&h=400&fit=crop',
      description: 'Land of fire and ice with dramatic landscapes, geysers, and Northern Lights.',
      attractions: ['Blue Lagoon', 'Golden Circle', 'Northern Lights', 'Gullfoss Waterfall'],
      bestTime: 'June - August (summer), September - March (Northern Lights)',
      averageTemp: '-1°C - 13°C',
      budget: 'High',
      duration: '5-10 days',
      highlights: ['Nature', 'Northern Lights', 'Geothermal', 'Adventure']
    }
  ]

  const categories = [
    { id: 'all', label: 'All Destinations', icon: Globe },
    { id: 'beach', label: 'Beach & Islands', icon: Waves },
    { id: 'urban', label: 'Cities', icon: Building },
    { id: 'nature', label: 'Nature', icon: Mountain },
    { id: 'cultural', label: 'Cultural', icon: Camera },
    { id: 'adventure', label: 'Adventure', icon: Mountain },
    { id: 'luxury', label: 'Luxury', icon: Star }
  ]

  const regions = [
    { id: 'all', label: 'All Regions' },
    { id: 'Europe', label: 'Europe' },
    { id: 'Asia', label: 'Asia' },
    { id: 'North America', label: 'North America' },
    { id: 'South America', label: 'South America' },
    { id: 'Africa', label: 'Africa' },
    { id: 'Oceania', label: 'Oceania' },
    { id: 'Middle East', label: 'Middle East' }
  ]

  const addToFavorites = (destination: any) => {
    dispatch({
      type: 'ADD_FAVORITE_DESTINATION',
      payload: destination
    })
  }

  const filteredDestinations = destinations.filter(dest => {
    const matchesSearch = dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dest.country.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || dest.category === selectedCategory
    const matchesRegion = selectedRegion === 'all' || dest.region === selectedRegion
    
    return matchesSearch && matchesCategory && matchesRegion
  })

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
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Discover Amazing Destinations</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore the world's most incredible places and find your next adventure. 
            From bustling cities to pristine beaches, we've got the perfect destination for you.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="card p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search destinations..."
                  className="input-field pl-10"
                />
              </div>
            </div>

            {/* Region Filter */}
            <div className="lg:w-48">
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="input-field"
              >
                {regions.map(region => (
                  <option key={region.id} value={region.id}>{region.label}</option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div className="lg:w-48">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input-field"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="name">Name A-Z</option>
                <option value="budget">Budget Friendly</option>
              </select>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3">
            {categories.map(category => {
              const Icon = category.icon
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-primary-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-primary-100 border border-gray-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{category.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Results */}
        <div className="mb-6">
          <p className="text-gray-600">
            {filteredDestinations.length} destination{filteredDestinations.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((destination) => (
            <div key={destination.id} className="card group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg">
                  <button
                    onClick={() => addToFavorites(destination)}
                    className="text-gray-600 hover:text-red-500 transition-colors duration-200"
                  >
                    <Heart className="h-5 w-5" />
                  </button>
                </div>
                <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full">
                  <span className="text-sm font-medium">{destination.duration}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{destination.name}</h3>
                    <p className="text-gray-600 flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {destination.country}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-1 mb-1">
                      {renderStars(destination.rating)}
                    </div>
                    <p className="text-sm text-gray-600">{destination.reviews} reviews</p>
                  </div>
                </div>

                <p className="text-gray-700 mb-4 line-clamp-2">{destination.description}</p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {destination.highlights.slice(0, 3).map((highlight, index) => (
                    <span key={index} className="bg-primary-100 text-primary-700 px-2 py-1 rounded-full text-xs">
                      {highlight}
                    </span>
                  ))}
                </div>

                {/* Details */}
                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>Best time: {destination.bestTime}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Thermometer className="h-4 w-4 mr-2" />
                    <span>Temperature: {destination.averageTemp}</span>
                  </div>
                </div>

                {/* Top Attractions */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Top Attractions:</h4>
                  <div className="flex flex-wrap gap-1">
                    {destination.attractions.slice(0, 2).map((attraction, index) => (
                      <span key={index} className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
                        {attraction}
                      </span>
                    ))}
                    {destination.attractions.length > 2 && (
                      <span className="text-xs text-gray-500">
                        +{destination.attractions.length - 2} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  <button className="btn-primary flex-1 text-sm">
                    Plan Trip
                  </button>
                  <button className="btn-secondary text-sm">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        {filteredDestinations.length > 0 && (
          <div className="text-center mt-12">
            <button className="btn-secondary">
              Load More Destinations
            </button>
          </div>
        )}

        {/* No Results */}
        {filteredDestinations.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No destinations found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or browse all destinations.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Destinations