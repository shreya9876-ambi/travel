// Hotel Types
export interface Hotel {
  id: string;
  name: string;
  city: string;
  coords: { lat: number; lon: number };
  rating: number;
  reviewCount: number;
  priceFrom: number;
  thumbnails: string[];
  rooms: Room[];
  amenities: string[];
  description: string;
}

export interface Room {
  roomId: string;
  type: string;
  price: number;
  availability: number;
  beds: string;
  size: number;
}

// Bus Types
export interface Bus {
  id: string;
  operator: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  duration: string;
  seatLayout: { rows: number; cols: number };
  seats: Seat[];
  price: number;
  amenities: string[];
}

export interface Seat {
  id: string;
  row: number;
  col: number;
  type: 'regular' | 'premium' | 'sleeper';
  price: number;
  available: boolean;
}

// Cab Types
export interface Cab {
  id: string;
  city: string;
  vehicleType: 'Sedan' | 'SUV' | 'Hatchback' | 'Premium';
  baseFare: number;
  perKm: number;
  image: string;
  capacity: number;
}

export interface CabBooking {
  pickup: { lat: number; lon: number; address: string };
  dropoff: { lat: number; lon: number; address: string };
  vehicleType: string;
  estimatedFare: number;
  estimatedDuration: string;
  estimatedDistance: number;
}

// Booking Types
export interface Booking {
  id: string;
  type: 'hotel' | 'bus' | 'cab';
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  createdAt: string;
  itemId: string;
  itemName: string;
  details: BookingDetails;
  totalAmount: number;
  invoiceUrl?: string;
}

export interface BookingDetails {
  // Hotel specific
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  roomType?: string;
  // Bus specific
  seats?: string[];
  passengers?: Passenger[];
  departureDate?: string;
  // Cab specific
  pickup?: string;
  dropoff?: string;
  scheduledTime?: string;
}

export interface Passenger {
  name: string;
  age: number;
  gender: 'M' | 'F' | 'O';
}

// User & Auth Types
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

// Search Types
export interface SearchParams {
  type: 'hotel' | 'bus' | 'cab';
  origin?: string;
  destination: string;
  checkIn?: string;
  checkOut?: string;
  date?: string;
  guests?: number;
  travelers?: number;
}

// Cart Types
export interface CartItem {
  id: string;
  type: 'hotel' | 'bus' | 'cab';
  itemId: string;
  itemName: string;
  details: BookingDetails;
  price: number;
  quantity?: number;
}

// Voice Assistant Types
export interface VoiceState {
  isListening: boolean;
  transcript: string;
  translatedText: string;
  detectedLanguage: string;
  targetLanguage: string;
  isSpeaking: boolean;
  error: string | null;
}

// Trip Planner Types
export interface Trip {
  id: string;
  name: string;
  destination: string;
  startDate: string;
  endDate: string;
  notes: string;
  createdAt: string;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}
