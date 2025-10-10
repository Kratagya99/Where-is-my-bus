import { useState } from 'react'
import { Search, Filter, Star, MapPin, Clock, Users, Zap, Mountain, Waves, Camera, Heart } from 'lucide-react'
import { useTravelContext } from '../context/TravelContext'

const Adventures = () => {
  const { dispatch } = useTravelContext()
  const [searchLocation, setSearchLocation] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState('all')
  const [selectedDuration, setSelectedDuration] = useState('all')
  const [priceRange, setPriceRange] = useState([0, 1000])
  const [sortBy, setSortBy] = useState('popular')

  const adventures = [
    {
      id: '1',
      title: 'Everest Base Camp Trek',
      location: 'Nepal, Himalayas',
      category: 'hiking',
      type: 'Trekking',
      duration: '14 days',
      difficulty: 'Hard',
      price: 2500,
      rating: 4.9,
      reviews: 850,
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=500&h=400&fit=crop',
      description: 'Epic trek to the base camp of the world\'s highest mountain with breathtaking Himalayan views.',
      highlights: ['Himalayan Views', 'Sherpa Culture', 'High Altitude', 'Base Camp'],
      included: ['Professional Guide', 'Permits', 'Accommodation', 'Meals'],
      maxParticipants: 12,
      minAge: 16,
      bestSeason: 'March-May, September-November'
    },
    {
      id: '2',
      title: 'Great Barrier Reef Diving',
      location: 'Cairns, Australia',
      category: 'water',
      type: 'Scuba Diving',
      duration: '3 days',
      difficulty: 'Medium',
      price: 650,
      rating: 4.8,
      reviews: 1200,
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500&h=400&fit=crop',
      description: 'Explore the world\'s largest coral reef system with diverse marine life and crystal-clear waters.',
      highlights: ['Coral Reefs', 'Marine Life', 'Crystal Waters', 'Professional Diving'],
      included: ['Diving Equipment', 'Boat Transport', 'Professional Instructor', 'Lunch'],
      maxParticipants: 8,
      minAge: 12,
      bestSeason: 'April-November'
    },
    {
      id: '3',
      title: 'Amazon Rainforest Expedition',
      location: 'Iquitos, Peru',
      category: 'wildlife',
      type: 'Wildlife Safari',
      duration: '7 days',
      difficulty: 'Medium',
      price: 1200,
      rating: 4.7,
      reviews: 650,
      image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=500&h=400&fit=crop',
      description: 'Immerse yourself in the world\'s largest rainforest and discover incredible biodiversity.',
      highlights: ['Wildlife Spotting', 'Canopy Walks', 'Indigenous Culture', 'River Cruises'],
      included: ['Eco Lodge', 'All Meals', 'Local Guide', 'Transportation'],
      maxParticipants: 10,
      minAge: 8,
      bestSeason: 'May-October'
    },
    {
      id: '4',
      title: 'Northern Lights Photography',
      location: 'Tromsø, Norway',
      category: 'photography',
      type: 'Photography Tour',
      duration: '5 days',
      difficulty: 'Easy',
      price: 1800,
      rating: 4.6,
      reviews: 420,
      image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=500&h=400&fit=crop',
      description: 'Capture the magical Aurora Borealis with professional photography guidance in the Arctic.',
      highlights: ['Northern Lights', 'Photography Training', 'Arctic Landscape', 'Professional Equipment'],
      included: ['Photography Equipment', 'Professional Guide', 'Accommodation', 'Transportation'],
      maxParticipants: 6,
      minAge: 14,
      bestSeason: 'September-March'
    },
    {
      id: '5',
      title: 'Sahara Desert Camel Trek',
      location: 'Merzouga, Morocco',
      category: 'desert',
      type: 'Desert Adventure',
      duration: '4 days',
      difficulty: 'Medium',
      price: 450,
      rating: 4.5,
      reviews: 980,
      image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=500&h=400&fit=crop',
      description: 'Journey through golden sand dunes on camelback and experience traditional Berber culture.',
      highlights: ['Camel Trekking', 'Desert Camping', 'Berber Culture', 'Stargazing'],
      included: ['Camel Guide', 'Desert Camp', 'Traditional Meals', 'Transportation'],
      maxParticipants: 15,
      minAge: 10,
      bestSeason: 'October-April'
    },
    {
      id: '6',
      title: 'Patagonia Glacier Hiking',
      location: 'El Calafate, Argentina',
      category: 'hiking',
      type: 'Glacier Trekking',
      duration: '6 days',
      difficulty: 'Hard',
      price: 1600,
      rating: 4.8,
      reviews: 380,
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=500&h=400&fit=crop',
      description: 'Trek across ancient glaciers in one of the world\'s most pristine wilderness areas.',
      highlights: ['Glacier Walking', 'Ice Formations', 'Patagonian Wildlife', 'Mountain Views'],
      included: ['Specialized Equipment', 'Expert Guide', 'Accommodation', 'All Meals'],
      maxParticipants: 8,
      minAge: 16,
      bestSeason: 'November-March'
    },
    {
      id: '7',
      title: 'Bali Volcano Sunrise Hike',
      location: 'Mount Batur, Bali',
      category: 'hiking',
      type: 'Volcano Hiking',
      duration: '1 day',
      difficulty: 'Medium',
      price: 85,
      rating: 4.4,
      reviews: 2100,
      image: 'https://images.unsplash.com/photo-1537944434965-cf4679d1a598?w=500&h=400&fit=crop',
      description: 'Hike an active volcano before dawn to witness a spectacular sunrise over Bali.',
      highlights: ['Sunrise Views', 'Active Volcano', 'Hot Springs', 'Local Breakfast'],
      included: ['Local Guide', 'Breakfast', 'Transportation', 'Hot Springs Access'],
      maxParticipants: 20,
      minAge: 12,
      bestSeason: 'April-October'
    },
    {
      id: '8',
      title: 'African Safari Adventure',
      location: 'Serengeti, Tanzania',
      category: 'wildlife',
      type: 'Wildlife Safari',
      duration: '8 days',
      difficulty: 'Easy',
      price: 3200,
      rating: 4.9,
      reviews: 750,
      image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=500&h=400&fit=crop',
      description: 'Witness the Great Migration and encounter Africa\'s Big Five in their natural habitat.',
      highlights: ['Big Five', 'Great Migration', 'Luxury Camps', 'Professional Guide'],
      included: ['Safari Vehicle', 'Luxury Accommodation', 'All Meals', 'Professional Guide'],
      maxParticipants: 6,
      minAge: 8,
      bestSeason: 'June-October'
    }
  ]

  const categories = [
    { id: 'all', label: 'All Adventures', icon: Mountain },
    { id: 'hiking', label: 'Hiking & Trekking', icon: Mountain },
    { id: 'water', label: 'Water Sports', icon: Waves },
    { id: 'wildlife', label: 'Wildlife & Safari', icon: Camera },
    { id: 'photography', label: 'Photography', icon: Camera },
    { id: 'desert', label: 'Desert Adventures', icon: Mountain },
    { id: 'cultural', label: 'Cultural Tours', icon: Users }
  ]

  const difficulties = [
    { id: 'all', label: 'All Levels' },
    { id: 'Easy', label: 'Easy' },
    { id: 'Medium', label: 'Medium' },
    { id: 'Hard', label: 'Hard' }
  ]

  const durations = [
    { id: 'all', label: 'Any Duration' },
    { id: '1', label: '1 Day' },
    { id: '2-3', label: '2-3 Days' },
    { id: '4-7', label: '4-7 Days' },
    { id: '8+', label: '8+ Days' }
  ]

  const addToBooking = (adventure: any) => {
    dispatch({
      type: 'ADD_ADVENTURE',
      payload: adventure
    })
  }

  const filteredAdventures = adventures.filter(adventure => {
    const matchesSearch = adventure.title.toLowerCase().includes(searchLocation.toLowerCase()) ||
                         adventure.location.toLowerCase().includes(searchLocation.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || adventure.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === 'all' || adventure.difficulty === selectedDifficulty
    const matchesPrice = adventure.price >= priceRange[0] && adventure.price <= priceRange[1]
    
    let matchesDuration = true
    if (selectedDuration !== 'all') {
      const days = parseInt(adventure.duration)
      if (selectedDuration === '1') matchesDuration = days === 1
      else if (selectedDuration === '2-3') matchesDuration = days >= 2 && days <= 3
      else if (selectedDuration === '4-7') matchesDuration = days >= 4 && days <= 7
      else if (selectedDuration === '8+') matchesDuration = days >= 8
    }
    
    return matchesSearch && matchesCategory && matchesDifficulty && matchesDuration && matchesPrice
  })

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800'
      case 'Medium': return 'bg-yellow-100 text-yellow-800'
      case 'Hard': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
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
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Epic Adventures Await</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover thrilling experiences and unforgettable adventures around the world. 
            From mountain peaks to ocean depths, find your next adrenaline rush.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="card p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Filters
              </h3>

              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    placeholder="Location or activity..."
                    className="input-field pl-10"
                  />
                </div>
              </div>

              {/* Category */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Category</h4>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <label key={category.id} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value={category.id}
                        checked={selectedCategory === category.id}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="text-primary-600 focus:ring-primary-500"
                      />
                      <span className="text-sm text-gray-700">{category.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Difficulty */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Difficulty</h4>
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="input-field"
                >
                  {difficulties.map(difficulty => (
                    <option key={difficulty.id} value={difficulty.id}>{difficulty.label}</option>
                  ))}
                </select>
              </div>

              {/* Duration */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Duration</h4>
                <select
                  value={selectedDuration}
                  onChange={(e) => setSelectedDuration(e.target.value)}
                  className="input-field"
                >
                  {durations.map(duration => (
                    <option key={duration.id} value={duration.id}>{duration.label}</option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Price Range</h4>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="5000"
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

              {/* Sort By */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Sort by</h4>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="input-field"
                >
                  <option value="popular">Most Popular</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="duration">Duration</option>
                </select>
              </div>
            </div>
          </div>

          {/* Adventures List */}
          <div className="lg:w-3/4">
            <div className="mb-6">
              <p className="text-gray-600">{filteredAdventures.length} adventures found</p>
            </div>

            <div className="space-y-6">
              {filteredAdventures.map((adventure) => (
                <div key={adventure.id} className="card p-6 hover:shadow-lg transition-shadow duration-200">
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* Adventure Image */}
                    <div className="lg:w-1/3">
                      <div className="relative">
                        <img
                          src={adventure.image}
                          alt={adventure.title}
                          className="w-full h-48 lg:h-full object-cover rounded-lg"
                        />
                        <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg">
                          <Heart className="h-5 w-5 text-gray-600 hover:text-red-500 cursor-pointer transition-colors duration-200" />
                        </div>
                        <div className={`absolute top-4 left-4 px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(adventure.difficulty)}`}>
                          {adventure.difficulty}
                        </div>
                      </div>
                    </div>

                    {/* Adventure Details */}
                    <div className="lg:w-2/3 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-1">{adventure.title}</h3>
                            <div className="flex items-center text-gray-600 mb-2">
                              <MapPin className="h-4 w-4 mr-1" />
                              <span className="text-sm">{adventure.location}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary-600">${adventure.price}</div>
                            <div className="text-sm text-gray-600">per person</div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-4 mb-3 text-sm text-gray-600">
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {adventure.duration}
                          </div>
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            Max {adventure.maxParticipants}
                          </div>
                          <div className="flex items-center space-x-1">
                            {renderStars(adventure.rating)}
                            <span className="ml-1">({adventure.reviews})</span>
                          </div>
                        </div>

                        <p className="text-gray-700 mb-4">{adventure.description}</p>

                        {/* Highlights */}
                        <div className="mb-4">
                          <h4 className="text-sm font-medium text-gray-900 mb-2">Highlights:</h4>
                          <div className="flex flex-wrap gap-2">
                            {adventure.highlights.map((highlight, index) => (
                              <span key={index} className="bg-primary-100 text-primary-700 px-2 py-1 rounded-full text-xs">
                                {highlight}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Included */}
                        <div className="mb-4">
                          <h4 className="text-sm font-medium text-gray-900 mb-2">What's Included:</h4>
                          <div className="grid grid-cols-2 gap-2">
                            {adventure.included.map((item, index) => (
                              <div key={index} className="flex items-center text-sm text-gray-600">
                                <Zap className="h-3 w-3 mr-1 text-green-500" />
                                {item}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Additional Info */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
                          <div>
                            <strong>Best Season:</strong> {adventure.bestSeason}
                          </div>
                          <div>
                            <strong>Min Age:</strong> {adventure.minAge} years
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex space-x-3">
                        <button
                          onClick={() => addToBooking(adventure)}
                          className="btn-primary flex-1"
                        >
                          Book Adventure
                        </button>
                        <button className="btn-secondary">
                          Learn More
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            {filteredAdventures.length > 0 && (
              <div className="text-center mt-8">
                <button className="btn-secondary">
                  Load More Adventures
                </button>
              </div>
            )}

            {/* No Results */}
            {filteredAdventures.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Mountain className="h-16 w-16 mx-auto" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No adventures found</h3>
                <p className="text-gray-600">Try adjusting your filters to find more adventures.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Adventures