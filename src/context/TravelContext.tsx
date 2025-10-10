import React, { createContext, useContext, useReducer, ReactNode } from 'react'

export interface TripData {
  origin: string
  destination: string
  startDate: Date | null
  endDate: Date | null
  travelers: number
  budget: number
}

export interface Hotel {
  id: string
  name: string
  location: string
  price: number
  rating: number
  image: string
  amenities: string[]
}

export interface Flight {
  id: string
  airline: string
  origin: string
  destination: string
  departureTime: string
  arrivalTime: string
  price: number
  duration: string
}

export interface Destination {
  id: string
  name: string
  country: string
  description: string
  image: string
  rating: number
  attractions: string[]
  bestTime: string
}

export interface Adventure {
  id: string
  title: string
  location: string
  type: string
  duration: string
  difficulty: string
  price: number
  image: string
  description: string
}

interface TravelState {
  tripData: TripData
  selectedHotels: Hotel[]
  selectedFlights: Flight[]
  favoriteDestinations: Destination[]
  selectedAdventures: Adventure[]
}

type TravelAction =
  | { type: 'SET_TRIP_DATA'; payload: Partial<TripData> }
  | { type: 'ADD_HOTEL'; payload: Hotel }
  | { type: 'REMOVE_HOTEL'; payload: string }
  | { type: 'ADD_FLIGHT'; payload: Flight }
  | { type: 'REMOVE_FLIGHT'; payload: string }
  | { type: 'ADD_FAVORITE_DESTINATION'; payload: Destination }
  | { type: 'REMOVE_FAVORITE_DESTINATION'; payload: string }
  | { type: 'ADD_ADVENTURE'; payload: Adventure }
  | { type: 'REMOVE_ADVENTURE'; payload: string }

const initialState: TravelState = {
  tripData: {
    origin: '',
    destination: '',
    startDate: null,
    endDate: null,
    travelers: 1,
    budget: 1000
  },
  selectedHotels: [],
  selectedFlights: [],
  favoriteDestinations: [],
  selectedAdventures: []
}

function travelReducer(state: TravelState, action: TravelAction): TravelState {
  switch (action.type) {
    case 'SET_TRIP_DATA':
      return {
        ...state,
        tripData: { ...state.tripData, ...action.payload }
      }
    case 'ADD_HOTEL':
      return {
        ...state,
        selectedHotels: [...state.selectedHotels, action.payload]
      }
    case 'REMOVE_HOTEL':
      return {
        ...state,
        selectedHotels: state.selectedHotels.filter(hotel => hotel.id !== action.payload)
      }
    case 'ADD_FLIGHT':
      return {
        ...state,
        selectedFlights: [...state.selectedFlights, action.payload]
      }
    case 'REMOVE_FLIGHT':
      return {
        ...state,
        selectedFlights: state.selectedFlights.filter(flight => flight.id !== action.payload)
      }
    case 'ADD_FAVORITE_DESTINATION':
      return {
        ...state,
        favoriteDestinations: [...state.favoriteDestinations, action.payload]
      }
    case 'REMOVE_FAVORITE_DESTINATION':
      return {
        ...state,
        favoriteDestinations: state.favoriteDestinations.filter(dest => dest.id !== action.payload)
      }
    case 'ADD_ADVENTURE':
      return {
        ...state,
        selectedAdventures: [...state.selectedAdventures, action.payload]
      }
    case 'REMOVE_ADVENTURE':
      return {
        ...state,
        selectedAdventures: state.selectedAdventures.filter(adventure => adventure.id !== action.payload)
      }
    default:
      return state
  }
}

interface TravelContextType {
  state: TravelState
  dispatch: React.Dispatch<TravelAction>
}

const TravelContext = createContext<TravelContextType | undefined>(undefined)

export function TravelProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(travelReducer, initialState)

  return (
    <TravelContext.Provider value={{ state, dispatch }}>
      {children}
    </TravelContext.Provider>
  )
}

export function useTravelContext() {
  const context = useContext(TravelContext)
  if (context === undefined) {
    throw new Error('useTravelContext must be used within a TravelProvider')
  }
  return context
}