import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Plane, Hotel, Mountain, Star, Users, Globe, Clock } from 'lucide-react'

const Home = () => {
  const features = [
    {
      icon: MapPin,
      title: 'Smart Trip Planning',
      description: 'AI-powered itinerary creation with personalized recommendations based on your preferences.'
    },
    {
      icon: Hotel,
      title: 'Hotel Booking',
      description: 'Find and book the perfect accommodation with our extensive network of hotels worldwide.'
    },
    {
      icon: Plane,
      title: 'Flight Search',
      description: 'Compare flights from multiple airlines and find the best deals for your travel dates.'
    },
    {
      icon: Mountain,
      title: 'Adventure Activities',
      description: 'Discover exciting adventures and experiences at your destination.'
    }
  ]

  const stats = [
    { icon: Users, number: '10M+', label: 'Happy Travelers' },
    { icon: Globe, number: '150+', label: 'Countries' },
    { icon: Hotel, number: '50K+', label: 'Hotels' },
    { icon: Clock, number: '24/7', label: 'Support' }
  ]

  const popularDestinations = [
    {
      name: 'Paris, France',
      image: 'https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=400&h=300&fit=crop',
      rating: 4.8,
      attractions: 'Eiffel Tower, Louvre Museum'
    },
    {
      name: 'Tokyo, Japan',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop',
      rating: 4.9,
      attractions: 'Shibuya Crossing, Mount Fuji'
    },
    {
      name: 'Bali, Indonesia',
      image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=400&h=300&fit=crop',
      rating: 4.7,
      attractions: 'Temples, Rice Terraces'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Your Dream Trip
              <br />
              <span className="text-yellow-300">Starts Here</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto animate-slide-up">
              Plan, book, and experience unforgettable journeys with our comprehensive travel platform. 
              From flights to adventures, we've got everything covered.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
              <Link
                to="/trip-planner"
                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
              >
                <span>Start Planning</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/destinations"
                className="border-2 border-white hover:bg-white hover:text-primary-600 font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105"
              >
                Explore Destinations
              </Link>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 opacity-20">
          <Plane className="h-16 w-16 text-white animate-bounce" />
        </div>
        <div className="absolute bottom-20 right-10 opacity-20">
          <Mountain className="h-20 w-20 text-white animate-pulse" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="text-center">
                  <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-primary-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for the Perfect Trip
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive platform offers all the tools and services you need to plan, 
              book, and enjoy your travel experience.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="card p-6 text-center hover:shadow-xl transition-shadow duration-300">
                  <div className="bg-gradient-to-br from-primary-500 to-secondary-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Popular Destinations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the world's most amazing places with our curated selection of top destinations.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {popularDestinations.map((destination, index) => (
              <div key={index} className="card group cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="relative overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded-full flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">{destination.rating}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{destination.name}</h3>
                  <p className="text-gray-600">{destination.attractions}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/destinations"
              className="btn-primary inline-flex items-center space-x-2"
            >
              <span>View All Destinations</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Adventure?
          </h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Join millions of travelers who trust TravelPlanner for their journey planning. 
            Start creating your perfect trip today.
          </p>
          <Link
            to="/trip-planner"
            className="bg-white hover:bg-gray-100 text-primary-600 font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2"
          >
            <span>Plan Your Trip Now</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home